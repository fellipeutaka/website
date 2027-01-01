import { useLocale } from "next-intl";
import Link from "next/link";

import { BlurImage } from "~/components/ui/blur-image";
import type { PostSource } from "~/lib/source";
import { formatPostDate } from "~/utils/date";

interface PostCardProps {
  post: PostSource;
}

export function PostCard({ post }: PostCardProps) {
  const locale = useLocale();
  const { date } = post.data;

  return (
    <Link className="group block rounded-xl border px-2 py-4" href={post.url}>
      <BlurImage
        alt={post.data.title}
        blurDataURL={post.data.cover.blurDataURL}
        className="transition-transform group-hover:scale-105"
        containerClassName="rounded-lg"
        height={post.data.cover.height}
        src={post.data.cover.src}
        width={post.data.cover.width}
      />
      <div className="flex items-center justify-between gap-2 px-2 pt-4 text-sm text-muted-fg">
        <time dateTime={date}>{formatPostDate(date, locale)}</time>
      </div>
      <div className="flex flex-col px-2 py-4">
        <h3 className="font-title text-2xl font-bold">{post.data.title}</h3>
        <p className="mt-2 text-muted-fg">{post.data.description}</p>
      </div>
    </Link>
  );
}
