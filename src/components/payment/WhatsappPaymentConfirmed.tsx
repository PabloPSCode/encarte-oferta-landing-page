"use client";

import ResultCard from "@/components/whatsapp/ResultCard";
import WhatsappReturnButton from "@/components/whatsapp/WhatsappReturnButton";
import { WHATSAPP_RETURN_LINKS } from "@/content/site";
import type { CheckoutConfirmationDTO } from "@/dtos/registration";
import { metaPixel } from "@/services/metaPixel";
import { RegistrationError, confirmCheckoutSession } from "@/services/registration";
import { CheckCircle, CircleNotch, HourglassMedium, WarningCircle } from "@phosphor-icons/react";
import { useCallback, useEffect, useState } from "react";

/** Tentativas automáticas enquanto o Stripe ainda processa a primeira cobrança. */
const AUTO_RETRIES = 5;
const RETRY_DELAY_IN_MS = 3000;

/** Os pagamentos já informados ao Pixel neste navegador: recarregar a página não conta outra compra. */
const REPORTED_KEY = "encarte-oferta:whatsapp:compras-informadas";
const MAX_REPORTED = 20;

type State = { status: "confirming" } | { status: "paid" } | { status: "pending" } | { status: "error"; message: string };

function reportPurchaseOnce(sessionId: string, purchase: CheckoutConfirmationDTO["purchase"]) {
  if (!purchase) return;

  let reported: string[] = [];
  try {
    reported = JSON.parse(window.localStorage.getItem(REPORTED_KEY) ?? "[]") as string[];
  } catch {}
  if (reported.includes(sessionId)) return;

  metaPixel.track("Purchase", {
    ...(purchase.planName ? { content_name: purchase.planName } : {}),
    value: purchase.valueInCents / 100,
    currency: purchase.currency,
  });

  try {
    window.localStorage.setItem(REPORTED_KEY, JSON.stringify([...reported, sessionId].slice(-MAX_REPORTED)));
  } catch {}
}

/**
 * Volta do Stripe Checkout aberto pelo atendimento do WhatsApp. O pagamento é
 * conferido pela API (nunca só pela URL); o cadastro do administrador e da loja
 * segue na conversa, então a página só manda a pessoa de volta para lá.
 */
export default function WhatsappPaymentConfirmed({ sessionId }: { sessionId: string | null }) {
  const [state, setState] = useState<State>(
    sessionId
      ? { status: "confirming" }
      : { status: "error", message: "Este link de pagamento não é válido. Volte ao WhatsApp e peça um novo." },
  );

  const confirm = useCallback(
    async (retries: number) => {
      if (!sessionId) return;
      setState({ status: "confirming" });

      for (let attempt = 0; attempt <= retries; attempt += 1) {
        try {
          const confirmation = await confirmCheckoutSession(sessionId);
          if (confirmation.isPaid) {
            reportPurchaseOnce(sessionId, confirmation.purchase);
            return setState({ status: "paid" });
          }
        } catch (error) {
          return setState({
            status: "error",
            message:
              error instanceof RegistrationError
                ? error.message
                : "Não conseguimos confirmar o pagamento agora. Tente novamente em instantes.",
          });
        }

        if (attempt < retries) await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_IN_MS));
      }

      setState({ status: "pending" });
    },
    [sessionId],
  );

  useEffect(() => {
    void confirm(AUTO_RETRIES);
  }, [confirm]);

  if (state.status === "confirming") {
    return (
      <ResultCard icon={<CircleNotch size={36} weight="bold" className="animate-spin text-ink-soft" />} title="Confirmando o seu pagamento…">
        <p className="mt-2 max-w-[440px] text-[15px] leading-relaxed text-ink-2">Isso leva só alguns segundos.</p>
      </ResultCard>
    );
  }

  if (state.status === "paid") {
    return (
      <ResultCard
        icon={
          <span className="grid size-16 place-items-center rounded-full bg-brand text-on-brand shadow-brand">
            <CheckCircle size={36} weight="fill" />
          </span>
        }
        title="Pagamento confirmado! Continue pelo WhatsApp"
      >
        <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">
          Agora é só voltar para a conversa: lá a gente cria o seu acesso e configura a sua loja para os primeiros
          encartes.
        </p>
        <div className="mt-7">
          <WhatsappReturnButton href={WHATSAPP_RETURN_LINKS.paid}>Voltar para o WhatsApp</WhatsappReturnButton>
        </div>
      </ResultCard>
    );
  }

  if (state.status === "pending") {
    return (
      <ResultCard icon={<HourglassMedium size={40} weight="fill" className="text-brand-ink" />} title="O pagamento ainda está em análise">
        <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">
          O cartão ainda não foi aprovado pela operadora. Aguarde alguns instantes e confira de novo. Assim que for
          aprovado, avisamos você no WhatsApp.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => void confirm(AUTO_RETRIES)}
            className="inline-flex items-center justify-center rounded-[13px] bg-accent px-7 py-4 text-[15px] font-extrabold text-white transition-colors hover:bg-black"
          >
            Conferir de novo
          </button>
          <WhatsappReturnButton href={WHATSAPP_RETURN_LINKS.help} variant="secondary">
            Falar no WhatsApp
          </WhatsappReturnButton>
        </div>
      </ResultCard>
    );
  }

  return (
    <ResultCard icon={<WarningCircle size={40} weight="fill" className="text-accent" />} title="Não conseguimos confirmar o pagamento">
      <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">{state.message}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        {sessionId && (
          <button
            type="button"
            onClick={() => void confirm(0)}
            className="inline-flex items-center justify-center rounded-[13px] bg-accent px-6 py-3.5 text-[14px] font-extrabold text-white transition-colors hover:bg-black"
          >
            Tentar de novo
          </button>
        )}
        <WhatsappReturnButton href={WHATSAPP_RETURN_LINKS.help} variant="secondary">
          Falar no WhatsApp
        </WhatsappReturnButton>
      </div>
    </ResultCard>
  );
}
