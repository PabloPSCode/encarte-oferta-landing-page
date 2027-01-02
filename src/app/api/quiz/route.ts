import { saveQuizLead } from "@/services/crm";
import { parseQuizSubmission } from "@/utils/quiz";

/** Recebe as respostas de /quiz e as guarda como um lead no CRM. */
export async function POST(request: Request) {
  const lead = parseQuizSubmission(await request.json().catch(() => null));
  if (!lead) return Response.json({ message: "Respostas inválidas." }, { status: 400 });

  try {
    await saveQuizLead(lead);
  } catch (error) {
    console.error("[quiz] falha ao salvar o lead no CRM:", error instanceof Error ? error.message : error);
    return Response.json({ message: "Não foi possível salvar as respostas." }, { status: 502 });
  }

  return new Response(null, { status: 204 });
}
