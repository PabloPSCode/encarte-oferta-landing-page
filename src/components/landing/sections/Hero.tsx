import { CTA_LINK, SITE } from "@/content/site";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import CtaButton from "../CtaButton";
import HeroChat from "../HeroChat";

const STATS = [
  { value: "1 mensagem", label: "para pedir o seu encarte" },
  { value: "+40 mil", label: "produtos no catálogo" },
  { value: "8 ramos", label: "com temas próprios" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand via-brand to-brand-strong">
      {/* retícula de impressão, lembrando o panfleto de papel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:radial-gradient(#1A1400_1.2px,transparent_1.3px)] [background-size:18px_18px] [mask-image:linear-gradient(115deg,transparent_35%,black_85%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-white/20 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-4 pb-20 pt-14 sm:px-7 lg:grid-cols-[1.05fr_0.95fr] lg:pb-20 lg:pt-14">
        <div className="min-w-0">
          <h1 className="mt-5 text-[40px] font-black leading-[1.04] tracking-[-0.035em] text-on-brand text-balance sm:text-[54px] lg:text-[60px]">
            Você envia as ofertas. Nós cuidamos{" "}
            <span className="relative mb-3 mt-1 inline-block -rotate-2 whitespace-nowrap rounded-[10px] bg-accent px-3 pb-1 text-white shadow-[0_8px_0_#9A1414]">
              do resto.
            </span>
          </h1>
          <p className="mt-6 max-w-[540px] text-[16.5px] font-medium leading-relaxed text-on-brand-soft text-pretty">
            {SITE.valueProposition}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CtaButton href={CTA_LINK} external>
              <WhatsappLogo size={20} weight="fill" aria-hidden className="shrink-0" />
              Pedir demonstração grátis
            </CtaButton>
            <CtaButton href="#como-funciona" variant="ghost">
              Ver como funciona
            </CtaButton>
          </div>
          <dl className="mt-10 flex flex-wrap gap-x-9 gap-y-5">
            {STATS.map((s) => (
              <div key={s.value}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[27px] font-black tracking-[-0.03em] text-on-brand">
                  {s.value}
                </dd>
                <dd className="mt-0.5 text-[12.5px] font-semibold text-on-brand-soft">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <HeroChat className="mx-auto" />
      </div>
    </section>
  );
}
