import { useExtracted } from "next-intl";

import { Link } from "~/i18n/navigation";

export default function NotFound() {
  const t = useExtracted();
  return (
    <main className="container my-20 space-y-4">
      <h1 className="text-2xl font-semibold md:text-3xl">
        {t("Page not found")}
      </h1>
      <Link className="underline underline-offset-4" href="/">
        {t("Back to home")}
      </Link>
    </main>
  );
}
