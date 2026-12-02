import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Heart, Star } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cafe } from "@/data/cafe";
import { FloatingBeans, FloatingHearts } from "./Decor";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-espresso text-cream"
    >
      <div className="absolute inset-0 -z-20" data-cursor="cup">
        <img
          src="/images/hero-date-coffee.jpg"
          alt="A rose latte with heart-shaped latte art beside a candle in a warmly lit café"
          width={1024}
          height={1344}
          fetchPriority="high"
          className="size-full scale-[1.02] object-cover object-center"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-espresso via-espresso/70 to-espresso/35"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_18%,color-mix(in_oklab,var(--blush)_22%,transparent),transparent_58%)]"
      />
      <FloatingBeans className="-z-10 text-latte/70" />
      <FloatingHearts className="-z-10 text-blush" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-32 pb-20 sm:px-8 lg:pt-36">
        <div className="max-w-3xl">
          <p
            className="fade-up flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.42em] text-latte"
            style={{ "--delay": "80ms" } as CSSProperties}
          >
            <span aria-hidden className="h-px w-10 bg-current/60" />
            Romantic café · {cafe.city}
          </p>

          <h1
            className="fade-up mt-6 max-w-[19ch] text-[clamp(2.9rem,8.2vw,6.6rem)] leading-[0.94] tracking-[-0.02em] text-balance"
            style={{ "--delay": "180ms" } as CSSProperties}
          >
            Where every sip <em className="font-normal text-blush italic">becomes a story.</em>
          </h1>

          <p
            className="fade-up mt-7 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
            style={{ "--delay": "300ms" } as CSSProperties}
          >
            Slow-roasted coffee, candlelit corners and a cup made just for you. Come as you are —
            alone, together, or with everyone you love.
          </p>

          <div
            className="fade-up mt-10 flex flex-wrap items-center gap-4"
            style={{ "--delay": "420ms" } as CSSProperties}
          >
            <Button asChild variant="romantic" size="pill" className="h-14 px-8 text-[15px]">
              <a href="#reserve" data-cursor="heart">
                <Heart className="fill-current" aria-hidden /> Reserve a Table
              </a>
            </Button>
            <Button asChild variant="outlineCream" size="pill" className="h-14 px-8 text-[15px]">
              <a href="#menu" data-cursor="heart">
                View Menu <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </div>

          <div
            className="fade-up mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-cream/75"
            style={{ "--delay": "540ms" } as CSSProperties}
          >
            <span className="inline-flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-latte opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-latte" />
              </span>
              Open daily · 8 till late
            </span>
            <span className="inline-flex items-center gap-2">
              <Star className="size-4 fill-gold text-gold" aria-hidden />
              4.9 from 1,200+ date nights
            </span>
            <span className="hidden items-center gap-2 sm:inline-flex">
              <span aria-hidden className="h-px w-6 bg-cream/30" />
              {cafe.address[0]}
            </span>
          </div>
        </div>
      </div>

      <a
        href="#story"
        className="group mx-auto mb-10 inline-flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.36em] text-cream/70 transition-colors hover:text-cream"
      >
        Scroll to fall in love
        <span className="scroll-cue inline-flex size-10 items-center justify-center rounded-full border border-cream/25 transition-colors group-hover:border-cream/60">
          <ArrowRight className="size-4 rotate-90" aria-hidden />
        </span>
      </a>
    </section>
  );
}
