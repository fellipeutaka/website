import { today } from "@internationalized/date";
import type { Page } from "fumadocs-core/source";
import { loader } from "fumadocs-core/source";
import type { DocCollectionEntry } from "fumadocs-mdx/runtime/server";
import { connection } from "next/server";
import { pages, posts, projects } from "~:content/server";

export const pagesSource = loader({
  baseUrl: "/pages",
  source: pages.toFumadocsSource(),
});

const postsSource = loader({
  baseUrl: "/blog",
  source: posts.toFumadocsSource(),
});

function publicationDay() {
  return today("America/Sao_Paulo").toString();
}

// Include scheduled slugs so Next can mark them as dynamic during the build.
export function generatePostParams() {
  return postsSource.generateParams();
}

export async function getPublishedPosts(limit?: number) {
  const currentDate = publicationDay();
  const all = postsSource.getPages();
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

export async function getPublishedPost(slug: string[]) {
  const post = postsSource.getPage(slug);
  if (post && post.data.date > publicationDay()) {
    // Don't cache a scheduled post's temporary 404.
    await connection();
    return;
  }
  return post;
}

export const projectsSource = loader({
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
