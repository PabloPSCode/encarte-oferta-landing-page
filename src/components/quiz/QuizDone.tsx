import WhatsappReturnButton from "@/components/whatsapp/WhatsappReturnButton";
import { CheckCircle } from "@phosphor-icons/react";
import { useEffect, useRef } from "react";

/** Tempo para ler o aviso, e para o Pixel enviar o Lead, antes de sair da página. */
const REDIRECT_DELAY_MS = 3000;

/**
 * O fim do quiz: abre o WhatsApp sozinho, com o botão para quem não quiser
 * esperar ou voltar a esta página. O Lead do Pixel já foi contado no envio, por
 * isso o botão não tem `data-meta-lead`.
 */
export default function QuizDone({ whatsappHref }: { whatsappHref: string }) {
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    timer.current = window.setTimeout(() => window.location.assign(whatsappHref), REDIRECT_DELAY_MS);
    return () => window.clearTimeout(timer.current);
  }, [whatsappHref]);

  return (
    <div role="status" className="flex flex-col items-center text-center">
      <CheckCircle size={56} weight="fill" className="text-zap" aria-hidden />
      <h2 className="mt-4 text-[24px] font-black tracking-[-0.02em] text-ink text-balance">Recebemos as suas respostas!</h2>
      <p className="mb-7 mt-2 max-w-[400px] text-[15px] leading-relaxed text-ink-2 text-pretty">
        Estamos abrindo o WhatsApp para você pedir o seu encarte de demonstração grátis. Se ele não abrir, toque no botão.
      </p>
      {/* Quem tocou no botão já foi: sem isto, o WhatsApp abriria de novo na volta a esta página. */}
      <div onClick={() => window.clearTimeout(timer.current)}>
        <WhatsappReturnButton href={whatsappHref}>Continuar no WhatsApp</WhatsappReturnButton>
      </div>
    </div>
  );
}
