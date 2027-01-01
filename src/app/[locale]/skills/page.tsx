import type { Metadata } from "next";
import { getExtracted, getLocale } from "next-intl/server";

import { Link } from "~/components/ui/link";
import { getSkills } from "~/config/skills";
import { pageMetadata } from "~/i18n/metadata";

import { SkillList } from "./_components/skill-list";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getExtracted();
  return pageMetadata(
    await getLocale(),
    "/skills",
    t("Skills"),
    t(
      "Public agent skills in my setup for software development, design and automation."
    )
  );
}

export default async function Page() {
  const t = await getExtracted();
  return (
    <main className="container my-20">
      <h1 className="animate-fade-up text-2xl font-semibold md:text-3xl">
        {t("Skills")}
      </h1>
      <div className="mt-2 max-w-2xl animate-fade-up space-y-2 text-pretty text-muted-fg">
        <p>{t("These are the public agent skills in my setup.")}</p>
        <p>
          {t.rich(
            "For libraries and frameworks, I use <docs>docs-lookup</docs> to check the docs and source code for the version my project uses. That works even when a library has no skill of its own.",
            {
              docs: renderDocsLink,
            }
          )}
        </p>
      </div>
      <SkillList skills={await getSkills()} />
    </main>
  );
}

function renderDocsLink(children: React.ReactNode) {
  return (
    <Link
      className="font-mono text-sm underline underline-offset-4 hover:text-fg"
      href="https://github.com/fellipeutaka/leon/tree/main/skills/docs-lookup"
    >
      {children}
    </Link>
  );
}
