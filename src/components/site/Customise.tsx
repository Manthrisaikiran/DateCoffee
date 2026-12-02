import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, Coffee, Heart, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  addOns,
  dateSetups,
  drinks,
  formatPrice,
  loveNoteMax,
  milks,
  sizes,
  sweetnessLevels,
} from "@/data/cafe";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading, Steam } from "./Decor";

const optionClass = (selected: boolean) =>
  cn(
    "rounded-2xl border px-4 py-3 text-left text-sm transition-all duration-300",
    selected
      ? "border-espresso bg-espresso text-cream shadow-soft"
      : "border-border bg-card text-espresso/85 hover:border-rose hover:text-rose",
  );

export function Customise({
  preset,
  onReserve,
}: {
  preset: { drinkId: string; nonce: number } | null;
  onReserve: (summary: string) => void;
}) {
  const [drinkId, setDrinkId] = useState(drinks[0].id);
  const [sizeId, setSizeId] = useState<(typeof sizes)[number]["id"]>("regular");
  const [milkId, setMilkId] = useState<(typeof milks)[number]["id"]>("whole");
  const [sweetnessId, setSweetnessId] = useState<(typeof sweetnessLevels)[number]["id"]>("classic");
  const [setupId, setSetupId] = useState<(typeof dateSetups)[number]["id"]>("none");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [name, setName] = useState("");

  // A combo tapped in the combos section preselects its drink.
  useEffect(() => {
    if (preset) setDrinkId(preset.drinkId);
  }, [preset]);

  const drink = drinks.find((item) => item.id === drinkId) ?? drinks[0];
  const size = sizes.find((item) => item.id === sizeId) ?? sizes[0];
  const milk = milks.find((item) => item.id === milkId) ?? milks[0];
  const sweetness = sweetnessLevels.find((item) => item.id === sweetnessId) ?? sweetnessLevels[0];
  const setup = dateSetups.find((item) => item.id === setupId) ?? dateSetups[0];
  const chosenAddOns = addOns.filter((item) => selectedAddOns.includes(item.id));

  const addOnTotal = chosenAddOns.reduce((sum, item) => sum + item.price, 0);
  const total = drink.price + size.price + milk.price + sweetness.price + addOnTotal + setup.price;

  const summary = useMemo(() => {
    const extras = chosenAddOns.map((item) => item.label).join(", ");
    return [
      `Customised date for ${name.trim() || "us"}:`,
      `${drink.name} (${size.label}, ${milk.label}, ${sweetness.label}${extras ? `, ${extras}` : ""}).`,
      setup.id === "none" ? "" : `Setup: ${setup.label}.`,
      note.trim() ? `Cup note: “${note.trim()}”.` : "",
    ]
      .filter(Boolean)
      .join(" ");
  }, [
    chosenAddOns,
    drink.name,
    milk.label,
    name,
    note,
    setup.id,
    setup.label,
    size.label,
    sweetness.label,
  ]);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    );
  };

  return (
    <section id="customise" className="relative bg-secondary/45 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Make it yours"
            title={
              <>
                Personalise the cup,{" "}
                <em className="font-normal text-rose italic">the table, the evening.</em>
              </>
            }
          >
            Choose the drink, the milk, the sweetness and the setting. The total updates as you go —
            and we&apos;ll print your note on the cup.
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="rounded-[2rem] border border-border/80 bg-card p-6 shadow-soft sm:p-9">
            <form className="space-y-9" onSubmit={(event) => event.preventDefault()}>
              <fieldset>
                <legend className="text-[11px] font-medium tracking-[0.3em] text-gold-deep uppercase">
                  01 · Your drink
                </legend>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {drinks.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={drinkId === item.id}
                      onClick={() => setDrinkId(item.id)}
                      className={cn(
                        optionClass(drinkId === item.id),
                        "flex items-center justify-between gap-3",
                      )}
                    >
                      <span>
                        <span className="block font-display text-lg leading-tight">
                          {item.name}
                        </span>
                        <span className="mt-0.5 block text-[11px] tracking-wide opacity-70">
                          {item.base}
                        </span>
                      </span>
                      <span className="shrink-0 text-sm tabular-nums">
                        {formatPrice(item.price)}
                      </span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-8 sm:grid-cols-2">
                <fieldset>
                  <legend className="text-[11px] font-medium tracking-[0.3em] text-gold-deep uppercase">
                    02 · Size
                  </legend>
                  <div className="mt-4 grid gap-2.5">
                    {sizes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={sizeId === item.id}
                        onClick={() => setSizeId(item.id)}
                        className={cn(
                          optionClass(sizeId === item.id),
                          "flex items-center justify-between",
                        )}
                      >
                        <span>
                          {item.label} <span className="text-xs opacity-70">· {item.detail}</span>
                        </span>
                        <span className="tabular-nums">
                          {item.price ? `+${formatPrice(item.price)}` : "Included"}
                        </span>
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="text-[11px] font-medium tracking-[0.3em] text-gold-deep uppercase">
                    03 · Milk
                  </legend>
                  <div className="mt-4 grid gap-2.5">
                    {milks.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={milkId === item.id}
                        onClick={() => setMilkId(item.id)}
                        className={cn(
                          optionClass(milkId === item.id),
                          "flex items-center justify-between",
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="tabular-nums">
                          {item.price ? `+${formatPrice(item.price)}` : "Included"}
                        </span>
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              <fieldset>
                <legend className="text-[11px] font-medium tracking-[0.3em] text-gold-deep uppercase">
                  04 · Sweetness
                </legend>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {sweetnessLevels.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={sweetnessId === item.id}
                      onClick={() => setSweetnessId(item.id)}
                      className={cn(
                        optionClass(sweetnessId === item.id),
                        "flex-1 whitespace-nowrap text-center",
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-[11px] font-medium tracking-[0.3em] text-gold-deep uppercase">
                  05 · Add-ons
                </legend>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {addOns.map((item) => {
                    const selected = selectedAddOns.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleAddOn(item.id)}
                        className={cn(
                          optionClass(selected),
                          "flex items-center justify-between gap-3",
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              "grid size-4 place-items-center rounded-[4px] border",
                              selected
                                ? "border-cream bg-cream text-espresso"
                                : "border-current/40",
                            )}
                          >
                            {selected ? <Check className="size-3" aria-hidden /> : null}
                          </span>
                          {item.label}
                        </span>
                        <span className="shrink-0 tabular-nums">+{formatPrice(item.price)}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-[11px] font-medium tracking-[0.3em] text-gold-deep uppercase">
                  06 · Date setup
                </legend>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {dateSetups.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={setupId === item.id}
                      onClick={() => setSetupId(item.id)}
                      className={cn(optionClass(setupId === item.id), "flex flex-col items-start")}
                    >
                      <span className="flex w-full items-center justify-between gap-3">
                        <span className="font-medium">{item.label}</span>
                        <span className="shrink-0 text-xs tabular-nums">
                          {item.price ? `+${formatPrice(item.price)}` : "Free"}
                        </span>
                      </span>
                      <span className="mt-1 text-xs leading-snug opacity-70">{item.detail}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <div className="flex items-baseline justify-between">
                    <Label htmlFor="cup-name">Name on the cup</Label>
                    <span className="text-[10px] text-muted-foreground tabular-nums">
                      {name.length}/16
                    </span>
                  </div>
                  <Input
                    id="cup-name"
                    value={name}
                    maxLength={16}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="e.g. Aanya"
                    className="mt-2 h-12 rounded-xl bg-background text-base"
                  />
                </div>
                <div>
                  <div className="flex items-baseline justify-between">
                    <Label htmlFor="love-note">Add a love note</Label>
                    <span className="text-[10px] text-muted-foreground tabular-nums">
                      {note.length}/{loveNoteMax}
                    </span>
                  </div>
                  <Textarea
                    id="love-note"
                    value={note}
                    maxLength={loveNoteMax}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Printed on the cup or card…"
                    rows={2}
                    className="mt-2 min-h-12 rounded-xl bg-background text-base"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  <Sparkles className="mr-1.5 inline size-3.5 text-gold-deep" aria-hidden />
                  Hand-lettered by our barista · no extra charge for the note
                </p>
                <Button
                  type="button"
                  variant="burgundy"
                  size="pill"
                  className="h-12 shrink-0 px-6"
                  onClick={() => onReserve(summary)}
                  data-cursor="heart"
                >
                  Reserve this date <ArrowRight aria-hidden />
                </Button>
              </div>
            </form>
          </Reveal>

          {/* Live preview */}
          <Reveal delay={120} className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[2rem] border border-border/80 bg-gradient-to-b from-card to-secondary/60 shadow-romantic">
              <div className="relative px-6 pt-10 pb-7 text-center">
                <div className="relative mx-auto w-40 sm:w-48">
                  <Steam className="absolute -top-14 left-1/2 -translate-x-1/2 [&>span]:bg-espresso/20" />
                  <div className="mx-auto h-2 w-[64%] rounded-t-lg bg-espresso/85" />
                  <div className="-mx-[2%] h-4 rounded-md bg-espresso" />
                  <div className="relative h-52 bg-gradient-to-b from-blush to-rose [clip-path:polygon(0_0,100%_0,86%_100%,14%_100%)] sm:h-60">
                    <div className="absolute inset-x-0 top-[24%] flex h-[46%] flex-col items-center justify-center bg-cream/90 px-8 text-center text-espresso">
                      <span className="text-[8px] font-medium tracking-[0.34em] uppercase opacity-70">
                        Date Coffee
                      </span>
                      <span
                        className={cn(
                          "mt-1 font-display leading-tight italic [overflow-wrap:anywhere]",
                          (name.trim() || "Your name").length > 9 ? "text-lg" : "text-2xl",
                        )}
                      >
                        {name.trim() || "Your name"}
                      </span>
                      <Heart className="mt-1.5 size-3 fill-rose text-rose" aria-hidden />
                    </div>
                  </div>
                </div>

                <figure className="mx-auto mt-8 max-w-[17rem] -rotate-1 rounded-lg border border-border bg-card px-5 py-4 text-center shadow-soft">
                  <blockquote className="font-display text-base leading-snug text-espresso italic [overflow-wrap:anywhere]">
                    “{note.trim() || "Your note will be printed here."}”
                  </blockquote>
                  <figcaption className="mt-2 text-[9px] tracking-[0.3em] text-rose uppercase">
                    A note for {name.trim() || "someone lovely"}
                  </figcaption>
                </figure>
              </div>

              <div className="space-y-3 border-t border-border/70 bg-card/80 p-6">
                <div className="flex items-start justify-between gap-4 text-sm">
                  <span className="flex items-center gap-2 text-espresso">
                    <Coffee className="size-4 text-rose" aria-hidden />
                    {drink.name}
                  </span>
                  <span className="tabular-nums text-muted-foreground">
                    {formatPrice(drink.price)}
                  </span>
                </div>
                <dl className="space-y-2 text-[13px] text-muted-foreground">
                  <div className="flex justify-between gap-4">
                    <dt>
                      {size.label} · {milk.label} · {sweetness.label}
                    </dt>
                    <dd className="tabular-nums">
                      {formatPrice(size.price + milk.price + sweetness.price)}
                    </dd>
                  </div>
                  {chosenAddOns.map((item) => (
                    <div key={item.id} className="flex justify-between gap-4">
                      <dt>+ {item.label}</dt>
                      <dd className="tabular-nums">{formatPrice(item.price)}</dd>
                    </div>
                  ))}
                  <div className="flex justify-between gap-4">
                    <dt>{setup.label}</dt>
                    <dd className="tabular-nums">{setup.price ? formatPrice(setup.price) : "—"}</dd>
                  </div>
                </dl>
                <div className="flex items-end justify-between border-t border-border pt-4">
                  <span className="text-[10px] font-medium tracking-[0.3em] text-gold-deep uppercase">
                    Total
                  </span>
                  <span className="font-display text-3xl text-espresso">{formatPrice(total)}</span>
                </div>
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  For two drinks and a dessert, see our{" "}
                  <a href="#combos" className="text-rose underline underline-offset-2">
                    date combos
                  </a>
                  . Prices include taxes.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
