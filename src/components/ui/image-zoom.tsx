"use client";

import { useExtracted } from "next-intl";
import Zoom from "react-medium-image-zoom";

import "react-medium-image-zoom/dist/styles.css";
import "~/styles/image-zoom.css";

export const ImageZoom = (props: React.ComponentProps<typeof Zoom>) => {
  const t = useExtracted("client");
  const { children, ...rest } = props;

  return (
    <Zoom
      a11yNameButtonZoom={t("Zoom in")}
      a11yNameButtonUnzoom={t("Zoom out")}
      zoomMargin={40}
      {...rest}
    >
      {children}
    </Zoom>
  );
};
