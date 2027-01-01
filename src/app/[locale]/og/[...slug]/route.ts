import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";

import { createOpenGraphImage } from "~/components/open-graph-image";
import { routing } from "~/i18n/routing";
import { generatePostParams, getPublishedPost } from "~/lib/source";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    generatePostParams(locale).map(({ slug }) => ({ locale, slug }))
  );
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/og/[...slug]">
) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const post = await getPublishedPost(locale, slug);

  if (!post) {
    notFound();
  }

  return createOpenGraphImage({
    title: post.data.title,
    description: post.data.description,
  });
}
