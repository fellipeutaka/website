import { hasLocale } from "next-intl";
import { getExtracted } from "next-intl/server";
import { notFound } from "next/navigation";

import { createOpenGraphImage } from "~/components/open-graph-image";
import { routing } from "~/i18n/routing";

export const alt = "Fellipe Utaka";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const t = await getExtracted({ locale });
  return createOpenGraphImage({
    title: t("Full-Stack Developer"),
    description: t(
      "Obsessed with developer experience, robust, scalable and user-friendly applications."
    ),
  });
}
