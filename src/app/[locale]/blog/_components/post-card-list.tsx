"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useExtracted } from "next-intl";

import { Form } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { Skeleton } from "~/components/ui/skeleton";
import { TextSearch } from "~/components/ui/text-search";
import { useFilters } from "~/hooks/use-filters";
import type { PostSource } from "~/lib/source";

import { PostCard } from "./post-card";

function filterPosts(
  initialList: PostSource[],
  filter: {
    query: string;
  }
) {
  return initialList.filter((post) => {
    const query = filter.query.trim().toLowerCase();

    if (query && !post.data.title.toLowerCase().includes(query)) {
      return false;
    }

    return true;
  });
}

interface PostCardListProps {
  posts: PostSource[];
}

export function PostCardList({ posts }: PostCardListProps) {
  const t = useExtracted("client");
  const [filters, setFilters] = useFilters();

  const filteredPosts = filterPosts(posts, {
    query: filters.q,
  });

  return (
    <section className="mt-10 animate-fade-up animate-delay-75">
      <TextSearch.Root
        className="mb-4 grow"
        onValueChange={(q) => {
          void setFilters({ q });
        }}
        value={filters.q}
      >
        <Form.Field>
          <TextSearch.Icon />

          <Input placeholder={t("Search...")} />

          <TextSearch.ClearButton />
        </Form.Field>
      </TextSearch.Root>

      <AnimatePresence>
        {filteredPosts.length > 0 ? (
          <div className="grid w-full gap-4 md:grid-cols-2">
            {filteredPosts.map((post) => (
              <m.div
                animate={{ opacity: 1 }}
                className="motion"
                exit={{ opacity: 0 }}
                initial={{ opacity: 0 }}
                key={post.url}
                layout
              >
                <PostCard post={post} />
              </m.div>
            ))}
          </div>
        ) : (
          <m.p
            animate={{ opacity: 1 }}
            className="motion"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            layout
          >
            {t("No post found.")}
          </m.p>
        )}
      </AnimatePresence>
    </section>
  );
}

export function PostCardListSkeleton() {
  const t = useExtracted("client");
  return (
    <section className="mt-10 animate-fade-up animate-delay-75">
      <TextSearch.Root className="mb-4 grow" disabled>
        <Form.Field>
          <TextSearch.Icon />

          <Input placeholder={t("Search...")} />

          <TextSearch.ClearButton />
        </Form.Field>
      </TextSearch.Root>

      <div className="grid w-full gap-4 md:grid-cols-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="block rounded-xl border px-2 py-4" key={index}>
            <Skeleton className="h-96 rounded-lg" />
            <div className="flex items-center justify-between gap-2 px-2 pt-4 text-sm text-muted-fg">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-5 w-14" />
            </div>
            <div className="flex flex-col space-y-2 px-2 py-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
