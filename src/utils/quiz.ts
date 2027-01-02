import { quizAnswerLabel } from "@/content/quiz";
import type { QuizLead } from "@/dtos/quiz";
import { normalizeCampaign } from "@/services/campaign";

/** O limite do CRM. */
export const NAME_MAX_LENGTH = 120;
const EMAIL_MAX_LENGTH = 254;

/** O formato que o CRM aceita (z.email), mais restrito que emailValidationRegex: sem acentos nem pontos seguidos. */
const EMAIL_PATTERN = /^(?!\.)(?!.*\.\.)[a-z0-9_'+\-.]*[a-z0-9_+-]@([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/;

export const normalizeName = (value: string) => value.trim().replace(/\s+/g, " ");

export const isValidName = (value: string) => {
  const name = normalizeName(value);
  return name.length >= 2 && name.length <= NAME_MAX_LENGTH && /\p{L}/u.test(name);
};

export const normalizeEmail = (value: string) => value.trim().toLowerCase();

export const isValidEmail = (value: string) => {
  const email = normalizeEmail(value);
  return email.length <= EMAIL_MAX_LENGTH && EMAIL_PATTERN.test(email);
};

/**
 * Confere e normaliza o corpo de POST /api/quiz. As respostas viram um texto
 * único para as observações do lead, sempre na mesma ordem e com os textos das
 * opções: "Faturamento: … | Relação: … | Segmento: …".
 */
export function parseQuizSubmission(body: unknown): QuizLead | null {
  if (typeof body !== "object" || body === null) return null;
  const { name, segment, relationship, revenue, email, campaign } = body as Record<string, unknown>;

  const segmentLabel = quizAnswerLabel("segment", segment);
  const relationshipLabel = quizAnswerLabel("relationship", relationship);
  const revenueLabel = quizAnswerLabel("revenue", revenue);
  if (!segmentLabel || !relationshipLabel || !revenueLabel) return null;
  if (typeof name !== "string" || !isValidName(name)) return null;
  if (typeof email !== "string" || !isValidEmail(email)) return null;

  return {
    name: normalizeName(name),
    email: normalizeEmail(email),
    campaign: typeof campaign === "string" ? normalizeCampaign(campaign) : null,
    notes: `Faturamento: ${revenueLabel} | Relação: ${relationshipLabel} | Segmento: ${segmentLabel}`,
  };
}
