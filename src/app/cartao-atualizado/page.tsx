import PaymentResultShell from "@/components/payment/PaymentResultShell";
import ResultCard from "@/components/whatsapp/ResultCard";
import WhatsappReturnButton from "@/components/whatsapp/WhatsappReturnButton";
import { WHATSAPP_RETURN_LINKS } from "@/content/site";
import { CheckCircle, CreditCard } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cartão da assinatura",
  description: "Retorno da troca do cartão da assinatura aberta pelo WhatsApp.",
  robots: { index: false, follow: false },
};

interface CardUpdatedPageProps {
  searchParams: Promise<{ status?: string | string[] }>;
}

/**
 * Para onde a página de cartão da Stripe manda o cliente (R7,
 * WHATSAPP_CARD_UPDATED_URL na API). Só a Stripe confirmando a troca chega com
 * `?status=updated` (paymentMethodUpdatedUrl); quem sai da página sem salvar
 * chega sem ele, e a página não afirma uma troca que não houve.
 */
export default async function CardUpdatedPage({ searchParams }: CardUpdatedPageProps) {
  const { status } = await searchParams;

  if (status !== "updated") {
    return (
      <PaymentResultShell eyebrow="Assinatura" title="Cartão não alterado">
        <ResultCard
          icon={<CreditCard size={40} weight="fill" className="text-accent" />}
          title="Você saiu sem salvar um novo cartão"
        >
          <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">
            Nada mudou na sua assinatura. Para trocar o cartão, abra de novo o link que mandamos na conversa: ele vale por
            7 dias.
          </p>
          <div className="mt-7">
            <WhatsappReturnButton href={WHATSAPP_RETURN_LINKS.cardNotUpdated}>Voltar para o WhatsApp</WhatsappReturnButton>
          </div>
        </ResultCard>
      </PaymentResultShell>
    );
  }

  return (
    <PaymentResultShell eyebrow="Assinatura" title="Cartão atualizado">
      <ResultCard
        icon={
          <span className="grid size-16 place-items-center rounded-full bg-brand text-on-brand shadow-brand">
            <CheckCircle size={36} weight="fill" />
          </span>
        }
        title="Pronto! Pode voltar para o WhatsApp"
      >
        <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">
          O novo cartão ficou salvo na sua assinatura, e a próxima tentativa de cobrança já usa ele.
        </p>
        <div className="mt-7">
          <WhatsappReturnButton href={WHATSAPP_RETURN_LINKS.cardUpdated}>Voltar para o WhatsApp</WhatsappReturnButton>
        </div>
      </ResultCard>
    </PaymentResultShell>
  );
}
