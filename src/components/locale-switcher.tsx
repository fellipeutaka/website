"use client";

import { useExtracted, useLocale } from "next-intl";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { useHash } from "~/hooks/use-hash";
import { getPathname, usePathname } from "~/i18n/navigation";

import { ButtonStyles } from "./ui/button";

export function LocaleSwitcher() {
  const t = useExtracted("client");
  const locale = useLocale() === "en" ? "pt-BR" : "en";
  const pathname = getPathname({ href: usePathname(), locale });
  const query = useSearchParams().toString();
  const hash = useHash();
  const label =
    locale === "en"
      ? t("Switch to English")
      : t("Switch to Brazilian Portuguese");

  return (
    <Link
      aria-label={label}
      className={ButtonStyles({
        variant: "ghost",
        size: "icon",
        className: "text-xs",
      })}
      href={pathname + (query ? `?${query}` : "") + (hash ?? "")}
      hrefLang={locale}
      title={label}
    >
      {locale === "en" ? "EN" : "PT"}
    </Link>
  );
}
