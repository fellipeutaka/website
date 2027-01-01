import * as m from "motion/react-m";
import { getExtracted, getLocale } from "next-intl/server";

import { LinkButton } from "~/components/ui/button";
import { getPathname } from "~/i18n/navigation";
import { getPublishedPosts } from "~/lib/source";

import { PostCard } from "../blog/_components/post-card";

export async function BlogSection() {
  const t = await getExtracted();
  const locale = await getLocale();
  const posts = await getPublishedPosts(locale, 2);

  return (
    <m.section
      animate={{
        y: 40,
        opacity: 0,
      }}
      className="container max-w-6xl"
      whileInView={{
        y: 0,
        opacity: 1,
      }}
    >
      <h2 className="mb-10 text-2xl font-semibold md:text-3xl">
        {t("Latest posts")}
      </h2>

      <div className="grid w-full gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.url} post={post} />
        ))}
      </div>

      <LinkButton
        className="mx-auto my-8 flex w-max"
        href={getPathname({ locale, href: "/blog" })}
        variant="outline"
      >
        {t("See all posts")}
      </LinkButton>
    </m.section>
  );
}
