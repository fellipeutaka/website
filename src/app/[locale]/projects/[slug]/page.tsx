import "~/styles/mdx.css";
import type { Metadata } from "next";
import { getExtracted, getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { MDXContent } from "~/components/mdx/mdx-content";
import { PostContent } from "~/components/mdx/post-content";
import { PostFooter } from "~/components/mdx/post-footer";
import { LinkButton } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import { siteConfig } from "~/config/site";
import { pageMetadata } from "~/i18n/metadata";
import { routing } from "~/i18n/routing";
import { projectsSource } from "~/lib/source";

import { PreviewRecursiveButton } from "../_components/preview-recursive-button";

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  return projectsSource
    .getPages(params.locale)
    .map(({ slugs }) => ({ slug: slugs[0] }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const project = projectsSource.getPage([slug], locale);

  if (!project) {
    notFound();
  }

  return pageMetadata(
    locale,
    `/projects/${slug}`,
    project.data.name,
    project.data.description,
    routing.locales.filter((language) =>
      projectsSource.getPage([slug], language)
    )
  );
}

export default async function Page({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { slug } = await params;

  const locale = await getLocale();
  const project = projectsSource.getPage([slug], locale);

  if (!project) {
    notFound();
  }

  const t = await getExtracted();
  const { body, toc, lastModified } = project.data;

  return (
    <main className="container my-20">
      <h1 className="mt-16 mb-4 text-center text-4xl font-bold text-balance md:text-5xl md:leading-16">
        {project.data.name}
      </h1>
      <div className="mb-16 flex items-center justify-center gap-4">
        {project.data.previewUrl !== undefined &&
          project.data.previewUrl !== "" &&
          (project.data.previewUrl === siteConfig.url ? (
            <PreviewRecursiveButton />
          ) : (
            <LinkButton
              className="rounded-full"
              href={project.data.previewUrl}
              rel="noopener noreferrer"
              size="sm"
              target="_blank"
              variant="outline"
            >
              <Icons.Eye className="mr-2 size-4" />
              {t("Preview")}
            </LinkButton>
          ))}
        <LinkButton
          className="rounded-full"
          href={project.data.sourceCodeUrl}
          rel="noopener noreferrer"
          size="sm"
          target="_blank"
          variant="secondary"
        >
          <Icons.GitHub className="mr-2 size-4" />
          {t("Source code")}
        </LinkButton>
      </div>
      <PostContent toc={toc}>
        <MDXContent body={body} />
      </PostContent>
      <PostFooter
        filePath={`src/content/projects/${project.path}`}
        modifiedAt={lastModified}
      />
    </main>
  );
}
