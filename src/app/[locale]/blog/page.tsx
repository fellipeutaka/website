import type { Metadata } from "next";
import { getExtracted, getLocale } from "next-intl/server";
import { Suspense } from "react";

import { pageMetadata } from "~/i18n/metadata";
import { getPublishedPosts } from "~/lib/source";

import {
  PostCardList,
  PostCardListSkeleton,
} from "./_components/post-card-list";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getExtracted();
  return pageMetadata(
    await getLocale(),
    "/blog",
    t("Blog"),
    t(
      "A collection of blog posts about software development, web development, and other topics."
    )
  );
}

export default async function Page() {
  const t = await getExtracted();
  const posts = await getPublishedPosts(await getLocale());

  return (
    <main className="container my-20">
      <h1 className="animate-fade-up text-2xl font-semibold md:text-3xl">
        {t("Blog")}
      </h1>
      <Suspense fallback={<PostCardListSkeleton />}>
        <PostCardList posts={posts} />
      </Suspense>
    </main>
  );
}
