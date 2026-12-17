"use client";

import ResultCard from "@/components/whatsapp/ResultCard";
import WhatsappReturnButton from "@/components/whatsapp/WhatsappReturnButton";
import { WHATSAPP_RETURN_LINKS } from "@/content/site";
import { SIGNWELL_EMBED_SCRIPT, SigningLinkExpiredError, fetchSigningUrl } from "@/services/contract";
import { CircleNotch, FileText, WarningCircle } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";

type State =
  | { status: "loading" }
  | { status: "signing" }
  | { status: "closed" }
  | { status: "expired" }
  | { status: "error" };

const SIGNED_PATH = "/contrato/assinado";
const DECLINED_PATH = "/contrato/recusado";

/**
 * Abre o contrato no SignWell, embutido na página (o link do WhatsApp traz só
 * um token; a URL do SignWell vem da API). Assinado ou recusado, a pessoa
 * segue para a página que a manda de volta ao WhatsApp.
 */
export default function ContractSigning({ token }: { token: string | null }) {
  const router = useRouter();
  const [state, setState] = useState<State>(token ? { status: "loading" } : { status: "expired" });
  const [scriptReady, setScriptReady] = useState(false);
  const signingUrl = useRef<string | null>(null);
  const finished = useRef(false);

  const open = useCallback(() => {
    const SignWellEmbed = window.SignWellEmbed;
    if (!SignWellEmbed || !signingUrl.current) return;

    const finish = (path: string) => {
      if (finished.current) return;
      finished.current = true;
      router.replace(path);
    };

    setState({ status: "signing" });
    new SignWellEmbed({
      url: signingUrl.current,
      allowDecline: true,
      allowClose: true,
      // Os eventos levam à página certa; o redirecionamento do SignWell fica de reserva.
      redirectionUrl: `${window.location.origin}${SIGNED_PATH}`,
      declineRedirectionUrl: `${window.location.origin}${DECLINED_PATH}`,
      events: {
        completed: () => finish(SIGNED_PATH),
        declined: () => finish(DECLINED_PATH),
        closed: () => {
          if (!finished.current) setState({ status: "closed" });
        },
        error: () => setState({ status: "error" }),
      },
    }).open();
  }, [router]);

  useEffect(() => {
    if (!token) return;
    let canceled = false;

    fetchSigningUrl(token)
      .then((url) => {
        if (canceled) return;
        signingUrl.current = url;
        // Tira o token da barra de endereço: ele não deve ficar no histórico nem ser compartilhado.
        window.history.replaceState(null, "", window.location.pathname);
        if (window.SignWellEmbed) open();
      })
      .catch((error: unknown) => {
        if (canceled) return;
        if (error instanceof SigningLinkExpiredError) {
          window.history.replaceState(null, "", window.location.pathname);
          return setState({ status: "expired" });
        }
        // Mantém o token na URL: "Tentar de novo" recarrega a página.
        setState({ status: "error" });
      });

    return () => {
      canceled = true;
    };
  }, [token, open]);

  useEffect(() => {
    if (scriptReady && signingUrl.current && state.status === "loading") open();
  }, [scriptReady, state.status, open]);

  return (
    <>
      <Script src={SIGNWELL_EMBED_SCRIPT} strategy="afterInteractive" onReady={() => setScriptReady(true)} />

      {(state.status === "loading" || state.status === "signing") && (
        <ResultCard icon={<CircleNotch size={36} weight="bold" className="animate-spin text-ink-soft" />} title="Abrindo o seu contrato…">
          <p className="mt-2 max-w-[440px] text-[15px] leading-relaxed text-ink-2">
            O contrato abre por cima desta página. Leia com calma e assine no final.
          </p>
        </ResultCard>
      )}

      {state.status === "closed" && (
        <ResultCard icon={<FileText size={40} weight="fill" className="text-brand-ink" />} title="O contrato ainda não foi assinado">
          <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">
            Você fechou o contrato antes de assinar. Pode abrir de novo quando quiser, enquanto o link valer.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={open}
              className="inline-flex items-center justify-center rounded-[13px] bg-accent px-7 py-4 text-[15px] font-extrabold text-white transition-colors hover:bg-black"
            >
              Abrir o contrato
            </button>
            <WhatsappReturnButton href={WHATSAPP_RETURN_LINKS.help} variant="secondary">
              Tirar uma dúvida
            </WhatsappReturnButton>
          </div>
        </ResultCard>
      )}

      {state.status === "expired" && (
        <ResultCard icon={<WarningCircle size={40} weight="fill" className="text-accent" />} title="Este link de assinatura não vale mais">
          <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">
            O contrato já foi assinado, recusado, expirou ou foi trocado por um mais novo. Peça o link atual no
            WhatsApp.
          </p>
          <div className="mt-7">
            <WhatsappReturnButton href={WHATSAPP_RETURN_LINKS.newSigningLink}>Pedir o link no WhatsApp</WhatsappReturnButton>
          </div>
        </ResultCard>
      )}

      {state.status === "error" && (
        <ResultCard icon={<WarningCircle size={40} weight="fill" className="text-accent" />} title="Não conseguimos abrir o contrato">
          <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">
            Tente de novo em instantes. Se continuar, fale com a gente no WhatsApp.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center rounded-[13px] bg-accent px-7 py-4 text-[15px] font-extrabold text-white transition-colors hover:bg-black"
            >
              Tentar de novo
            </button>
            <WhatsappReturnButton href={WHATSAPP_RETURN_LINKS.newSigningLink} variant="secondary">
              Falar no WhatsApp
            </WhatsappReturnButton>
          </div>
        </ResultCard>
      )}
    </>
  );
}
