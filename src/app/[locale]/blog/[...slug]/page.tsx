import "~/styles/mdx.css";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { MDXContent } from "~/components/mdx/mdx-content";
import { PostContent } from "~/components/mdx/post-content";
import { PostFooter } from "~/components/mdx/post-footer";
import { PostHeader } from "~/components/mdx/post-header";
import { siteConfig } from "~/config/site";
import { pageMetadata } from "~/i18n/metadata";
import { getPathname } from "~/i18n/navigation";
import {
  generatePostParams,
  getPublishedPost,
  publishedLocales,
} from "~/lib/source";

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  return generatePostParams(params.locale);
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/blog/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const post = await getPublishedPost(locale, slug);

  if (!post) {
    notFound();
  }

  const path = post.slugs.map(encodeURIComponent).join("/");
  const metadata = pageMetadata(
    locale,
    `/blog/${path}`,
    post.data.title,
    post.data.description,
    publishedLocales(slug)
  );
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      title: post.data.title,
      authors: [siteConfig.name],
      images: [
        {
          url: getPathname({ locale, href: `/og/${path}` }),
          width: 1200,
          height: 630,
          alt: post.data.title,
        },
      ],
    },
  };
}

export default async function Page({
  params,
}: PageProps<"/[locale]/blog/[...slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const post = await getPublishedPost(locale, slug);

  if (!post) {
    notFound();
  }

  const { body, date, lastModified, toc } = post.data;

  return (
    <main className="container my-20">
      <PostHeader cover={post.data.cover} date={date} title={post.data.title} />
      <PostContent toc={toc}>
        <MDXContent body={body} />
      </PostContent>
      <PostFooter
        filePath={`src/content/blog/${post.path}`}
        modifiedAt={
          lastModified && lastModified >= new Date(date)
            ? lastModified
            : undefined
        }
      />
    </main>
  );
}
