import type { QuizChoiceId } from "@/content/quiz";

/** O que o formulário envia para POST /api/quiz. */
export interface QuizSubmissionDTO extends Record<QuizChoiceId, string> {
  email: string;
  /** O utm_campaign do anúncio, quando há um. */
  campaign: string | null;
}

/** A resposta do quiz pronta para virar um lead no CRM. */
export interface QuizLead {
  email: string;
  campaign: string | null;
  notes: string;
}
