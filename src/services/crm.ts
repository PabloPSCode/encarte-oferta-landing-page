import type { QuizLead } from "@/dtos/quiz";

/**
 * Cliente da pls-crm-api, que guarda os leads. Roda só no servidor (POST
 * /api/quiz): entra com a conta de um agente do CRM, cujo login não pode chegar
 * ao navegador.
 */

const API_URL = process.env.CRM_API_URL?.trim().replace(/\/+$/, "");
const EMAIL = process.env.CRM_API_EMAIL?.trim();
const PASSWORD = process.env.CRM_API_PASSWORD;
/** O id da solução Encarte Oferta no CRM. */
const SOLUTION_ID = process.env.CRM_SOLUTION_ID?.trim();

const REQUEST_TIMEOUT_MS = 10_000;

/** O limite das observações em createLeadSchema, na pls-crm-api. */
const NOTES_MAX_LENGTH = 2000;

interface CrmLead {
  id: string;
  name: string;
  email: string | null;
  notes: string | null;
}

interface CrmResponse<T> {
  status: number;
  data?: T;
  message?: string;
}

/** Guardado entre os envios: /authenticate aceita 10 logins por minuto, e o token de agente não expira. */
let session: Promise<string> | null = null;

async function call<T>(method: string, path: string, body: unknown, token?: string): Promise<CrmResponse<T>> {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  const json = (await response.json().catch(() => ({}))) as Omit<CrmResponse<T>, "status">;
  return { ...json, status: response.status };
}

async function signIn(): Promise<string> {
  const { status, data } = await call<{ token: string }>("POST", "/authenticate", { email: EMAIL, password: PASSWORD });
  if (!data?.token) throw new Error(`o login no CRM respondeu ${status}`);
  return data.token;
}

function getToken(): Promise<string> {
  session ??= signIn().catch((error) => {
    session = null;
    throw error;
  });
  return session;
}

/** Um token recusado (conta trocada, chave nova) é renovado uma vez. */
async function authenticatedCall<T>(method: string, path: string, body: unknown): Promise<CrmResponse<T>> {
  const response = await call<T>(method, path, body, await getToken());
  if (response.status !== 401) return response;
  session = null;
  return call<T>(method, path, body, await getToken());
}

function assertOk({ status, message }: CrmResponse<unknown>, action: string) {
  if (status < 200 || status >= 300) throw new Error(`${action} respondeu ${status}: ${message ?? "sem mensagem"}`);
}

/**
 * Cria o lead do quiz, ainda sem telefone: o CRM o completa quando a pessoa
 * escreve no WhatsApp. Quando o e-mail já tem um lead aberto, o CRM responde 409
 * com ele: as respostas entram nele, sem apagar o que a equipe já escreveu.
 */
export async function saveQuizLead({ name, email, campaign, notes }: QuizLead): Promise<void> {
  if (!API_URL || !EMAIL || !PASSWORD || !SOLUTION_ID) {
    throw new Error("defina CRM_API_URL, CRM_API_EMAIL, CRM_API_PASSWORD e CRM_SOLUTION_ID");
  }

  const created = await authenticatedCall<CrmLead>("POST", "/leads", {
    solutionId: SOLUTION_ID,
    name,
    email,
    source: "meta_ads",
    campaign,
    notes,
  });

  if (created.status === 409 && created.data) return addAnswersToLead(created.data, name, notes);
  assertOk(created, "criar o lead");
}

async function addAnswersToLead(lead: CrmLead, name: string, answers: string): Promise<void> {
  const changes: { name?: string; notes?: string } = {};

  // Antes de o quiz perguntar o nome, o lead era salvo com o e-mail no lugar dele.
  if (lead.name === lead.email) changes.name = name;

  const notes = [lead.notes, answers].filter(Boolean).join("\n");
  if (!lead.notes?.includes(answers) && notes.length <= NOTES_MAX_LENGTH) changes.notes = notes;

  if (Object.keys(changes).length === 0) return;
  assertOk(await authenticatedCall("PUT", `/leads/${lead.id}`, changes), "atualizar o lead");
}
