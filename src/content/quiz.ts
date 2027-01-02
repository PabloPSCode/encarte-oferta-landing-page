import { linkTo, SITE } from "@/content/site";
import { ESTABILISHMENTS } from "@/dtos/registration";

/**
 * O quiz de /quiz, que qualifica quem chega pelos anúncios da Meta. As perguntas
 * aparecem na ordem de `order`. O `value` de cada opção é o que o formulário
 * envia; o `label` é o que a pessoa lê e o que fica nas observações do lead no CRM.
 */

export interface QuizOption {
  value: string;
  label: string;
}

export type QuizChoiceId = "segment" | "relationship" | "revenue";

export interface QuizChoiceQuestion {
  id: QuizChoiceId;
  question: string;
  inputType: "radio";
  options: readonly QuizOption[];
  order: number;
}

/** O nome e o e-mail. O telefone chega quando a pessoa escreve no WhatsApp. */
export type QuizTextId = "name" | "email";

export interface QuizTextQuestion {
  id: QuizTextId;
  question: string;
  inputType: "text";
  order: number;
}

export type QuizQuestion = QuizChoiceQuestion | QuizTextQuestion;

const QUESTIONS: QuizQuestion[] = [
  {
    id: "name",
    question: "Para começar, qual é o seu nome?",
    inputType: "text",
    order: 1,
  },
  {
    id: "segment",
    question: "Qual o segmento do seu estabelecimento?",
    inputType: "radio",
    options: ESTABILISHMENTS,
    order: 2,
  },
  {
    id: "relationship",
    question: "Qual a sua relação com o estabelecimento?",
    inputType: "radio",
    options: [
      { value: "proprietario", label: "Proprietário" },
      { value: "socio", label: "Sócio" },
      { value: "funcionario-gerente", label: "Funcionário/gerente" },
      { value: "investidor", label: "Investidor" },
    ],
    order: 3,
  },
  {
    id: "revenue",
    question: "Qual o faturamento mensal aproximado do estabelecimento?",
    inputType: "radio",
    options: [
      { value: "2000-5000", label: "R$ 2.000 - R$ 5.000" },
      { value: "5001-10000", label: "R$ 5.001 - R$ 10.000" },
      { value: "10001-20000", label: "R$ 10.001 - R$ 20.000" },
      { value: "acima-20000", label: "Acima de R$ 20.000" },
    ],
    order: 4,
  },
  {
    id: "email",
    question: "Para finalizarmos, digite o melhor email para contato.",
    inputType: "text",
    order: 5,
  },
];

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [...QUESTIONS].sort((a, b) => a.order - b.order);

/** O texto da opção escolhida, ou `undefined` se o valor não for uma das opções da pergunta. */
export function quizAnswerLabel(id: QuizChoiceId, value: unknown): string | undefined {
  const question = QUESTIONS.find((q): q is QuizChoiceQuestion => q.id === id);
  return question?.options.find((option) => option.value === value)?.label;
}

/** O WhatsApp do atendimento: quem responde ao quiz já chega para a demonstração, sem passar pelo de vendas. */
const QUIZ_WHATSAPP = "5531994817962";

/**
 * Abre o WhatsApp do atendimento com a mensagem pronta. O e-mail vai nela porque é
 * por ele que o CRM reconhece o lead do quiz, ainda sem telefone, e guarda nele o
 * número de quem escreveu.
 */
export function quizWhatsappLink(segment: string, email: string) {
  return linkTo(
    QUIZ_WHATSAPP,
    `Olá! Respondi ao quiz do ${SITE.name} e quero receber um encarte de demonstração grátis para a minha loja. ` +
      `Meu segmento: ${quizAnswerLabel("segment", segment)}. Meu e-mail: ${email}`
  );
}
