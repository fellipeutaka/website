import { Suspense } from "react";

import { siteConfig } from "~/config/site";
import { Link } from "~/i18n/navigation";

import { LocaleSwitcher } from "./locale-switcher";
import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";
import { ModeSwitcher } from "./mode-switcher";
import { LinkButton } from "./ui/button";
import { Icons } from "./ui/icons";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full animate-fade-down border-b border-border/40 bg-bg backdrop-blur-sm animate-delay-1000 dark:bg-bg/95 supports-backdrop-filter:dark:bg-bg/60">
      <div className="container flex h-16 max-w-(--breakpoint-2xl) items-center">
        <Link href="/">
          <Icons.Logo className="size-6" />
          <span className="sr-only">Fellipe Utaka</span>
        </Link>

        <MainNav />
        <div className="ml-auto flex items-center gap-1">
          <Suspense fallback={<span className="size-9" />}>
            <LocaleSwitcher />
          </Suspense>
          <MobileNav />
          <nav className="hidden items-center gap-1 md:flex">
            <LinkButton
              href={siteConfig.links.github}
              rel="noreferrer"
              size="icon"
              target="_blank"
              variant="ghost"
            >
              <Icons.GitHub className="size-4" />
              <span className="sr-only">GitHub</span>
            </LinkButton>

            <LinkButton
              href={siteConfig.links.twitter}
              rel="noreferrer"
              size="icon"
              target="_blank"
              variant="ghost"
            >
              <Icons.Twitter className="size-4" />
              <span className="sr-only">Twitter</span>
            </LinkButton>

            <ModeSwitcher />
          </nav>
        </div>
      </div>
    </header>
  );
}
