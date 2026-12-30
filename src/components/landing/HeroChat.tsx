"use client";

import avatar from "@/assets/avatar_hortifruti.webp";
import encarte from "@/assets/flyers/encarte_colheita_de_ofertas.webp";
import cesta from "@/assets/themes/tema_cesta_de_ofertas.webp";
import colheita from "@/assets/themes/tema_colheita_de_ofertas.webp";
import feira from "@/assets/themes/tema_feira_da_semana.webp";
import quinta from "@/assets/themes/tema_quinta_da_fruta.webp";
import { SITE } from "@/content/site";
import {
  ArrowSquareOut,
  BookmarkSimple,
  CaretLeft,
  ChatCircle,
  Check,
  Checks,
  DotsThree,
  Heart,
  InstagramLogo,
  ListBullets,
  Microphone,
  PaperPlaneRight,
  PaperPlaneTilt,
  Smiley,
  X,
} from "@phosphor-icons/react";
import clsx from "clsx";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** A lista que a loja manda: os mesmos produtos e preços do encarte que chega no fim. */
const OFFERS = `Mamão Papaya kg - de R$ 7,99 por R$ 5,99
Melancia Inteira kg - R$ 2,49
Laranja Pera kg - de R$ 3,99 por R$ 2,99
Limão Siciliano kg - R$ 12,99
Melão Espanhol kg - R$ 6,99
Abacaxi Havaí kg - R$ 5,99
Banana Nanica kg - de R$ 5,99 por R$ 4,99
Maçã Vermelha Gala kg - R$ 8,99
Coco Verde Unidade - R$ 4,99
Pera Williams kg - de R$ 11,99 por R$ 7,99`;

const PICKED_THEME = "Colheita de Ofertas";

/** O perfil que aparece no rodapé do encarte. */
const STORE_PROFILE = "seuhortifruti";

/** Como no Flow de temas do WhatsApp (encarte-oferta-api/whatsapp-flows/list-themes.json). */
const THEMES = [
  { title: "Cesta de Ofertas", image: cesta },
  { title: PICKED_THEME, image: colheita },
  { title: "Feira da Semana", image: feira },
  { title: "Quinta da Fruta", image: quinta },
];

const DESCRIPTION =
  `Exemplo de conversa no WhatsApp: o ${SITE.name} pede as ofertas da semana, a loja responde com uma lista de ` +
  `produtos e preços, escolhe o tema ${PICKED_THEME}, recebe o encarte pronto, ` +
  `manda publicar no Instagram e abre a publicação, com 25 curtidas.`;

interface Scene {
  /** Quantas mensagens da conversa já apareceram (de 0 a 9). */
  shown: number;
  typing: boolean;
  /** O balão "Colar" sobre o campo de mensagem. */
  pasteMenu: boolean;
  /** A lista está colada no campo, pronta para enviar. */
  pasted: boolean;
  sheet: boolean;
  picked: boolean;
  /** O Instagram aberto por cima da conversa: a tela de abertura e a publicação. */
  app: "splash" | "post" | null;
  tap: "field" | "paste" | "send" | "open" | "theme" | "confirm" | "publish" | "view" | null;
  leaving: boolean;
}

const START: Scene = {
  shown: 0,
  typing: true,
  pasteMenu: false,
  pasted: false,
  sheet: false,
  picked: false,
  app: null,
  tap: null,
  leaving: false,
};
/** Com movimento reduzido: a conversa parada no encarte pronto. */
const END: Scene = { ...START, shown: 6, typing: false, picked: true };

const CANCELLED = Symbol("cancelled");

/** Tempo que a publicação fica na tela antes de a conversa recomeçar. */
const HOLD_MS = 7000;

async function playScript(update: (change: Partial<Scene>) => void, wait: (ms: number) => Promise<void>) {
  const tap = async (target: NonNullable<Scene["tap"]>, change: Partial<Scene>) => {
    update({ tap: target });
    await wait(420);
    update({ tap: null, ...change });
  };

  for (;;) {
    update(START);

    // 1. O atendente pede as ofertas da semana.
    await wait(1000);
    update({ typing: false, shown: 1 });
    await wait(900);

    // 2. A loja cola a lista pronta e envia.
    await tap("field", { pasteMenu: true });
    await wait(600);
    await tap("paste", { pasteMenu: false, pasted: true });
    await wait(900);
    await tap("send", { pasted: false, shown: 2 });
    await wait(1300);

    // 3. O atendente pede o tema.
    update({ typing: true });
    await wait(1000);
    update({ typing: false, shown: 3 });
    await wait(1100);

    // 4. A loja escolhe o tema no Flow.
    await tap("open", { sheet: true });
    await wait(1200);
    await tap("theme", { picked: true });
    await wait(700);
    await tap("confirm", { sheet: false });
    await wait(400);
    update({ shown: 4 });
    await wait(700);

    // 5. O atendente avisa que está criando.
    update({ typing: true });
    await wait(900);
    update({ typing: false, shown: 5 });
    await wait(2600);

    // 6. O encarte chega.
    update({ shown: 6 });
    await wait(3000);

    // 7. A loja manda publicar no Instagram.
    await tap("publish", { shown: 7 });
    await wait(700);

    // 8. O atendente avisa que está publicando.
    update({ typing: true });
    await wait(900);
    update({ typing: false, shown: 8 });
    await wait(2600);

    // 9. O link da publicação chega, e a loja abre.
    update({ shown: 9 });
    await wait(1700);
    await tap("view", { app: "splash" });
    await wait(900);
    update({ app: "post" });
    await wait(HOLD_MS);
    update({ leaving: true });
    await wait(350);
  }
}

/**
 * A animação do topo da página: uma conversa de WhatsApp que mostra como a loja
 * pede, recebe e publica o encarte. É só ilustração, sem interação. Pausa com o celular fora
 * da tela e, com movimento reduzido, mostra direto o encarte pronto.
 */
export default function HeroChat({ className }: { className?: string }) {
  const [scene, setScene] = useState<Scene>(START);
  const [onScreen, setOnScreen] = useState(true);

  const root = useRef<HTMLDivElement>(null);
  const chat = useRef<HTMLDivElement>(null);
  const held = useRef(false);
  const release = useRef<(() => void) | null>(null);

  useEffect(() => {
    held.current = !onScreen;
    if (held.current) return;
    release.current?.();
    release.current = null;
  }, [onScreen]);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setScene(END);
      return;
    }

    let alive = true;
    const wait = async (ms: number) => {
      await new Promise<void>((resolve) => window.setTimeout(resolve, ms));
      if (alive && held.current) await new Promise<void>((resolve) => (release.current = resolve));
      if (!alive) throw CANCELLED;
    };

    playScript((change) => setScene((current) => ({ ...current, ...change })), wait).catch((reason) => {
      if (reason !== CANCELLED) throw reason;
    });

    return () => {
      alive = false;
    };
  }, []);

  /** A conversa acompanha a última mensagem, sem rolar a página. */
  useEffect(() => {
    const element = chat.current;
    if (!element) return;
    element.scrollTo({ top: scene.shown === 0 ? 0 : element.scrollHeight, behavior: scene.shown === 0 ? "instant" : "smooth" });
  }, [scene.shown, scene.typing, scene.pasted]);

  const { shown, typing, pasteMenu, pasted, sheet, picked, app, tap, leaving } = scene;

  return (
    <div ref={root} className={clsx("relative w-[290px] max-w-full", className)}>
      {/* a folha de trás, como um maço de panfletos */}
      <div aria-hidden className="absolute inset-x-[-9%] inset-y-[7%] -rotate-6 rounded-[44px] bg-accent" />

      <div
        role="img"
        aria-label={DESCRIPTION}
        className="pointer-events-none relative flex h-[clamp(500px,calc(100svh-150px),600px)] select-none flex-col overflow-hidden rounded-[44px] border-[9px] border-[#16140C] bg-[#F1EBDD] text-[12.5px] leading-[1.38] text-ink shadow-float [font-family:system-ui,-apple-system,'Segoe_UI',Roboto,sans-serif]"
      >
        <span className="absolute left-1/2 top-2 z-30 h-[22px] w-[82px] -translate-x-1/2 rounded-full bg-black" />
        <StatusBar />
        <div className="flex shrink-0 items-center gap-2 border-b border-black/10 bg-white pb-2 pl-1.5 pr-3 pt-1">
          <CaretLeft size={18} weight="bold" className="text-zap" />
          <Image src="/brand/logo-icon.svg" alt="" width={34} height={34} className="rounded-full" />
          <span className="flex flex-col leading-tight">
            <b className="text-[14px]">{SITE.name}</b>
            <small key={String(typing)} className="animate-chat-fade text-[11.5px] text-ink-2">
              {typing ? "digitando…" : "online"}
            </small>
          </span>
        </div>

        <div
          ref={chat}
          className={clsx(
            "flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden bg-[radial-gradient(rgba(26,20,0,0.09)_1px,transparent_1.2px)] bg-[length:14px_14px] px-2.5 py-3 transition-opacity duration-300",
            leaving && "opacity-0",
          )}
        >
          {shown >= 1 && (
            <Bubble time="08:02">Oi! Quais são as ofertas da semana? Pode mandar a lista por aqui.</Bubble>
          )}
          {shown >= 2 && (
            <Bubble mine time="08:03">
              <span className="whitespace-pre-line">{OFFERS}</span>
            </Bubble>
          )}
          {shown >= 3 && (
            <Bubble
              time="08:03"
              actions={
                <Action tapped={tap === "open"}>
                  <ListBullets size={16} weight="bold" />
                  Escolher tema
                </Action>
              }
            >
              Escolha um tema para criar seu encarte de ofertas
            </Bubble>
          )}
          {shown >= 4 && (
            <Bubble mine time="08:04">
              <span className="flex items-center gap-2 pr-1">
                <Image src={colheita} alt="" sizes="48px" loading="eager" className="h-[50px] w-10 rounded-[5px] object-cover" />
                <span>
                  <span className="block text-[11px] text-ink-2">Tema escolhido</span>
                  <b>{PICKED_THEME}</b>
                </span>
              </span>
            </Bubble>
          )}
          {shown >= 5 && (
            <Bubble time="08:04">
              Estamos criando seu encarte de ofertas. Leva apenas alguns segundos...
              <Progress running={shown === 5} />
            </Bubble>
          )}
          {shown >= 6 && (
            <Bubble
              time="08:05"
              media={<Image src={encarte} alt="" sizes="272px" loading="eager" className="h-auto w-full rounded-[8px]" />}
              actions={
                <>
                  <Action>Publicar no Facebook e Instagram</Action>
                  <Action tapped={tap === "publish"}>Publicar apenas no Instagram</Action>
                </>
              }
            >
              Seu encarte de ofertas foi criado. Deseja publicar no Instagram?
            </Bubble>
          )}
          {shown >= 7 && (
            <Bubble mine time="08:05">
              Sim, publicar no Instagram
            </Bubble>
          )}
          {shown >= 8 && (
            <Bubble time="08:05">
              Estamos publicando seu encarte. Leva apenas alguns segundos...
              <Progress running={shown === 8} />
            </Bubble>
          )}
          {shown >= 9 && (
            <Bubble
              time="08:06"
              media={
                <span className="flex items-center gap-2.5 rounded-[8px] bg-surface-2 pr-2">
                  <Image src={encarte} alt="" sizes="272px" loading="eager" className="size-14 rounded-l-[8px] object-cover object-top" />
                  <span className="min-w-0">
                    <b className="block truncate">{STORE_PROFILE}</b>
                    <span className="text-[11px] text-ink-2">instagram.com</span>
                  </span>
                </span>
              }
              actions={
                <Action tapped={tap === "view"}>
                  <ArrowSquareOut size={16} weight="bold" />
                  Ver publicação
                </Action>
              }
            >
              Seu encarte de ofertas foi publicado! Clique no botão abaixo
            </Bubble>
          )}
          {typing && (
            <span className="flex animate-chat-pop gap-1 self-start rounded-[10px] rounded-tl-[3px] bg-white px-3 py-2.5 shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
              {[0, 150, 300].map((delay) => (
                <i
                  key={delay}
                  className="size-1.5 animate-chat-dot rounded-full bg-ink-2"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-end gap-1.5 px-2 pb-4 pt-1.5">
          <span className="relative flex min-w-0 flex-1 items-end gap-2 rounded-[19px] bg-white px-3 py-[9px]">
            <Smiley size={18} className="shrink-0 text-ink-2" />
            {pasted ? (
              <span className="flex max-h-[120px] flex-col justify-end overflow-hidden">
                <span className="whitespace-pre-line after:ml-px after:inline-block after:h-3.5 after:w-[1.5px] after:bg-zap after:align-[-2px]">
                  {OFFERS}
                </span>
              </span>
            ) : (
              <span className="text-ink-2">Mensagem</span>
            )}
            {tap === "field" && <Tap />}
            {pasteMenu && (
              <span className="absolute bottom-full left-8 mb-2 origin-bottom animate-chat-pop rounded-[9px] bg-[#16140C] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(0,0,0,0.25)] after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-x-[6px] after:border-t-[6px] after:border-x-transparent after:border-t-[#16140C]">
                Colar
                {tap === "paste" && <Tap />}
              </span>
            )}
          </span>
          <span
            className={clsx(
              "relative grid size-9 shrink-0 place-items-center rounded-full bg-zap text-white transition-transform duration-200",
              pasted && "scale-110",
            )}
          >
            {pasted ? <PaperPlaneRight size={17} weight="fill" /> : <Microphone size={17} weight="fill" />}
            {tap === "send" && <Tap />}
          </span>
        </div>

        <ThemeSheet open={sheet} picked={picked} tap={tap} />

        <InstagramApp app={app} />
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex h-9 shrink-0 items-center justify-between bg-white pl-6 pr-5 text-[11.5px] font-semibold">
      <span>08:06</span>
      <span className="flex items-end gap-[2px]">
        <i className="h-[5px] w-[3px] rounded-[1px] bg-current" />
        <i className="h-[7px] w-[3px] rounded-[1px] bg-current" />
        <i className="h-[9px] w-[3px] rounded-[1px] bg-current" />
        <i className="ml-1 h-[9px] w-[18px] rounded-[3px] border-[1.5px] border-current bg-[linear-gradient(90deg,currentColor_70%,transparent_70%)]" />
      </span>
    </div>
  );
}

function Bubble({
  mine = false,
  time,
  media,
  actions,
  children,
}: {
  mine?: boolean;
  time: string;
  media?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div
      className={clsx(
        "max-w-[86%] shrink-0 animate-chat-pop rounded-[10px] shadow-[0_1px_1px_rgba(0,0,0,0.12)]",
        mine ? "origin-bottom-right self-end rounded-tr-[3px] bg-zap-soft" : "origin-bottom-left self-start rounded-tl-[3px] bg-white",
      )}
    >
      {media && <div className="p-1 pb-0">{media}</div>}
      <div className="px-2.5 pb-1 pt-1.5">
        {children}
        <span className="mt-0.5 flex items-center justify-end gap-0.5 text-[10px] text-ink-2">
          {time}
          {mine && <Checks size={13} weight="bold" className="text-[#1E9BD7]" />}
        </span>
      </div>
      {actions}
    </div>
  );
}

/** Botão de resposta no pé da mensagem. */
function Action({ tapped = false, children }: { tapped?: boolean; children: React.ReactNode }) {
  return (
    <span className="relative flex items-center justify-center gap-1.5 border-t border-black/10 px-1.5 py-2 text-center text-[12.5px] font-semibold leading-tight text-zap-ink">
      {children}
      {tapped && <Tap />}
    </span>
  );
}

function Progress({ running }: { running: boolean }) {
  return (
    <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-zap-soft">
      <span className={clsx("block h-full origin-left rounded-full bg-zap", running && "animate-chat-progress")} />
    </span>
  );
}

/** A tela "Temas" do Flow, que sobe por cima da conversa. */
function ThemeSheet({ open, picked, tap }: { open: boolean; picked: boolean; tap: Scene["tap"] }) {
  return (
    <>
      <div className={clsx("absolute inset-0 z-10 bg-black/45 transition-opacity duration-300", open ? "opacity-100" : "opacity-0")} />
      <div
        className={clsx(
          "absolute inset-x-0 bottom-0 z-20 rounded-t-[18px] bg-white transition-transform duration-[380ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]",
          open ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="flex items-center border-b border-black/10 px-3 py-2.5">
          <X size={16} weight="bold" className="text-ink-2" />
          <b className="flex-1 pr-4 text-center text-[14px]">Temas</b>
        </div>
        <ul className="px-3 py-1">
          {THEMES.map(({ title, image }) => {
            const selected = picked && title === PICKED_THEME;
            return (
              <li
                key={title}
                className={clsx(
                  "relative -mx-1.5 flex items-center gap-3 rounded-[10px] px-1.5 py-1.5 transition-colors",
                  selected && "bg-zap-tint",
                )}
              >
                <Image src={image} alt="" sizes="48px" loading="eager" className="h-[60px] w-12 rounded-[6px] object-cover ring-1 ring-black/5" />
                <span className="min-w-0 flex-1">
                  <b className="block text-[13px]">{title}</b>
                  <span className="text-[11.5px] text-ink-2">Hortifrúti</span>
                </span>
                <span
                  className={clsx(
                    "grid size-[18px] shrink-0 place-items-center rounded-full border-2 text-white transition-colors",
                    selected ? "border-zap bg-zap" : "border-ink-soft/60",
                  )}
                >
                  {selected && <Check size={10} weight="bold" />}
                </span>
                {tap === "theme" && title === PICKED_THEME && <Tap />}
              </li>
            );
          })}
        </ul>
        <div className="px-3 pb-5 pt-2">
          <span
            className={clsx(
              "relative block rounded-full py-2.5 text-center text-[13px] font-semibold transition-colors",
              picked ? "bg-zap-strong text-white" : "bg-surface-2 text-ink-2",
            )}
          >
            Continuar
            {tap === "confirm" && <Tap />}
          </span>
        </div>
      </div>
    </>
  );
}

/**
 * O Instagram, aberto direto na publicação. Fica montado desde o início para a
 * encarte já estar carregado quando aparecer. Em celulares baixos, o título e a
 * legenda saem para as curtidas caberem.
 */
function InstagramApp({ app }: { app: Scene["app"] }) {
  return (
    <div
      className={clsx(
        "absolute inset-0 z-[25] origin-[50%_85%] overflow-hidden bg-white transition-[transform,opacity,border-radius] duration-300 ease-out [container-type:size]",
        app ? "scale-100 opacity-100" : "scale-[0.25] rounded-[60px] opacity-0",
      )}
    >
      <StatusBar />
      <div className="hidden h-9 items-center px-2 [@container(min-height:520px)]:flex">
        <CaretLeft size={20} weight="bold" />
        <b className="flex-1 pr-5 text-center text-[14px]">Publicação</b>
      </div>
      <div className="flex h-11 items-center gap-2 px-2.5">
        <span className="rounded-full bg-[linear-gradient(45deg,#FEDA75,#FA7E1E,#D62976,#962FBF)] p-[2px]">
          <Image src={avatar} alt="" sizes="28px" loading="eager" className="size-7 rounded-full border-[1.5px] border-white" />
        </span>
        <b className="flex-1 text-[12.5px]">{STORE_PROFILE}</b>
        <DotsThree size={20} weight="bold" />
      </div>
      <Image src={encarte} alt="" sizes="272px" loading="eager" className="h-auto w-full" />
      <div className="flex h-9 items-center gap-3 px-2.5">
        <Heart size={22} />
        <ChatCircle size={22} />
        <PaperPlaneTilt size={22} />
        <BookmarkSimple size={22} className="ml-auto" />
      </div>
      <b className="block px-2.5 text-[12.5px] leading-none">25 curtidas</b>
      <p className="mt-1.5 hidden px-2.5 text-[12px] leading-snug [@container(min-height:560px)]:block">
        <b>{STORE_PROFILE}</b> As ofertas da semana chegaram! Aproveite.
      </p>

      <div
        className={clsx(
          "absolute inset-0 grid place-items-center bg-white transition-opacity duration-300",
          app === "post" && "opacity-0",
        )}
      >
        <span className="grid size-[68px] place-items-center rounded-[18px] bg-[linear-gradient(45deg,#FEDA75,#FA7E1E_25%,#D62976_55%,#962FBF_80%,#4F5BD5)] text-white">
          <InstagramLogo size={46} />
        </span>
      </div>
    </div>
  );
}

/** O toque do dedo sobre o elemento. */
function Tap() {
  return (
    <span className="absolute left-1/2 top-1/2 size-9 -translate-x-1/2 -translate-y-1/2">
      <span className="block size-full animate-chat-tap rounded-full bg-ink/30 ring-2 ring-white/70" />
    </span>
  );
}
