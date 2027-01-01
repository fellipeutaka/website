"use client";

import { useSpring } from "@react-spring/web";
import createGlobe from "cobe";
import { useExtracted } from "next-intl";
import { useEffect, useRef } from "react";

import { Icons } from "~/components/ui/icons";

const fadeMask =
  "radial-gradient(circle at 50% 50%, rgb(0, 0, 0) 60%, rgb(0, 0, 0, 0) 70%)";

export function LocationCard() {
  const t = useExtracted("client");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);

  const [{ r }, api] = useSpring(() => ({
    r: 0,
    config: {
      mass: 1,
      tension: 280,

      friction: 40,
      precision: 0.001,
    },
  }));

  useEffect(() => {
    let width = 0;

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth;
      }
    };
    onResize();
    window.addEventListener("resize", onResize);

    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 5.8 + r.get(),
      theta: -0.55,
      dark: 1,
      diffuse: 2,

      mapSamples: 36_000,
      mapBrightness: 2,
      baseColor: [0.8, 0.8, 0.8],
      markerColor: [235 / 255, 35 / 255, 35 / 255],
      glowColor: [0.5, 0.5, 0.5],
      // São Paulo coordinates.
      markers: [{ location: [-23.5505, -46.6333], size: 0.1 }],
      scale: 1,
    });
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");

    let frame: number;
    const render = () => {
      globe.update({
        phi: 5.8 + r.get(),
        width: width * 2,
        height: width * 2,
      });
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      globe.destroy();
      // Cobe deletes buffers without disabling their vertex attributes.
      // Reset them before React Strict Mode reuses the canvas.
      if (gl) {
        const attributeCount = Number(gl.getParameter(gl.MAX_VERTEX_ATTRIBS));
        for (let index = 0; index < attributeCount; index += 1) {
          gl.disableVertexAttribArray(index);
        }
      }
    };
  }, [r]);

  return (
    <div className="relative flex min-h-60 flex-col gap-6 overflow-hidden rounded-xl border p-4 lg:p-6">
      <div className="flex items-center gap-2">
        <Icons.MapPin className="size-4" />
        <h2 className="text-sm font-light">{t("São Paulo, Brazil")}</h2>
      </div>
      <div className="absolute inset-0 top-0 mx-auto aspect-square h-[388px] [@media(max-width:420px)]:bottom-[-140px] [@media(max-width:420px)]:h-[320px] [@media(min-width:768px)_and_(max-width:858px)]:h-[350px]">
        <div className="flex size-full place-content-center place-items-center overflow-visible">
          <div
            className="aspect-square w-full max-w-[800px]"
            style={{
              WebkitMaskImage: fadeMask,
              maskImage: fadeMask,
            }}
          >
            <canvas
              className="size-full cursor-auto select-none"
              onMouseMove={(e) => {
                if (pointerInteracting.current !== null) {
                  const delta = e.clientX - pointerInteracting.current;
                  pointerInteractionMovement.current = delta;
                  void api.start({
                    r: delta / 200,
                  });
                }
              }}
              onPointerDown={(e) => {
                if (canvasRef.current) {
                  canvasRef.current.style.cursor = "grabbing";
                }
                pointerInteracting.current =
                  e.clientX - pointerInteractionMovement.current;
              }}
              onPointerOut={() => {
                pointerInteracting.current = null;
                if (canvasRef.current) {
                  canvasRef.current.style.cursor = "grab";
                }
              }}
              onPointerUp={() => {
                pointerInteracting.current = null;
                if (canvasRef.current) {
                  canvasRef.current.style.cursor = "grab";
                }
              }}
              onTouchMove={(e) => {
                if (
                  pointerInteracting.current !== null &&
                  e.touches[0] !== undefined
                ) {
                  const delta =
                    e.touches[0].clientX - pointerInteracting.current;
                  pointerInteractionMovement.current = delta;
                  void api.start({
                    r: delta / 100,
                  });
                }
              }}
              ref={canvasRef}
              style={{
                contain: "layout paint size",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
