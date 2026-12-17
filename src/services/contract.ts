const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

/** O link de assinatura já foi usado, expirou ou foi trocado por outro. */
export class SigningLinkExpiredError extends Error {}

/**
 * Troca o token do link enviado no WhatsApp pela URL de assinatura do SignWell
 * (GET /whatsapp-client/contracts/signing-session). O token só vale enquanto
 * o contrato está aguardando assinatura.
 */
export async function fetchSigningUrl(token: string): Promise<string> {
  if (!API_URL) throw new Error("NEXT_PUBLIC_API_URL não configurada");

  const response = await fetch(
    `${API_URL}/whatsapp-client/contracts/signing-session?t=${encodeURIComponent(token)}`,
    { cache: "no-store", referrerPolicy: "no-referrer" },
  );

  if (response.status === 410 || response.status === 404) throw new SigningLinkExpiredError();
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const body = (await response.json()) as { data?: { embeddedSigningUrl?: string } };
  const url = body.data?.embeddedSigningUrl;
  if (!url) throw new Error("Resposta sem a URL de assinatura");

  return url;
}

/** O script de assinatura embutida do SignWell (developers.signwell.com, "Embedded iFrame"). */
export const SIGNWELL_EMBED_SCRIPT = "https://static.signwell.com/assets/embedded.js";

export interface SignWellEmbedOptions {
  url: string;
  allowDecline?: boolean;
  allowClose?: boolean;
  allowRedirect?: boolean;
  redirectionUrl?: string;
  declineRedirectionUrl?: string;
  events?: {
    completed?: (data: { id: string; url?: string }) => void;
    declined?: (data: { id: string; declineReason?: string }) => void;
    closed?: (data: { id: string }) => void;
    error?: (data?: unknown) => void;
    documentLoaded?: (data: { id: string }) => void;
  };
}

declare global {
  interface Window {
    SignWellEmbed?: new (options: SignWellEmbedOptions) => { open(): void };
  }
}
