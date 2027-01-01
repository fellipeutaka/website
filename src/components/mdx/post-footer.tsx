import { useExtracted, useFormatter } from "next-intl";

import { siteConfig } from "~/config/site";

import { Icons } from "../ui/icons";

const editURL = (filePath: string) =>
  `${siteConfig.links.github}/${siteConfig.repositoryName}/blob/main/${filePath}?plain=1`;

interface PostFooterProps {
  filePath: string;
  modifiedAt: Date | undefined;
}

export function PostFooter({ filePath, modifiedAt }: PostFooterProps) {
  const t = useExtracted();
  const format = useFormatter();
  return (
    <div className="my-8 flex w-full items-center justify-between py-4 text-sm">
      {modifiedAt && (
        <div className="text-muted-fg">
          {t("Last updated: {date}", {
            date: format.dateTime(modifiedAt, { dateStyle: "long" }),
          })}
        </div>
      )}

      <a
        className="ml-auto flex items-center gap-2 text-muted-fg transition hover:text-fg"
        href={editURL(filePath)}
      >
        {t("Edit on GitHub")} <Icons.ExternalLink className="size-3" />
      </a>
    </div>
  );
}
