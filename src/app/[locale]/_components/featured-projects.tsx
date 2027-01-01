import { useExtracted, useLocale } from "next-intl";

import { BentoGrid } from "~/components/ui/bento-grid";
import { LinkButton } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import { getPathname } from "~/i18n/navigation";
import { projectsSource } from "~/lib/source";
import { getTechnology } from "~/lib/technologies";

export function FeaturedProjectsSection() {
  const t = useExtracted();
  const locale = useLocale();
  const featuredProjects = projectsSource
    .getPages(locale)
    .filter((project) => project.data.isFeatured);

  return (
    <section className="container max-w-6xl animate-fade-up animate-delay-700">
      <h2 className="mb-10 text-2xl font-semibold md:text-3xl">
        {t("Featured projects")}
      </h2>

      <BentoGrid.Root>
        {featuredProjects.map((project, i) => (
          <BentoGrid.Item
            className={i === 3 || i === 6 ? "md:col-span-2" : ""}
            key={project.data.name}
          >
            <div className="flex flex-wrap items-center gap-3">
              {project.data.technologies.map((technology) => {
                const tech = getTechnology(technology);
                const Icon = Icons[tech.icon];

                return (
                  <a
                    href={tech.url}
                    key={tech.name}
                    rel="noopener noreferrer"
                    target="_blank"
                    title={tech.name}
                  >
                    <Icon className="size-6" />
                  </a>
                );
              })}
            </div>
            <BentoGrid.Body className="flex flex-col justify-end">
              <BentoGrid.Title>{project.data.name}</BentoGrid.Title>
              <BentoGrid.Description>
                {project.data.description}
              </BentoGrid.Description>
            </BentoGrid.Body>
            <div className="mt-4 flex items-center justify-between">
              {project.data.previewUrl !== undefined &&
                project.data.previewUrl !== "" && (
                  <LinkButton
                    className="rounded-full"
                    href={project.data.previewUrl}
                    rel="noopener noreferrer"
                    size="sm"
                    target="_blank"
                  >
                    <Icons.Eye className="mr-2 size-4" />
                    {t("Preview")}
                  </LinkButton>
                )}
              <LinkButton
                className="rounded-full"
                href={project.data.sourceCodeUrl}
                rel="noopener noreferrer"
                size="sm"
                target="_blank"
                variant="secondary"
              >
                <Icons.GitHub className="mr-2 size-4" />
                {t("Source code")}
              </LinkButton>
            </div>
          </BentoGrid.Item>
        ))}
      </BentoGrid.Root>

      <LinkButton
        className="mx-auto my-8 flex w-max"
        href={getPathname({ locale, href: "/projects" })}
        variant="outline"
      >
        {t("See all projects")}
      </LinkButton>
    </section>
  );
}
