import type { Metadata } from "next";
import { getExtracted, getLocale } from "next-intl/server";
import { Suspense } from "react";

import { pageMetadata } from "~/i18n/metadata";
import { mapSourceData, projectsSource } from "~/lib/source";

import { ProjectList, ProjectListSkeleton } from "./_components/project-list";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getExtracted();
  return pageMetadata(
    await getLocale(),
    "/projects",
    t("Projects"),
    t("A collection of projects that I have worked on.")
  );
}

export default async function Page() {
  const t = await getExtracted();
  const projects = projectsSource
    .getPages(await getLocale())
    .map((project) => ({
      ...project,
      data: mapSourceData(project.data),
    }));

  return (
    <main className="container my-20">
      <h1 className="animate-fade-up text-2xl font-semibold md:text-3xl">
        {t("Projects")}
      </h1>
      <Suspense fallback={<ProjectListSkeleton />}>
        <ProjectList projects={projects} />
      </Suspense>
    </main>
  );
}
