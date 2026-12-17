import PaymentResultShell from "@/components/payment/PaymentResultShell";
import WhatsappPaymentConfirmed from "@/components/payment/WhatsappPaymentConfirmed";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pagamento confirmado",
  description: "Confirmação do pagamento feito pelo atendimento do Encarte Oferta no WhatsApp.",
  alternates: { canonical: "/pagamento-confirmado-whatsapp" },
  robots: { index: false, follow: false },
  // A URL traz ?session_id=: ela não pode chegar à próxima página em document.referrer, que o Pixel envia à Meta.
  referrer: "origin",
};

interface WhatsappPaymentPageProps {
  searchParams: Promise<{ session_id?: string }>;
}

/**
 * Para onde volta o Stripe Checkout do link de pagamento enviado no WhatsApp
 * (WHATSAPP_CHECKOUT_SUCCESS_URL da API, com `?session_id=`). O cadastro pelo
 * site continua em /pagamento-sucesso.
 */
export default async function WhatsappPaymentPage({ searchParams }: WhatsappPaymentPageProps) {
  const { session_id: sessionId } = await searchParams;

  return (
    <PaymentResultShell eyebrow="Pagamento pelo WhatsApp" title="Confirmação do pagamento">
      <WhatsappPaymentConfirmed sessionId={sessionId ?? null} />
    </PaymentResultShell>
  );
}
