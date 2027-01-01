import type { Metadata } from "next";

import { Link } from "~/components/ui/link";
import { siteConfig } from "~/config/site";

import { SkillList } from "./_components/skill-list";

const title = "Skills";
const description =
  "Public agent skills in my setup for software development, design and automation.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/skills" },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: "/skills",
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
  },
};

export default function Page() {
  return (
    <main className="container my-20">
      <h1 className="animate-fade-up text-2xl font-semibold md:text-3xl">
        {title}
      </h1>
      <div className="mt-2 max-w-2xl animate-fade-up space-y-2 text-pretty text-muted-fg">
        <p>These are the public agent skills in my setup.</p>
        <p>
          For libraries and frameworks, I use{" "}
          <Link
            className="font-mono text-sm underline underline-offset-4 hover:text-fg"
            href="https://github.com/fellipeutaka/leon/tree/main/skills/docs-lookup"
          >
            docs-lookup
          </Link>{" "}
          to check the docs and source code for the version my project uses.
          That works even when a library has no skill of its own.
        </p>
      </div>
      <SkillList />
    </main>
  );
}
