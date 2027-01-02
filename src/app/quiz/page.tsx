import Footer from "@/components/landing/Footer";
import Logo from "@/components/landing/Logo";
import QuizForm from "@/components/quiz/QuizForm";
import { SITE } from "@/content/site";
import type { Metadata } from "next";

/** Destino dos anúncios da Meta: fora da busca, para só chegar quem veio deles. */
export const metadata: Metadata = {
  title: "Quiz",
  description: SITE.valueProposition,
  robots: { index: false, follow: false },
};

/** Uma tela em branco: a logo, o quiz e o rodapé sem os links que levariam para fora dele. */
export default function QuizPage() {
  return (
    <div className="flex min-h-svh flex-col overflow-x-clip bg-surface font-sans">
      <header className="flex justify-center px-4 py-6">
        <Logo height={34} />
      </header>
      <main className="flex flex-1 flex-col items-center px-4 pt-6 sm:pt-10">
        <h1 className="sr-only">Conte sobre a sua loja e receba um encarte de demonstração grátis do {SITE.name}</h1>
        <QuizForm />
      </main>
      <Footer showLinks={false} />
    </div>
  );
}
