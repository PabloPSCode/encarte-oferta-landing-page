"use client";

import CtaButton from "@/components/landing/CtaButton";
import { TextField } from "@/components/registration/Field";
import { FormAlert, SubmitButton } from "@/components/registration/FormParts";
import { QUIZ_QUESTIONS, quizWhatsappLink, type QuizChoiceQuestion } from "@/content/quiz";
import type { QuizSubmissionDTO } from "@/dtos/quiz";
import { campaign, withCampaignCode } from "@/services/campaign";
import { metaPixel } from "@/services/metaPixel";
import { submitQuiz } from "@/services/quiz";
import { isValidEmail, normalizeEmail } from "@/utils/quiz";
import { ArrowLeft, WarningCircle, WhatsappLogo } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import QuizDone from "./QuizDone";

type QuizFormValues = Omit<QuizSubmissionDTO, "campaign">;

/** O quiz, uma pergunta por vez. No fim, salva as respostas no CRM e leva ao WhatsApp. */
export default function QuizForm() {
  const [step, setStep] = useState(0);
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);
  const content = useRef<HTMLDivElement>(null);
  const shownStep = useRef(0);

  const {
    register,
    handleSubmit,
    trigger,
    setError,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<QuizFormValues>({
    defaultValues: { segment: "", relationship: "", revenue: "", email: "" },
  });

  const question = QUIZ_QUESTIONS[step];
  const isLastStep = step === QUIZ_QUESTIONS.length - 1;

  // As perguntas têm alturas diferentes: a cada troca, a tela volta ao topo e o
  // foco vai para o quiz, para o leitor de tela anunciar a nova pergunta.
  useEffect(() => {
    if (shownStep.current === step && !whatsappHref) return;
    shownStep.current = step;
    content.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [step, whatsappHref]);

  const onContinue = async (event: React.FormEvent) => {
    event.preventDefault();
    if (question.inputType === "radio" && (await trigger(question.id))) setStep(step + 1);
  };

  const onSubmit = async (values: QuizFormValues) => {
    const code = campaign.get();
    try {
      await submitQuiz({ ...values, campaign: code });
    } catch {
      return setError("root", { message: "Não conseguimos enviar as suas respostas. Tente de novo ou fale com a gente pelo WhatsApp." });
    }

    metaPixel.track("Lead");
    const href = quizWhatsappLink(values.segment, normalizeEmail(values.email));
    setWhatsappHref(code ? withCampaignCode(href, code) : href);
  };

  return (
    <div ref={content} tabIndex={-1} className="w-full max-w-[520px] outline-none">
      {whatsappHref ? (
        <QuizDone whatsappHref={whatsappHref} />
      ) : (
        <form onSubmit={isLastStep ? handleSubmit(onSubmit) : onContinue} noValidate className="flex flex-col gap-6">
          <Progress current={step + 1} total={QUIZ_QUESTIONS.length} />

          {question.inputType === "radio" ? (
            <RadioQuestion
              key={question.id}
              question={question}
              error={errors[question.id]?.message}
              field={register(question.id, { required: "Escolha uma das opções para continuar." })}
            />
          ) : (
            <fieldset>
              <QuestionTitle>{question.question}</QuestionTitle>
              <TextField
                id="quizEmail"
                type="email"
                label="E-mail"
                placeholder="voce@suaempresa.com.br"
                autoComplete="email"
                inputMode="email"
                error={errors.email?.message}
                {...register("email", {
                  required: "Informe o seu e-mail.",
                  validate: (v) => isValidEmail(v) || "Informe um e-mail válido, como voce@suaempresa.com.br.",
                })}
              />
            </fieldset>
          )}

          {errors.root && <FormAlert>{errors.root.message}</FormAlert>}

          <div className="flex flex-col gap-3">
            <SubmitButton loading={isSubmitting} loadingLabel="Enviando as respostas…">
              {isLastStep ? "Enviar respostas" : "Continuar"}
            </SubmitButton>
            {/* O CRM falhou: a pessoa ainda consegue chegar ao atendimento. */}
            {errors.root && (
              <CtaButton href={quizWhatsappLink(getValues("segment"), normalizeEmail(getValues("email")))} external variant="whatsapp">
                <WhatsappLogo size={20} weight="fill" aria-hidden />
                Falar pelo WhatsApp
              </CtaButton>
            )}
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-[13px] py-3 text-[14px] font-bold text-ink-2 hover:text-ink"
              >
                <ArrowLeft size={16} weight="bold" aria-hidden /> Voltar
              </button>
            )}
          </div>

          {isLastStep && (
            <p className="text-center text-[12.5px] leading-relaxed text-ink-2">
              Usamos as suas respostas só para falar com você sobre o serviço, como explica a nossa{" "}
              <Link href="/politica-de-privacidade" target="_blank" className="font-bold underline">
                Política de Privacidade
              </Link>
              .
            </p>
          )}
        </form>
      )}
    </div>
  );
}

function Progress({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-3">
      <div
        role="progressbar"
        aria-label="Progresso do quiz"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current}
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-line"
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-300"
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
      <span className="text-[13px] font-bold text-ink-2">
        {current} de {total}
      </span>
    </div>
  );
}

function QuestionTitle({ children }: { children: React.ReactNode }) {
  return (
    <legend className="mb-5 text-[22px] font-black leading-tight tracking-[-0.02em] text-ink text-balance sm:text-[26px]">
      {children}
    </legend>
  );
}

function RadioQuestion({
  question,
  error,
  field,
}: {
  question: QuizChoiceQuestion;
  error?: string;
  field: UseFormRegisterReturn;
}) {
  const errorId = `${question.id}-error`;

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <QuestionTitle>{question.question}</QuestionTitle>
      <div className="flex flex-col gap-2.5">
        {question.options.map((option) => (
          <label
            key={option.value}
            className="flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[12px] border-[1.5px] border-line px-4 py-3 text-[15px] font-semibold text-ink transition-colors hover:border-brand-strong has-[:checked]:border-brand-strong has-[:checked]:bg-brand-tint has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand/40"
          >
            <input type="radio" value={option.value} className="size-[18px] shrink-0 accent-brand-ink outline-none" {...field} />
            {option.label}
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-3 flex items-start gap-1.5 text-[13px] font-semibold text-accent">
          <WarningCircle size={16} weight="fill" className="mt-px shrink-0" />
          {error}
        </p>
      )}
    </fieldset>
  );
}
