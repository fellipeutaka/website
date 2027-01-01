import { useExtracted } from "next-intl";

export function useNavLinks() {
  const t = useExtracted("client");
  return [
    { href: "/projects", label: t("Projects") },
    { href: "/skills", label: t("Skills") },
    { href: "/blog", label: t("Blog") },
    { href: "/#experience", label: t("Experience") },
    { href: "/about", label: t("About") },
  ];
}
