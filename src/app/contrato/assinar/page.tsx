import ContractSigning from "@/components/contract/ContractSigning";
import PaymentResultShell from "@/components/payment/PaymentResultShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assinar o contrato",
  description: "Assinatura do contrato do Encarte Oferta.",
  robots: { index: false, follow: false },
  // A URL traz o token do contrato (?t=): ele não pode sair desta página em document.referrer.
  referrer: "no-referrer",
};

interface ContractSigningPageProps {
  searchParams: Promise<{ t?: string }>;
}

/** O link de assinatura enviado no WhatsApp (CONTRACT_SIGNING_PAGE_URL da API, com `?t=`). */
export default async function ContractSigningPage({ searchParams }: ContractSigningPageProps) {
  const { t: token } = await searchParams;

  return (
    <PaymentResultShell eyebrow="Contrato" title="Assinatura do contrato">
      <ContractSigning token={token ?? null} />
    </PaymentResultShell>
  );
}
