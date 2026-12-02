import { ArrowRight, Check, Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { combos, formatPrice, type Combo } from "@/data/cafe";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./Decor";

export function Combos({ onCustomise }: { onCustomise: (combo: Combo) => void }) {
  return (
    <section
      id="combos"
      className="relative isolate overflow-hidden bg-espresso py-24 text-cream sm:py-32"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_0%,color-mix(in_oklab,var(--rose)_38%,transparent),transparent_55%),radial-gradient(ellipse_at_90%_100%,color-mix(in_oklab,var(--gold)_18%,transparent),transparent_50%)]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Signature Date Combos"
            title={
              <>
                Two cups. One dessert.{" "}
                <em className="font-normal text-blush italic">One lovely hour.</em>
              </>
            }
          >
            Our favourite ways to share a table — priced kindly, made for lingering.
          </SectionHeading>
        </Reveal>

        <ul className="mt-14 grid gap-7 lg:grid-cols-3">
          {combos.map((combo, index) => (
            <Reveal
              as="li"
              key={combo.id}
              delay={index * 100}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-[2rem] border bg-burgundy/40 shadow-romantic backdrop-blur-sm transition-all duration-500 hover:-translate-y-2",
                index === 0 ? "border-gold/50" : "border-cream/15",
              )}
            >
              <div className="relative overflow-hidden" data-cursor="cup">
                <img
                  src={combo.image}
                  alt={combo.name}
                  width={1184}
                  height={880}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent"
                />
                {combo.badge ? (
                  <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-espresso uppercase">
                    <Heart className="size-3 fill-current" aria-hidden />
                    {combo.badge}
                  </span>
                ) : null}
                <div className="absolute inset-x-6 bottom-5">
                  <p className="text-[10px] font-medium tracking-[0.32em] text-latte uppercase">
                    {combo.subtitle}
                  </p>
                  <h3 className="mt-1.5 text-3xl leading-tight text-cream">{combo.name}</h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 pt-5">
                <p className="text-sm leading-relaxed text-cream/70">{combo.description}</p>
                <ul className="mt-5 space-y-2.5 text-sm text-cream/85">
                  {combo.includes.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 shrink-0 text-latte" aria-hidden />
                      {line}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-end justify-between gap-4 border-t border-cream/15 pt-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.28em] text-cream/50">For two</p>
                    <p className="font-display text-3xl text-blush">{formatPrice(combo.price)}</p>
                  </div>
                  <Button
                    variant="romantic"
                    size="pill"
                    className="h-11 px-5"
                    onClick={() => onCustomise(combo)}
                    data-cursor="heart"
                  >
                    Customise <ArrowRight aria-hidden />
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <p className="mt-10 text-center text-sm text-cream/55">
          Vegetarian by default · Swap any drink for a cold one · Add a candle-lit table from{" "}
          {formatPrice(200)}
        </p>
      </div>
    </section>
  );
}
