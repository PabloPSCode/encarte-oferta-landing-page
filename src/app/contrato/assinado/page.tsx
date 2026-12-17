import PaymentResultShell from "@/components/payment/PaymentResultShell";
import ResultCard from "@/components/whatsapp/ResultCard";
import WhatsappReturnButton from "@/components/whatsapp/WhatsappReturnButton";
import { WHATSAPP_RETURN_LINKS } from "@/content/site";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contrato assinado",
  description: "O contrato do Encarte Oferta foi assinado.",
  robots: { index: false, follow: false },
};

/** Depois da assinatura (redirecionamento do SignWell ou evento da página de assinatura). */
export default function ContractSignedPage() {
  return (
    <PaymentResultShell eyebrow="Contrato" title="Contrato assinado">
      <ResultCard
        icon={
          <span className="grid size-16 place-items-center rounded-full bg-brand text-on-brand shadow-brand">
            <CheckCircle size={36} weight="fill" />
          </span>
        }
        title="Tudo certo! Volte para o WhatsApp"
      >
        <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">
          Recebemos a sua assinatura. O próximo passo, o pagamento, segue na conversa.
        </p>
        <div className="mt-7">
          <WhatsappReturnButton href={WHATSAPP_RETURN_LINKS.signed}>Voltar para o WhatsApp</WhatsappReturnButton>
        </div>
      </ResultCard>
    </PaymentResultShell>
  );
}
