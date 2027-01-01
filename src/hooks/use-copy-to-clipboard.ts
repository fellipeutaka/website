import { useExtracted } from "next-intl";
import { useState } from "react";

import { toast } from "~/components/ui/toast";

interface CopyOptions {
  errorMessage?: React.ReactNode;
  successMessage?: React.ReactNode;
  text: string;
  timeout?: number;
}

export function useCopyToClipboard() {
  const t = useExtracted("client");
  const [isCopied, setIsCopied] = useState(false);

  const copy = async ({
    text,
    timeout,
    successMessage,
    errorMessage,
  }: CopyOptions) => {
    if (isCopied) {
      return;
    }

    if (typeof navigator.clipboard?.writeText !== "function") {
      toast.error(
        t(
          "Unable to access clipboard. Please grant permission to enable clipboard access."
        )
      );
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      toast.success(successMessage ?? t("Copied to clipboard!"));

      setTimeout(() => {
        setIsCopied(false);
      }, timeout ?? 2000);
    } catch {
      toast.error(
        errorMessage ?? t("Unable to copy to clipboard. Please try again.")
      );
    }
  };

  return [copy, isCopied] as const;
}
