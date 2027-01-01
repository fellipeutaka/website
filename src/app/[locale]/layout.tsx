import "~/styles/globals.css";
import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getExtracted, getLocale, getMessages } from "next-intl/server";
import { notFound } from "next/navigation";

import { Providers } from "~/components/providers";
import { SiteFooter } from "~/components/site-footer";
import { SiteHeader } from "~/components/site-header";
import { fonts } from "~/config/fonts";
import { siteConfig } from "~/config/site";
import { pageMetadata } from "~/i18n/metadata";
import { routing } from "~/i18n/routing";
import { cx } from "~/lib/cva";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getExtracted();
  return {
    ...pageMetadata(
      locale,
      "/",
      siteConfig.name,
      t("Fellipe Utaka's personal website")
    ),
    metadataBase: new URL(siteConfig.url),
    title: {
      template: `%s | ${siteConfig.name}`,
      default: siteConfig.name,
    },
    keywords: siteConfig.keywords,
    authors: { name: siteConfig.name, url: siteConfig.url },
    twitter: { card: "summary_large_image", creator: "@fellipeutaka" },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const { client } = await getMessages();
  return (
    <html
      className={cx(
        "motion-safe:scroll-smooth",
        fonts.sans.variable,
        fonts.mono.variable
      )}
      data-scroll-behavior="smooth"
      lang={locale}
      suppressHydrationWarning
    >
      <body>
        <noscript>
          <style>
            {".motion { opacity: 1 !important; transform: none !important }"}
          </style>
        </noscript>

        <NextIntlClientProvider messages={{ client }}>
          <Providers>
            <SiteHeader />
            {children}
            <SiteFooter />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
