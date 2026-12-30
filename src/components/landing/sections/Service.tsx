import { CheckCircle, FacebookLogo, InstagramLogo } from "@phosphor-icons/react/dist/ssr";
import CtaButton from "../CtaButton";
import Eyebrow from "../Eyebrow";
import { CTA_LINK } from "@/content/site";

/** O ciclo do serviço (CHANGE-MAP L3): do primeiro contato ao encarte publicado toda semana. */
const STEPS = [
  {
    title: "Demonstração grátis",
    body: "Mande o CNPJ da loja na conversa e receba, em alguns minutos, um encarte de exemplo com a sua marca.",
  },
  {
    title: "Contrato",
    body: "Gostou? Você assina o contrato do serviço on-line, pelo celular, em poucos minutos.",
  },
  {
    title: "Pagamento",
    body: "A assinatura é paga no cartão, num link seguro que chega na própria conversa.",
  },
  {
    title: "Toda semana, uma mensagem com as ofertas",
    body: "No dia que você escolher, a gente pede as ofertas da semana. Você responde com os produtos e os preços, em texto, foto ou PDF, e confere a lista antes de ela virar encarte.",
  },
  {
    title: "Você aprova e nós publicamos",
    body: "O encarte chega pronto na conversa. Você ajusta o que quiser, pede o vídeo narrado e confirma a publicação. Só então ele vai para o Instagram e o Facebook da loja.",
  },
];

/** O que o acesso às redes permite, dito com todas as letras para quem conecta e para a revisão da Meta (L8). */
const PUBLISHING = [
  "Você conecta o Instagram e a Página do Facebook da loja pelo login oficial da Meta, num link que mandamos na conversa. Sem Página no Facebook, dá para conectar só o Instagram.",
  "Usamos esse acesso para publicar no feed e nos stories os encartes e os vídeos que você aprovou, e para confirmar que cada publicação foi ao ar.",
  "Nada é publicado sem o seu ok, e você pode desconectar as contas quando quiser.",
];

export default function Service() {
  return (
    <section id="como-funciona" className="mx-auto max-w-[1200px] px-4 pt-28 sm:px-7">
      <div className="grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0">
          <Eyebrow>Como funciona pelo WhatsApp</Eyebrow>
          <h2 className="mt-3 text-[32px] font-black leading-[1.1] tracking-[-0.03em] text-ink text-balance sm:text-[40px]">
            Você manda as ofertas. O Encarte Oferta cuida da divulgação
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-2 text-pretty">
            Tudo acontece no aplicativo que você já usa o dia inteiro. Você conversa, manda as ofertas e aprova. O encarte, o
            vídeo e a publicação ficam com a gente.
          </p>

          <ol className="relative mt-8 space-y-6 before:absolute before:bottom-4 before:left-[17px] before:top-4 before:w-0.5 before:bg-[repeating-linear-gradient(to_bottom,#FFC814_0_6px,transparent_6px_12px)]">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative flex gap-4">
                <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-brand text-[14px] font-black text-on-brand ring-4 ring-background">
                  {i + 1}
                </span>
                <div className="pt-1">
                  <h3 className="text-[15.5px] font-extrabold text-ink">{s.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-ink-2 text-pretty">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <CtaButton href={CTA_LINK} external arrow variant="brand" className="mt-9">
            Quero a minha demonstração grátis
          </CtaButton>
        </div>

        <aside
          aria-labelledby="servico-publicacao"
          className="min-w-0 rounded-[20px] border border-line bg-surface p-7 shadow-[0_24px_60px_rgba(20,24,40,0.10)] sm:p-8"
        >
          <div className="flex items-center gap-2 text-brand-ink">
            <InstagramLogo size={28} weight="bold" aria-hidden />
            <FacebookLogo size={28} weight="bold" aria-hidden />
          </div>
          <h3 id="servico-publicacao" className="mt-4 text-[20px] font-extrabold tracking-[-0.01em] text-ink">
            Publicação no Instagram e no Facebook faz parte do serviço
          </h3>
          <ul className="mt-5 space-y-4">
            {PUBLISHING.map((text) => (
              <li key={text} className="flex gap-3 text-[14.5px] leading-relaxed text-ink-2 text-pretty">
                <CheckCircle size={20} weight="fill" className="mt-0.5 shrink-0 text-brand-strong" aria-hidden />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
