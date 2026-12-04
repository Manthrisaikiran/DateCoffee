import { useState } from "react";
import { ArrowUpRight, Heart, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cafe, categories, formatPrice, menu, type MenuCategory, type MenuItem } from "@/data/cafe";
import { cn } from "@/lib/utils";
import { DietMark, Reveal, SectionHeading } from "./Decor";

export function MenuSection({
  favourites,
  onToggleFavourite,
  onAddToCart,
}: {
  favourites: string[];
  onToggleFavourite: (id: string) => void;
  onAddToCart: (item: MenuItem) => void;
}) {
  const [active, setActive] = useState<MenuCategory>("coffee");
  const [onlySaved, setOnlySaved] = useState(false);

  const inCategory = menu.filter((item) => item.category === active);
  const items = onlySaved ? inCategory.filter((item) => favourites.includes(item.id)) : inCategory;
  const activeCategory = categories.find((category) => category.id === active) ?? categories[0];

  return (
    <section id="menu" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="The Menu"
            title={
              <>
                Brewed for <em className="italic text-rose">two.</em>
              </>
            }
          >
            Coffee, cold drinks, desserts and small plates. Tap the heart to keep the ones that make
            yours skip a beat.
          </SectionHeading>
        </Reveal>

        <Reveal delay={80} className="mt-12">
          <div className="flex flex-col gap-4">
            <div
              role="group"
              aria-label="Menu categories"
              className="flex snap-x gap-2 overflow-x-auto pb-1 sm:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {categories.map((category) => {
                const selected = active === category.id && !onlySaved;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setActive(category.id);
                      setOnlySaved(false);
                    }}
                    className={cn(
                      "shrink-0 snap-start rounded-full border px-5 py-2.5 text-sm tracking-wide transition-all duration-300",
                      selected
                        ? "border-espresso bg-espresso text-cream shadow-soft"
                        : "border-border bg-card/70 text-espresso/80 hover:border-rose hover:text-rose",
                    )}
                  >
                    {category.label}
                  </button>
                );
              })}
              <button
                type="button"
                aria-pressed={onlySaved}
                onClick={() => setOnlySaved((value) => !value)}
                className={cn(
                  "ml-1 inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm tracking-wide transition-all duration-300",
                  onlySaved
                    ? "border-rose bg-rose text-cream shadow-soft"
                    : "border-border bg-card/70 text-espresso/80 hover:border-rose hover:text-rose",
                )}
              >
                <Heart className={cn("size-4", onlySaved && "fill-current")} aria-hidden />
                Saved ({favourites.length})
              </button>
            </div>
            <p className="text-center text-xs uppercase tracking-[0.3em] text-gold-deep">
              {activeCategory?.blurb}
            </p>
          </div>
        </Reveal>

        <div id="menu-panel" className="mt-12">
          {items.length === 0 ? (
            <p className="mx-auto mt-10 max-w-md text-center text-muted-foreground">
              {onlySaved
                ? "Nothing saved in this category yet. Tap the heart on any dish and it will wait for you here."
                : "New plates are on their way. Ask us what just came out of the kitchen."}
            </p>
          ) : (
            <ul key={`${active}-${onlySaved}`} className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => {
                const saved = favourites.includes(item.id);
                return (
                  <Reveal
                    as="li"
                    key={item.id}
                    delay={(index % 3) * 80}
                    className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/80 bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-romantic"
                  >
                    <div className="relative overflow-hidden" data-cursor="cup">
                      <img
                        src={item.image}
                        alt={`${item.name} — ${item.base}`}
                        width={1184}
                        height={880}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-espresso/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                      {item.badge ? (
                        <span className="absolute top-4 left-4 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-espresso uppercase shadow-soft">
                          {item.badge}
                        </span>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => onToggleFavourite(item.id)}
                        aria-pressed={saved}
                        aria-label={
                          saved
                            ? `Remove ${item.name} from favourites`
                            : `Add ${item.name} to favourites`
                        }
                        className={cn(
                          "absolute top-3.5 right-3.5 inline-flex size-10 items-center justify-center rounded-full shadow-soft transition-all duration-300 hover:scale-110",
                          saved ? "bg-rose text-cream" : "bg-cream/95 text-rose hover:bg-cream",
                        )}
                      >
                        <Heart className={cn("size-[18px]", saved && "fill-current")} aria-hidden />
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="flex items-center gap-2 text-2xl leading-tight text-espresso">
                          <DietMark veg={item.veg} />
                          {item.name}
                        </h3>
                        <p className="shrink-0 font-display text-xl text-gold-deep">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                      <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.24em] text-rose">
                        {item.base}
                      </p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      {item.category === "combos" ? (
                        <a
                          href="#combos"
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-rose transition-colors hover:text-espresso"
                        >
                          What&apos;s inside <ArrowUpRight className="size-3.5" aria-hidden />
                        </a>
                      ) : null}

                      <Button
                        type="button"
                        variant="romantic"
                        size="pill"
                        className="mt-5 w-full"
                        onClick={() => onAddToCart(item)}
                      >
                        <ShoppingBag className="size-4" aria-hidden />
                        Add to Cart
                      </Button>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          )}
        </div>

        <p className="mt-12 text-center text-xs text-muted-foreground">
          Prices in {cafe.currency} · Please tell us about allergies · Oat &amp; almond milk
          available
        </p>
      </div>
    </section>
  );
}
