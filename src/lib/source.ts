import { today } from "@internationalized/date";
import { defineI18n } from "fumadocs-core/i18n";
import type { Page } from "fumadocs-core/source";
import { loader } from "fumadocs-core/source";
import type { DocCollectionEntry } from "fumadocs-mdx/runtime/server";
import type { Locale } from "next-intl";
import { connection } from "next/server";
import { pages, posts, projects } from "~:content/server";

import { routing } from "~/i18n/routing";

const i18n = defineI18n({
  languages: [...routing.locales],
  defaultLanguage: routing.defaultLocale,
  hideLocale: "default-locale",
  fallbackLanguage: null,
});

export const pagesSource = loader({
  i18n,
  baseUrl: "/pages",
  source: pages.toFumadocsSource(),
});

const postsSource = loader({
  i18n,
  baseUrl: "/blog",
  source: posts.toFumadocsSource(),
});

function publicationDay() {
  return today("America/Sao_Paulo").toString();
}

// Include scheduled slugs so Next can mark them as dynamic during the build.
export function generatePostParams(locale: string) {
  return postsSource.getPages(locale).map(({ slugs }) => ({ slug: slugs }));
}

export async function getPublishedPosts(locale: Locale, limit?: number) {
  const currentDate = publicationDay();
  const all = postsSource.getPages(locale);
  const visible = all.filter((post) => post.data.date <= currentDate);

  // A static listing would stay frozen until the next deployment.
  if (visible.length < all.length) {
    await connection();
  }

  return visible
    .toSorted((a, b) => b.data.date.localeCompare(a.data.date))
    .slice(0, limit)
    .map((post) => ({ ...post, data: mapSourceData(post.data) }));
}

export async function getPublishedPost(locale: string, slug: string[]) {
  const post = postsSource.getPage(slug, locale);
  if (post && post.data.date > publicationDay()) {
    // Don't cache a scheduled post's temporary 404.
    await connection();
    return;
  }
  return post;
}

export function publishedLocales(slug: string[]) {
  return routing.locales.filter((locale) => {
    const post = postsSource.getPage(slug, locale);
    return post !== undefined && post.data.date <= publicationDay();
  });
}

export const projectsSource = loader({
  i18n,
  baseUrl: "/projects",
  source: projects.toFumadocsSource(),
});

interface SourceDataMap {
  pages: (typeof pages)["docs"][number];
  posts: (typeof posts)["docs"][number];
  projects: (typeof projects)["docs"][number];
}

type NonSerializableDataKeys =
  | "_exports"
  | "body"
  | "getMDAST"
  | "getText"
  | "structuredData"
  | "info"
  | "toc";

type SerializableDocData<T> = Omit<T, NonSerializableDataKeys>;

type Source<TName extends keyof SourceDataMap> = Omit<
  Page<undefined, SourceDataMap[TName]>,
  "data"
> & {
  data: SerializableDocData<SourceDataMap[TName]>;
};

export type PostSource = Source<"posts">;
export type PageSource = Source<"pages">;
export type ProjectSource = Source<"projects">;

export function mapSourceData<TName extends keyof SourceDataMap>(
  doc: DocCollectionEntry<TName, SourceDataMap[TName]>
): SerializableDocData<SourceDataMap[TName]> {
  const {
    _exports,
    body,
    getMDAST,
    getText,
    structuredData,
    info,
    toc,
    ...serializableData
  } = doc;

  return serializableData;
}
