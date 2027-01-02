import { COMPANY, SALES, SITE, SUPPORT, salesLink, whatsappLink } from "@/content/site";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import Logo from "./Logo";

const PRODUCT_LINKS = [
  { href: "/#como-funciona", label: "Como funciona" },
  { href: "/#recursos", label: "Recursos" },
  { href: "/#painel", label: "Painel de apoio" },
  { href: "/#segmentos", label: "Segmentos" },
  { href: "/#planos", label: "Planos" },
  { href: "/#duvidas", label: "Dúvidas frequentes" },
  { href: "/blog", label: "Blog" },
];

const LEGAL_LINKS = [
  { href: "/termos-de-uso", label: "Termos de Uso" },
  { href: "/politica-de-privacidade", label: "Política de Privacidade" },
  { href: "/politica-de-cancelamento", label: "Política de Cancelamento" },
  { href: "/meus-dados", label: "Meus Dados" },
];

/** `showLinks={false}` tira as colunas Produto e Legal: no quiz, nada leva para fora dele. */
export default function Footer({ showLinks = true }: { showLinks?: boolean }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-accent text-white/80">
      <div className="h-1.5 bg-gradient-to-r from-accent via-accent-hot to-brand" />
      <div
        className={clsx(
          "mx-auto grid max-w-[1200px] gap-12 px-4 py-14 sm:px-7",
          showLinks ? "md:grid-cols-[1.4fr_1fr_1fr_1.3fr]" : "md:grid-cols-[1fr_auto]",
        )}
      >
        <div>
          <Logo height={32} />
          <p className="mt-5 max-w-[300px] text-[15px] font-extrabold leading-snug text-white">{SITE.slogan}.</p>
          <p className="mt-2 max-w-[300px] text-[13.5px] leading-relaxed text-white/80">{SITE.valueProposition}</p>
          {/* As margens negativas compensam a borda transparente do arquivo e alinham o selo à coluna. */}
          <Image
            src="/brand/founders_club_seil.png"
            alt="Selo Founders Club: Startup Verificada"
            width={184}
            height={104}
            className="-mb-2 -ml-[9px] mt-4"
          />
        </div>

        {showLinks && (
          <>
            <FooterColumn title="Produto" links={PRODUCT_LINKS} />
            <FooterColumn title="Legal" links={[...LEGAL_LINKS, { href: SITE.appUrl, label: "Acessar o painel" }]} />
          </>
        )}

        <div>
          <h2 className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-brand">
            Atendimento
          </h2>
          <ul className="mt-4 space-y-3.5 text-[13.5px]">
            <li>
              <a
                href={salesLink("Olá! Quero conhecer o Encarte Oferta.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 font-bold text-white hover:text-brand"
              >
                <WhatsappLogo size={20} weight="fill" className="text-[#25D366]" />
                {SALES.whatsappLabel}
              </a>
              <p className="mt-1 pl-[30px] text-[12px] text-white/80">Quero conhecer ou contratar</p>
            </li>
            <li>
              <a
                href={whatsappLink("Olá! Preciso de ajuda com o Encarte Oferta.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 font-bold text-white hover:text-brand"
              >
                <WhatsappLogo size={20} weight="fill" className="text-[#25D366]" />
                {SUPPORT.whatsappLabel}
              </a>
              <p className="mt-1 pl-[30px] text-[12px] text-white/80">Já sou cliente. {SUPPORT.whatsappHours}</p>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-4 py-6 text-[12px] text-white/80 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p>
            © {year} {SITE.name}. Todos os direitos reservados.
          </p>
          <p>
            Operado por {COMPANY.legalName}, CNPJ <span className="whitespace-nowrap">{COMPANY.cnpj}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-brand">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-[13.5px] font-semibold text-white/75 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
