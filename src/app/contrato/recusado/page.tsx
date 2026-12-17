import PaymentResultShell from "@/components/payment/PaymentResultShell";
import ResultCard from "@/components/whatsapp/ResultCard";
import WhatsappReturnButton from "@/components/whatsapp/WhatsappReturnButton";
import { WHATSAPP_RETURN_LINKS } from "@/content/site";
import { XCircle } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contrato recusado",
  description: "O contrato do Encarte Oferta foi recusado.",
  robots: { index: false, follow: false },
};

/** Depois de recusar o contrato no SignWell. */
export default function ContractDeclinedPage() {
  return (
    <PaymentResultShell eyebrow="Contrato" title="Contrato recusado">
      <ResultCard icon={<XCircle size={40} weight="fill" className="text-accent" />} title="Você recusou o contrato">
        <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">
          Tudo bem. Se algo no contrato não ficou claro ou precisa mudar, conte para a gente no WhatsApp: ajustamos e
          mandamos um novo.
        </p>
        <div className="mt-7">
          <WhatsappReturnButton href={WHATSAPP_RETURN_LINKS.declined}>Voltar para o WhatsApp</WhatsappReturnButton>
        </div>
      </ResultCard>
    </PaymentResultShell>
  );
}
