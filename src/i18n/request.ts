import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";

import en from "../../messages/en.json";
import ptBR from "../../messages/pt-BR.json";
import { routing } from "./routing";

const catalogs = { en, "pt-BR": ptBR };

// oxlint-disable-next-line import/no-default-export -- next-intl loads the request config by default export.
export default getRequestConfig(async ({ locale: override }) => {
  const locale = override ?? (await rootParams.locale());
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return {
    locale,
    timeZone: "America/Sao_Paulo",
    messages: catalogs[locale],
  };
});
