import type { ReactNode } from "react";

import { HeroCtas } from "./hero-ctas";
import { FadeIn, ScaleUnblur } from "@/components/ui/motion-primitives";
import { PortraitMorph } from "./portrait-morph";

const PORTRAIT_SRC = "/Portfolio2/josh.webp";
const PORTRAIT_HOVER_SRC = "/Portfolio2/josh_wave.webp";

export function Hero(): ReactNode {
  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 pt-44 pb-24 sm:px-10 sm:pt-56 sm:pb-32">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-8">
          <FadeIn className="flex flex-col gap-4">
            <p className="text-foreground text-[20px] leading-tight font-medium tracking-tight">
              Hey
              <span aria-hidden="true" className="mx-0.5">
                &#128075;
              </span>
              , I&rsquo;m Izham Haiqal
            </p>

            <h1 className="text-foreground text-[clamp(1.65rem,8.8vw,2.5rem)] md:text-[clamp(1.9rem,4.4vw,2.5rem)] leading-[1.05] font-medium tracking-tight lg:text-[clamp(2.5rem,4.45vw,3.4rem)]">
              <span className="block whitespace-nowrap">Information systems</span>
              <span className="block whitespace-nowrap">student at UiTM</span>
            </h1>

            <p className="text-foreground/65 max-w-[34ch] text-[22px] leading-[1.4] tracking-tight">
              I build websites for everyday tasks, from finding a science class to ordering food at a restaurant.
            </p>

            <HeroCtas />
          </FadeIn>

          <ScaleUnblur className="flex justify-stretch md:justify-end">
            <div className="border-foreground/8 bg-background relative aspect-square w-full overflow-hidden rounded-4xl border p-1.5 shadow-sm md:max-w-105">
              <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
                <PortraitMorph
                  srcA={PORTRAIT_SRC}
                  srcB={PORTRAIT_HOVER_SRC}
                  alt="Illustrated portrait waving on hover"
                />
              </div>
            </div>
          </ScaleUnblur>
        </div>
      </div>
    </section>
  );
}
