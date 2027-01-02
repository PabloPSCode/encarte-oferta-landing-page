import type { QuizSubmissionDTO } from "@/dtos/quiz";

/** Envia as respostas do quiz. Lança quando elas não foram salvas no CRM. */
export async function submitQuiz(submission: QuizSubmissionDTO): Promise<void> {
  const response = await fetch("/api/quiz", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(submission),
  });
  if (!response.ok) throw new Error(`POST /api/quiz respondeu ${response.status}`);
}
