import type { Metadata } from "next";
import { getExtracted, getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { MDXContent } from "~/components/mdx/mdx-content";
import { pageMetadata } from "~/i18n/metadata";
import { pagesSource } from "~/lib/source";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getExtracted();
  return pageMetadata(
    await getLocale(),
    "/about",
    t("About"),
    t("A brief introduction about me and my journey as a software developer.")
  );
}

export default async function Page() {
  const page = pagesSource.getPage(["about"], await getLocale());

  if (!page) {
    notFound();
  }

  const { body } = page.data;

  return (
    <main className="container my-20 animate-fade-up">
      <MDXContent body={body} />
    </main>
  );
}
