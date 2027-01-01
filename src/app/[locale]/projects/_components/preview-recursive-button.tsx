"use client";

import { useExtracted } from "next-intl";

import { Button } from "~/components/ui/button";
import type { ButtonProps } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import { toast } from "~/components/ui/toast";
import { cx } from "~/lib/cva";

export function PreviewRecursiveButton(props: ButtonProps) {
  const t = useExtracted("client");
  return (
    <Button
      {...props}
      className={cx("rounded-full", props.className)}
      onClick={() => {
        toast.warning(
          t("You're already here! This is a bit recursive, isn't it?")
        );
      }}
      size="sm"
      variant="outline"
    >
      <Icons.Eye className="mr-2 size-4" />
      {t("Preview")}
    </Button>
  );
}
