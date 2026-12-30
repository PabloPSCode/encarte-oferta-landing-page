/* eslint-disable @typescript-eslint/ban-ts-comment */
import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
//@ts-ignore
import "../styles/globals.css";
import CookieNotice from "@/components/landing/CookieNotice";
import CampaignTracker from "@/components/landing/CampaignTracker";
import MetaPixel from "@/components/landing/MetaPixel";
import { SITE } from "@/content/site";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.slogan}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.valueProposition,
  applicationName: SITE.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFC814",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={montserrat.variable}>
      <body className="antialiased">
        {children}
        <MetaPixel />
        <CampaignTracker />
        <CookieNotice />
      </body>
    </html>
  );
}
