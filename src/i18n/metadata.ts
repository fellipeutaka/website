import type { Metadata } from "next";
import type { Locale } from "next-intl";

import { siteConfig } from "~/config/site";

import { getPathname } from "./navigation";
import { routing } from "./routing";

export function pageMetadata(
  locale: Locale,
  href: string,
  title: string,
  description: string | undefined,
  available: readonly Locale[] = routing.locales
) {
  const url = getPathname({ locale, href });
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        available.map((language) => [
          language,
          getPathname({ locale: language, href }),
        ])
      ),
    },
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "pt_BR",
      images: [
        {
          url: getPathname({ locale, href: "/opengraph-image" }),
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
      siteName: siteConfig.name,
      title:
        title === siteConfig.name ? title : `${title} | ${siteConfig.name}`,
      description,
      url,
    },
  } satisfies Metadata;
}
