import PaymentResultShell from "@/components/payment/PaymentResultShell";
import ResultCard from "@/components/whatsapp/ResultCard";
import WhatsappReturnButton from "@/components/whatsapp/WhatsappReturnButton";
import { WHATSAPP_RETURN_LINKS } from "@/content/site";
import { CheckCircle, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conexão das redes sociais",
  description: "Retorno do login no Facebook ou no Instagram feito pelo WhatsApp.",
  robots: { index: false, follow: false },
};

/** Os casos que a API nomeia em `?reason=` (SocialAuthorizationFailure). */
const FAILURES: Record<string, { title: string; text: string; returnLink?: string }> = {
  cancelled: {
    title: "Você não concluiu o login",
    text: "Nada foi conectado. Se quiser tentar de novo, abra o mesmo link na conversa: ele vale por 15 minutos.",
  },
  expired: {
    title: "Este link expirou",
    text: "O link vale por 15 minutos. Peça outro na conversa e conecte as suas redes em seguida.",
  },
  already_used: {
    title: "Este link já foi usado",
    text: "O login por ele já foi feito. Volte para a conversa para continuar, ou peça outro link para conectar outra conta.",
    // O login pode ter dado certo: a mensagem não diz que falhou.
    returnLink: WHATSAPP_RETURN_LINKS.usedConnectLink,
  },
  no_accounts: {
    title: "Nenhuma conta foi liberada",
    text: "No login, marque a Página do Facebook e o Instagram da loja. Abra o mesmo link na conversa para tentar de novo: ele vale por 15 minutos.",
  },
  personal_account: {
    title: "Este Instagram é uma conta pessoal",
    text: "Só contas profissionais recebem publicações. No Instagram, mude para conta profissional (Empresa ou Criador de conteúdo) e peça outro link na conversa.",
  },
};

const UNKNOWN_FAILURE: (typeof FAILURES)[string] = {
  title: "Não deu para conectar",
  text: "Algo falhou no login. Volte para a conversa e peça outro link.",
};

interface ConnectedPageProps {
  searchParams: Promise<{ status?: string | string[]; reason?: string | string[] }>;
}

/**
 * Para onde a API manda o navegador depois do login no Facebook ou no
 * Instagram aberto pelo WhatsApp (SOCIAL_CONNECTION_WHATSAPP_REDIRECT_URL, com
 * `?status=` e, no erro, `&reason=`). Sem sessão e sem dados: a escolha das
 * contas segue na conversa.
 */
export default async function ConnectedPage({ searchParams }: ConnectedPageProps) {
  const { status, reason } = await searchParams;

  if (status !== "success") {
    const { title, text, returnLink = WHATSAPP_RETURN_LINKS.newConnectLink } =
      (typeof reason === "string" && Object.hasOwn(FAILURES, reason) && FAILURES[reason]) || UNKNOWN_FAILURE;

    return (
      <PaymentResultShell eyebrow="Redes sociais" title="Conexão não concluída">
        <ResultCard icon={<WarningCircle size={40} weight="fill" className="text-accent" />} title={title}>
          <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">{text}</p>
          <div className="mt-7">
            <WhatsappReturnButton href={returnLink}>Voltar para o WhatsApp</WhatsappReturnButton>
          </div>
        </ResultCard>
      </PaymentResultShell>
    );
  }

  return (
    <PaymentResultShell eyebrow="Redes sociais" title="Login concluído">
      <ResultCard
        icon={
          <span className="grid size-16 place-items-center rounded-full bg-brand text-on-brand shadow-brand">
            <CheckCircle size={36} weight="fill" />
          </span>
        }
        title="Pronto! Pode voltar para o WhatsApp"
      >
        <p className="mt-2 max-w-[460px] text-[15px] leading-relaxed text-ink-2">
          Recebemos a sua autorização. Na conversa, a gente confirma quais contas vão receber os seus encartes.
        </p>
        <div className="mt-7">
          <WhatsappReturnButton href={WHATSAPP_RETURN_LINKS.connected}>Voltar para o WhatsApp</WhatsappReturnButton>
        </div>
      </ResultCard>
    </PaymentResultShell>
  );
}
