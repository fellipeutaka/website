import { siteConfig } from "~/config/site";
import { formatDate } from "~/utils/date";

import { Icons } from "../ui/icons";

const editURL = (filePath: string) =>
  `${siteConfig.links.github}/${siteConfig.repositoryName}/blob/main/${filePath}?plain=1`;

interface PostFooterProps {
  filePath: string;
  modifiedAt: Date | undefined;
}

export function PostFooter({ filePath, modifiedAt }: PostFooterProps) {
  return (
    <div className="my-8 flex w-full items-center justify-between py-4 text-sm">
      {modifiedAt && (
        <div className="text-muted-fg">
          Last updated: {formatDate(modifiedAt, { dateStyle: "long" })}
        </div>
      )}

      <a
        className="ml-auto flex items-center gap-2 text-muted-fg transition hover:text-fg"
        href={editURL(filePath)}
      >
        Edit on GitHub <Icons.ExternalLink className="size-3" />
      </a>
    </div>
  );
}
