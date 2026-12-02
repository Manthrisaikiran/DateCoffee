import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import { testimonials } from "@/data/cafe";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { SectionHeading, StarRating } from "./Decor";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const review = testimonials[index];

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % testimonials.length),
      5200,
    );
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  if (!review) return null;

  const go = (direction: number) =>
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length);

  return (
    <section id="reviews" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_oklab,var(--blush)_28%,transparent),transparent_60%)]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Love letters"
          title={
            <>
              The reviews are in.{" "}
              <em className="font-normal text-rose italic">The candles were lit.</em>
            </>
          }
        >
          Real notes from the people who turned a coffee into a memory.
        </SectionHeading>

        <div
          className="relative mx-auto mt-12 max-w-3xl"
          role="region"
          aria-roledescription="carousel"
          aria-label="Guest reviews"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="rounded-[2rem] border border-border/80 bg-card p-8 text-center shadow-romantic sm:p-12">
            <Quote className="mx-auto size-8 text-blush" aria-hidden />
            <div key={index} className="animate-in fade-in duration-500 slide-in-from-right-2">
              <StarRating rating={review.rating} className="mt-5 justify-center" />
              <blockquote className="mt-5 font-display text-2xl leading-snug text-espresso italic text-balance sm:text-[1.7rem]">
                “{review.text}”
              </blockquote>
              <div className="mt-7 flex items-center justify-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-secondary font-display text-lg text-espresso">
                  {review.name.charAt(0)}
                </span>
                <span className="text-left">
                  <span className="block text-sm font-medium text-espresso">{review.name}</span>
                  <span className="block text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
                    {review.meta}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous review"
              className="grid size-10 place-items-center rounded-full border border-border bg-card text-espresso transition-colors hover:border-rose hover:text-rose"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show review by ${item.name}`}
                  aria-current={i === index}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === index ? "w-7 bg-rose" : "w-1.5 bg-espresso/20 hover:bg-espresso/40",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next review"
              className="grid size-10 place-items-center rounded-full border border-border bg-card text-espresso transition-colors hover:border-rose hover:text-rose"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-muted-foreground" aria-live="off">
            4.9 average · 1,200+ date nights and counting
          </p>
        </div>
      </div>
    </section>
  );
}
