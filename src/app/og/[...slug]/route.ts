import { notFound } from "next/navigation";

import { createOpenGraphImage } from "~/components/open-graph-image";
import { generatePostParams, getPublishedPost } from "~/lib/source";

export function generateStaticParams() {
  return generatePostParams();
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/og/[...slug]">
) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  if (!post) {
    notFound();
  }

  return createOpenGraphImage({
    title: post.data.title,
    description: post.data.description,
  });
}
