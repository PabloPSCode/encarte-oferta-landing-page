/**
 * Fonte única dos dados reais usados na landing page e nas páginas legais.
 *
 * Os valores foram extraídos de encarte-oferta-web (src/config/environment.ts,
 * src/data/support.ts) e encarte-oferta-api (src/data/faqs.ts,
 * prisma/schema.prisma, src/data/estabilishments.ts). Ao mudar uma regra de
 * negócio nesses repositórios, atualize aqui.
 */

export const SITE = {
  name: "Encarte Oferta",
  slogan: "Você envia as ofertas. Nós cuidamos do resto",
  valueProposition:
    "Criação de encartes, vídeos e publicações promocionais com inteligência artificial, diretamente pelo WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://encarteoferta.com.br",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "https://app.encarteoferta.com.br",
  /** Pixel "Encarte Oferta - Landing Page". O ID não é segredo: fica visível nas requisições do site. */
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "1463637755971722",
};

/**
 * Operador da plataforma (controlador dos dados, para fins da LGPD).
 * CNPJ, endereço e comarca do foro não constam nos repositórios: preencha
 * aqui antes de publicar. Campos vazios não são exibidos nas páginas legais.
 */
export const COMPANY = {
  legalName: "PLS Sistemas",
  cnpj: "47.463.499/0001-37",
  address: "",
  forum: "",
};

export const SUPPORT = {
  email: "contato@plssistemas.com.br",
  whatsapp: "553194817962",
  whatsappLabel: "(31) 9481-7962",
  whatsappHours: "Segunda a sexta, das 9h às 18h",
  emailHours: "Respondemos em até 1 dia útil, de segunda a sexta",
};

/**
 * WhatsApp de vendas: atende quem chega pelo site ou pelos anúncios e leva para
 * o do atendimento (SUPPORT), onde ficam a demonstração, o contrato, o
 * pagamento e os clientes.
 */
export const SALES = {
  /** Sem o nono dígito, como a Meta registrou o número: assim a página do wa.me mostra o nome da empresa. */
  whatsapp: "553192267961",
  whatsappLabel: "(31) 99226-7961",
};

export const LEGAL_UPDATED_AT = "23 de setembro de 2026";

export const PRIVACY_UPDATED_AT = "17 de dezembro de 2026";

/**
 * Política de cancelamento (encarte-oferta-api: src/domain/companies/
 * trialPeriod.ts e refundPolicy.ts). Cancelado em até 7 dias da contratação, o
 * plano é reembolsado descontando cada vídeo com IA gerado no período; depois
 * disso, não há reembolso e o acesso segue até o fim do ciclo pago.
 */
export const REFUND_POLICY = {
  days: 7,
  href: "/politica-de-cancelamento",
  /** Usado quando a API não informa `videoRefundChargeInCents` (R$ 3,50). */
  defaultVideoChargeInCents: 350,
  updatedAt: "15 de dezembro de 2026",
};

export const linkTo = (number: string, message: string) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

/** Abre o WhatsApp do atendimento: clientes, e quem já está contratando. */
export function whatsappLink(message: string) {
  return linkTo(SUPPORT.whatsapp, message);
}

/** Abre o WhatsApp de vendas: quem ainda está conhecendo o Encarte Oferta. */
export function salesLink(message: string) {
  return linkTo(SALES.whatsapp, message);
}

/**
 * O CTA principal: o atendimento começa no WhatsApp, com um encarte de
 * demonstração grátis, e a contratação segue lá mesmo. /cadastro continua para
 * quem prefere assinar só o painel.
 */
export const CTA_LINK = salesLink(
  "Olá! Quero receber um encarte de demonstração grátis para a minha loja."
);

/**
 * Links de volta para a conversa com o atendente, nas páginas de pagamento, de
 * contrato e de conexão das redes sociais. Sem `data-meta-lead`: quem já está no atendimento não é um lead
 * novo, e a mensagem não ganha o código da campanha.
 */
export const WHATSAPP_RETURN_LINKS = {
  paid: whatsappLink("Pronto, fiz o pagamento!"),
  signed: whatsappLink("Pronto, assinei o contrato!"),
  declined: whatsappLink("Recusei o contrato e quero conversar sobre ele."),
  newSigningLink: whatsappLink("O link do contrato não abriu. Pode me mandar outro?"),
  connected: whatsappLink("Pronto, conectei as minhas redes sociais!"),
  newConnectLink: whatsappLink("Não consegui conectar as minhas redes sociais. Pode me mandar outro link?"),
  usedConnectLink: whatsappLink("Abri de novo o link para conectar as minhas redes sociais. Podemos continuar?"),
  cardUpdated: whatsappLink("Pronto, atualizei o cartão da assinatura!"),
  cardNotUpdated: whatsappLink("Não consegui atualizar o cartão da assinatura. Pode me ajudar?"),
  help: whatsappLink("Olá! Preciso de ajuda com o meu cadastro pelo WhatsApp."),
};

export const PLANS_LINK = salesLink(
  "Olá! Quero saber os valores dos planos do Encarte Oferta (Start, Avançado e Profissional)."
);

/**
 * Ramos de atividade aceitos no cadastro (encarte-oferta-api/src/data/estabilishments.ts).
 * `slug` aponta para a página dedicada do segmento (src/content/segments.ts);
 * ramos sem página aparecem na seção Segmentos sem link.
 */
export const SEGMENTS = [
  { label: "Supermercados e mercearias", icon: "ShoppingCart", slug: "supermercados-e-mercearias" },
  { label: "Açougues", icon: "Knife", slug: "acougues" },
  { label: "Feiras e sacolões", icon: "Carrot", slug: "feiras-e-sacoloes" },
  { label: "Pet shops", icon: "PawPrint", slug: "pet-shops" },
  { label: "Lojas de materiais de construção", icon: "HardHat", slug: "lojas-de-materiais-de-construcao" },
  { label: "Lojas de pneus", icon: "Tire", slug: "lojas-de-pneus" },
  { label: "Lojas de EPIs", icon: "ShieldCheck", slug: "lojas-de-epis" },
  { label: "Lojas de suplementos", icon: "Barbell", slug: "lojas-de-suplementos" },
] as const;

/**
 * Perguntas da central de ajuda (encarte-oferta-api/src/data/faqs.ts) e as do
 * serviço pelo WhatsApp, que o atendimento responde na conversa.
 */
export const FAQ = [
  {
    q: "O que é o Encarte Oferta?",
    a: "É o seu assistente de marketing promocional pelo WhatsApp. Você manda as ofertas da semana na conversa, nós fazemos o encarte (imagem para feed e stories, e vídeo narrado) e, depois da sua aprovação, publicamos no Instagram e no Facebook da loja. Um painel on-line acompanha o serviço, para quando você quiser mexer em algo por conta própria.",
  },
  {
    q: "Como funciona o serviço pelo WhatsApp?",
    a: "Começa com um encarte de demonstração grátis. Se gostar, você assina o contrato on-line e paga a assinatura no cartão, tudo por links que chegam na conversa. Depois, toda semana, no dia que você escolher, pedimos as ofertas: você manda os produtos e os preços, confere a lista, aprova o encarte e confirma a publicação.",
  },
  {
    q: "Como mando as minhas ofertas?",
    a: "Escreva um produto e o preço por linha, por exemplo “Arroz 5 kg 24,90”, ou envie uma foto ou um PDF da lista, com até 10 MB. Mostramos o que foi encontrado no catálogo para você confirmar ou corrigir. Por enquanto, áudios ainda não são lidos.",
  },
  {
    q: "Preciso usar o painel?",
    a: "Não. Pedir o encarte, editar, gerar o vídeo, publicar e agendar são coisas que você faz na conversa. O painel é um apoio: serve para montar um encarte do seu jeito, com a prévia na tela, e para tarefas como mudar a data de um agendamento ou trocar de plano. Quem contrata pelo WhatsApp tem os dois, com o mesmo cadastro e a mesma cota. Quem prefere fazer tudo sozinho pode assinar pelo site e usar só o painel.",
  },
  {
    q: "Vocês publicam nas minhas redes sem eu ver?",
    a: "Não. Cada encarte só é publicado depois que você aprova e confirma a publicação na conversa. Se preferir, recebe o encarte pronto e não publica.",
  },
  {
    q: "Como conecto e desconecto o Instagram e o Facebook?",
    a: "Para conectar, você faz o login oficial da Meta num link que mandamos na conversa e escolhe o Instagram e a Página do Facebook da loja (ou só o Instagram, se a loja não tiver Página). Usamos esse acesso apenas para publicar o que você aprovou. Para desconectar, use Configurações → Conexões no painel ou remova o acesso nas configurações do próprio Instagram ou Facebook.",
  },
  {
    q: "O que preciso para começar?",
    a: "Os dados da empresa (razão social, nome fantasia, CNPJ ativo na Receita Federal, endereço e ramo de atividade) e a configuração do encarte: logo, slogan, cores, telefone, WhatsApp, redes sociais, endereço, site e formas de pagamento aceitas. Esses dados aparecem automaticamente no rodapé dos encartes.",
  },
  {
    q: "Preciso cadastrar todos os meus produtos?",
    a: "Não. O catálogo tem mais de 40 mil produtos com foto, EAN e unidade, prontos para usar. Para itens próprios, como produtos caseiros, a granel ou cortes feitos na loja, você cadastra um produto personalizado com foto em PNG, JPEG ou WEBP de até 7 MB, e o fundo é removido automaticamente.",
  },
  {
    q: "Como funcionam os créditos do plano?",
    a: "Cada plano tem uma cota mensal de encartes, temas gerados com IA e vídeos gerados com IA. Cada geração consome 1 crédito. Se a geração falhar, o crédito volta para você automaticamente. Os créditos são renovados todo dia 1º, à 00h (horário de Brasília), e o saldo não usado não acumula para o mês seguinte.",
  },
  {
    q: "Posso mudar de plano no meio do mês?",
    a: "Sim. Ao trocar de plano, a cota do novo plano é somada ao saldo atual, e os créditos já usados continuam contabilizados.",
  },
  {
    q: "Em quais redes consigo publicar?",
    a: "Você conecta suas contas do Instagram e do Facebook e agenda a publicação no feed, nos stories ou nos reels (reels apenas para vídeos). Também é possível baixar a imagem em alta resolução, baixar o vídeo ou enviar direto pelo WhatsApp.",
  },
  {
    q: "Posso ter mais de uma pessoa usando a conta?",
    a: "Sim. Cada empresa tem um administrador, que adiciona as pessoas da equipe. Elas também podem mandar as ofertas e criar encartes, vídeos, produtos, temas e agendamentos.",
  },
  {
    q: "Posso cancelar? Tem reembolso?",
    a: "Sim, a qualquer momento. Se cancelar em até 7 dias da contratação, devolvemos o valor pago, descontando apenas os vídeos com IA gerados nesse período. Depois disso, não há reembolso e o acesso continua até o fim do ciclo já pago. Os detalhes estão na Política de Cancelamento.",
  },
  {
    q: "Posso mudar o ramo de atividade depois?",
    a: "Não. O ramo é definido no cadastro e determina as categorias de produtos e os temas disponíveis. Ramos maiores já incluem categorias de outros: um supermercado, por exemplo, também tem acesso a categorias pet.",
  },
] as const;

export function formatBRL(cents: number) {
  return (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
