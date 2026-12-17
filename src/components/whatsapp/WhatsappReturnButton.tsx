import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import clsx from "clsx";

/**
 * Volta para a conversa com o atendente. Não é um CtaButton de propósito: sem
 * `data-meta-lead`, quem já está no atendimento não conta como lead novo.
 */
export default function WhatsappReturnButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        "inline-flex items-center justify-center gap-2.5 rounded-[13px] px-7 py-4 text-[15px] font-extrabold transition-colors",
        variant === "primary"
          ? "bg-[#1FA855] text-white hover:bg-[#178a45]"
          : "border border-line text-ink hover:bg-surface-2",
      )}
    >
      <WhatsappLogo size={20} weight="fill" />
      {children}
    </a>
  );
}
