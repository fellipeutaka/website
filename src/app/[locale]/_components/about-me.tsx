import * as m from "motion/react-m";
import { useExtracted, useLocale } from "next-intl";

import { LinkButton } from "~/components/ui/button";
import { getPathname } from "~/i18n/navigation";

import { CodingHours } from "./coding-hours";
import { Connect } from "./connect";
import { LocationCard } from "./location-card";
import { StacksCard } from "./stacks-card";
import { StudyingCard } from "./studying-card";

export function AboutSection() {
  const t = useExtracted();
  const locale = useLocale();
  return (
    <section className="container max-w-6xl">
      <h2 className="mb-10 text-2xl font-semibold md:text-3xl">
        {t("About me")}
      </h2>

      <m.div
        className="motion grid gap-4 md:grid-cols-2"
        initial={{
          y: 40,
          opacity: 0,
        }}
        transition={{
          duration: 0.3,
        }}
        whileInView={{
          y: 0,
          opacity: 1,
        }}
      >
        <div className="grid grid-rows-[1fr_auto] gap-4">
          <LocationCard />
          <StacksCard />
        </div>
        <div className="grid gap-4">
          <Connect />
          <div className="grid gap-4 xs:grid-cols-2">
            <CodingHours />
            <StudyingCard />
          </div>
        </div>
      </m.div>
      <LinkButton
        className="mx-auto my-8 flex w-max"
        href={getPathname({ locale, href: "/about" })}
        variant="outline"
      >
        {t("Know more about me")}
      </LinkButton>
    </section>
  );
}
