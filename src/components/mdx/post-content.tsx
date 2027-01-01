import { AnchorProvider } from "fumadocs-core/toc";
import type { TableOfContents } from "fumadocs-core/toc";
import { useExtracted } from "next-intl";

import { TocTree } from "./toc-tree";

interface PostContentProps {
  children: React.ReactNode;
  toc: TableOfContents;
}

export function PostContent({ toc, children }: PostContentProps) {
  const t = useExtracted();
  return (
    <div className="mt-8 flex flex-col justify-between gap-16 lg:flex-row">
      <article className="w-full min-w-0">{children}</article>

      <aside className="lg:min-w-72">
        <div className="sticky top-24">
          {toc.length > 0 && (
            <div className="sticky top-16 -mt-10 space-y-4 pt-4">
              <p className="text-sm font-medium">{t("On This Page")}</p>

              <AnchorProvider toc={toc}>
                <TocTree tree={toc} />
              </AnchorProvider>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
