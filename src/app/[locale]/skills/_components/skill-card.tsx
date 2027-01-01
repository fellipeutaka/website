import { useExtracted } from "next-intl";

import { CopyButton } from "~/components/mdx/copy-button";
import { Badge } from "~/components/ui/badge";
import { CardStyles } from "~/components/ui/card";
import { Icons } from "~/components/ui/icons";
import { Link } from "~/components/ui/link";
import type { Skill } from "~/config/skills";

function installCommand({ repo, name, alias, requires = [] }: Skill) {
  const flags = [name, ...requires].map((skill) => `--skill ${skill}`);
  if (alias !== undefined) {
    flags.push(`--rename ${alias}`);
  }
  return `npx skills add ${repo} ${flags.join(" ")}`;
}

export function SkillCard({ skill }: { skill: Skill }) {
  const t = useExtracted("client");
  const name = skill.alias ?? skill.name;
  const command = installCommand(skill);

  return (
    <li
      className={CardStyles.Root({
        className: "flex min-w-0 flex-col gap-3 p-4 wrap-anywhere sm:p-6",
      })}
    >
      <span className="text-xs text-muted-fg">{skill.category}</span>
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-semibold tracking-tight">{name}</h2>
          {skill.original === true && (
            <Badge variant="secondary">{t("Original")}</Badge>
          )}
          {skill.upstream !== undefined && (
            <Badge variant="secondary">{t("Leon fork")}</Badge>
          )}
        </div>
        <p className="mt-1 text-sm text-muted-fg">
          {t("By {author}", { author: skill.author })}
          {skill.upstream !== undefined && (
            <>
              {" · "}
              {t("Forked from")}{" "}
              <Link
                className="underline underline-offset-4 hover:text-fg"
                href={`https://github.com/${skill.upstream.repo}/tree/${skill.upstream.path}`}
              >
                {skill.upstream.repo}
              </Link>
            </>
          )}
        </p>
      </div>
      <p className="grow text-sm leading-relaxed">{skill.description}</p>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <Link
          className="inline-flex min-w-0 items-center gap-1.5 hover:underline"
          href={`https://github.com/${skill.repo}`}
        >
          <Icons.GitHub aria-hidden className="size-4 shrink-0" />
          {skill.repo}
        </Link>
        <Link
          aria-label={t("View {name} on skills.sh", { name })}
          className="inline-flex items-center gap-1 hover:underline"
          href={`https://www.skills.sh/${skill.repo.toLowerCase()}/${skill.name}`}
        >
          skills.sh
          <Icons.ExternalLink aria-hidden className="size-3.5" />
        </Link>
      </div>
      <div className="flex items-center gap-2 rounded-lg bg-muted p-1.5 pl-3">
        <code className="grow text-xs leading-5 select-all">{command}</code>
        <CopyButton
          aria-label={t("Copy install command for {name}", { name })}
          className="shrink-0 opacity-100 focus-visible:ring-primary"
          text={command}
        />
      </div>
    </li>
  );
}
