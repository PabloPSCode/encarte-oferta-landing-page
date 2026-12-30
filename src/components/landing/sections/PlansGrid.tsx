"use client";

import type { PlanName, PlanResponseDTO } from "@/dtos/plans";
import { REFUND_POLICY, formatBRL, salesLink } from "@/content/site";
import {
  annualDiscountPercentage,
  chargeInCents,
  monthlyEquivalentInCents,
  planAllowances,
  planInclusions,
  planTitle,
  videoRefundChargeOf,
} from "@/utils/plans";
import { Check, Minus, WhatsappLogo } from "@phosphor-icons/react";
import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";

type Cycle = "month" | "year";

/** Plano destacado com o selo "Mais popular". */
const POPULAR_PLAN: PlanName = "avançado";

export default function PlansGrid({ plans }: { plans: PlanResponseDTO[] }) {
  /** Abre no anual, que tem o menor valor por mês. */
  const [cycle, setCycle] = useState<Cycle>("year");
  const bestDiscount = Math.max(
    0,
    ...plans.map((p) => annualDiscountPercentage(p) ?? 0),
  );
  const hasAnnualOffer = bestDiscount > 0;

  return (
    <>
      {hasAnnualOffer && (
        <div className="mt-10 flex flex-col items-center gap-3">
          <div
            role="radiogroup"
            aria-label="Ciclo de cobrança"
            className="inline-flex rounded-full border border-line bg-surface p-1"
          >
            {(
              [
                ["month", "Mensal"],
                ["year", "Anual"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={cycle === value}
                onClick={() => setCycle(value)}
                className={clsx(
                  "items-center gap-2 rounded-full px-5 py-2 text-[13.5px] font-extrabold transition-colors",
                  cycle === value
                    ? "bg-on-brand text-brand"
                    : "text-ink-2 hover:text-ink",
                )}
              >
                {label}
                {value === "year" && bestDiscount > 0 && (
                  <span
                    className={clsx(
                      "rounded-full px-2 py-0.5 text-[10.5px] font-extrabold",
                      cycle === "year"
                        ? "bg-brand text-on-brand"
                        : "bg-accent-tint text-accent",
                    )}
                  >
                    -{bestDiscount}%
                  </span>
                )}
              </button>
            ))}
          </div>
          <p className="text-[12.5px] font-semibold text-ink-soft">
            Pague uma vez por ano e economize até {bestDiscount}%.
          </p>
        </div>
      )}

      <div className="mt-10 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
        {plans.map((plan) => {
          const title = planTitle(plan);
          const isPopular = plan.name === POPULAR_PLAN;
          const discount = annualDiscountPercentage(plan);
          const isYear = hasAnnualOffer && cycle === "year";

          return (
            <article
              key={plan.id}
              className={clsx(
                "relative flex flex-col rounded-[22px] bg-surface p-7",
                isPopular
                  ? "border-2 border-brand shadow-[0_18px_44px_rgba(224,166,0,0.22)] lg:-mt-4 lg:pb-10"
                  : "border border-line",
              )}
            >
              {isPopular && (
                <span className="absolute -top-3.5 left-[50%] -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-white">
                  Mais popular
                </span>
              )}
              <h3 className="text-[22px] font-black tracking-[-0.02em] text-ink">
                {title}
              </h3>

              {/* Em destaque, sempre o valor por mês. No anual, a cobrança do ano
                  inteiro vem logo abaixo, em letra menor. */}
              <p className="mt-4 min-h-[20px] text-[13px] font-semibold text-ink-2">
                {isYear && discount ? (
                  <>
                    <span className="sr-only">De </span>
                    <s>{formatBRL(plan.monthValueInCents)}</s>
                    <strong className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[11px] font-extrabold text-white">
                      -{discount}%
                    </strong>
                  </>
                ) : (
                  <>Cobrança mensal</>
                )}
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5">
                <span className="text-[34px] font-black tracking-[-0.03em] text-ink">
                  {formatBRL(
                    isYear
                      ? monthlyEquivalentInCents(plan)
                      : plan.monthValueInCents,
                  )}
                </span>
                <span className="text-[13px] font-bold text-ink-soft">
                  /mês
                </span>
              </div>
              <p className="mt-1 min-h-[20px] text-[12.5px] text-ink-soft">
                {isYear ? (
                  <>
                    {formatBRL(chargeInCents(plan, "yearly"))} por ano, à vista
                  </>
                ) : discount ? (
                  <>
                    ou {formatBRL(monthlyEquivalentInCents(plan))}/mês no plano
                    anual,{" "}
                    <strong className="font-extrabold text-accent">
                      economize {discount}%
                    </strong>
                  </>
                ) : (
                  <>Sem desconto no plano anual</>
                )}
              </p>

              <div className="my-6 h-px bg-line" />

              <dl className="grid grid-cols-2 gap-3">
                {planAllowances(plan).map((a) => (
                  <div
                    key={a.label}
                    className="flex flex-col-reverse justify-end rounded-[14px] bg-surface-2 px-3.5 py-3"
                  >
                    <dt className="mt-1.5 text-[11.5px] font-semibold leading-snug text-ink-2">
                      {a.label}
                    </dt>
                    <dd className="text-[22px] font-black leading-none tracking-[-0.02em] text-ink">
                      {a.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-6 space-y-2.5">
                {planInclusions(plan).map((inc) => (
                  <li
                    key={inc.label}
                    className={clsx(
                      "flex items-center gap-2.5 text-[13.5px]",
                      inc.included
                        ? "text-ink-2"
                        : "text-ink-soft line-through",
                    )}
                  >
                    <span
                      className={clsx(
                        "grid size-5 shrink-0 place-items-center rounded-full",
                        inc.included
                          ? "bg-brand-tint text-brand-ink"
                          : "bg-surface-2 text-ink-soft",
                      )}
                    >
                      {inc.included ? (
                        <Check size={12} weight="bold" />
                      ) : (
                        <Minus size={12} weight="bold" />
                      )}
                    </span>
                    {inc.label}
                  </li>
                ))}
              </ul>

              {/* O caminho principal é a conversa: atendimento pelo WhatsApp e painel, com contrato assinado por lá. */}
              <a
                href={salesLink(
                  `Olá! Quero contratar o plano ${title} (${isYear ? "anual" : "mensal"}) do Encarte Oferta.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                data-meta-lead
                className={clsx(
                  "mt-7 inline-flex items-center justify-center gap-2 rounded-[12px] px-5 py-3.5 text-center text-[14px] font-extrabold transition-all",
                  isPopular
                    ? "bg-gradient-to-br from-brand to-brand-strong text-on-brand shadow-brand hover:brightness-105"
                    : "bg-accent text-white hover:bg-black",
                )}
              >
                <WhatsappLogo size={18} weight="fill" aria-hidden />
                Contratar o {title}
              </a>
              {/* Pelo site, a loja assina só o painel. /cadastro já vem com o plano e o ciclo escolhidos aqui. */}
              <Link
                href={{
                  pathname: "/cadastro",
                  query: { plano: plan.name, ciclo: isYear ? "anual" : "mensal" },
                }}
                data-meta-lead
                className="mt-3 text-center text-[12.5px] font-bold text-ink-2 underline-offset-2 hover:text-accent hover:underline"
              >
                ou assine só o painel pelo site
              </Link>
            </article>
          );
        })}
      </div>

      <p className="mt-6 text-center text-[13px] leading-relaxed text-ink-2 text-pretty">
        <strong className="text-ink">
          Garantia de {REFUND_POLICY.days} dias:
        </strong>{" "}
        cancele nesse prazo e devolvemos o valor pago, descontando apenas os
        vídeos com IA gerados no período (
        {formatBRL(videoRefundChargeOf(plans))} por vídeo).{" "}
        <Link
          href={REFUND_POLICY.href}
          className="font-extrabold text-accent hover:underline"
        >
          Política de Cancelamento
        </Link>
      </p>

      <article className="mt-5 flex flex-col gap-6 rounded-[22px] border border-dashed border-brand-strong bg-brand-tint/60 p-7 md:flex-row md:items-center md:justify-between">
        <div className="max-w-[640px]">
          <h3 className="text-[22px] font-black tracking-[-0.02em] text-ink">
            Personalizado
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed text-ink-2 text-pretty">
            Precisa de mais encartes, vídeos, temas com IA ou contas conectadas?
            Montamos um plano sob medida para redes de lojas e operações com
            alto volume de ofertas. Cotas e valor{" "}
            <strong className="text-ink">a combinar</strong>.
          </p>
        </div>
        <a
          href={salesLink(
            "Olá! Quero um plano personalizado do Encarte Oferta.",
          )}
          target="_blank"
          rel="noopener noreferrer"
          data-meta-lead
          className="shrink-0 rounded-[12px] bg-on-brand px-6 py-3.5 text-center text-[14px] font-extrabold text-brand transition-colors hover:bg-black"
        >
          Falar com a equipe
        </a>
      </article>
    </>
  );
}
