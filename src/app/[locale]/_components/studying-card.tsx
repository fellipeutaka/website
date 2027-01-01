import { useExtracted } from "next-intl";

import { Icons } from "~/components/ui/icons";
import { LinkPrimitive } from "~/components/ui/link";
import {
  TooltipArrow,
  TooltipContent,
  TooltipRoot,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import { getTechnology } from "~/lib/technologies";

export function StudyingCard() {
  const t = useExtracted();
  const technology = getTechnology("Rust");
  const TechIcon = Icons[technology.icon];

  return (
    <div className="flex flex-col gap-6 rounded-xl border p-4 lg:p-6">
      <div className="flex items-center gap-2">
        <Icons.GraduationCap className="size-4" />
        <h2 className="text-sm font-light">{t("Currently studying")}</h2>
      </div>
      <div className="flex items-center justify-center">
        <TooltipRoot>
          <TooltipTrigger
            closeDelay={200}
            delay={150}
            render={
              <LinkPrimitive
                className="outline-hidden"
                href={technology.url}
                rel="noopener noreferrer"
                target="_blank"
              />
            }
          >
            <TechIcon className="size-20" />
            <span className="sr-only">{technology.name}</span>
          </TooltipTrigger>

          <TooltipContent>
            <TooltipArrow />
            {technology.name}
          </TooltipContent>
        </TooltipRoot>
      </div>
    </div>
  );
}
