import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ArrowDown, ChevronLeft, ChevronRight, Heart } from "lucide-react";

import {
  formatPrice,
  storySequence,
  storySequenceInterval,
  storySteps,
  type StorySequenceItem,
} from "@/data/cafe";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";
import { FloatingBeans, FloatingHearts, Parallax, Reveal, Steam } from "./Decor";

/* ------------------------------------------------------------------ */
/* Headline words, revealed one by one                                */
/* ------------------------------------------------------------------ */
const HEADLINE = [
  { text: "It" },
  { text: "began" },
  { text: "with" },
  { text: "two" },
  { text: "strangers" },
  { text: "and", accent: true },
  { text: "one", accent: true },
  { text: "last", accent: true },
  { text: "table.", accent: true },
];

/* ------------------------------------------------------------------ */
/* Self-drawing line icons for the three steps                        */
/* ------------------------------------------------------------------ */
const STEP_PATHS: Record<(typeof storySteps)[number]["icon"], string[]> = {
  roast: [
    "M12 3.6c3.2 3.4 5.4 6 5.4 9a5.4 5.4 0 0 1-10.8 0c0-3 2.2-5.6 5.4-9Z",
    "M12 10.4c1.5 1.6 2.1 2.6 2.1 3.6a2.1 2.1 0 1 1-4.2 0c0-1 .6-2 2.1-3.6Z",
  ],
  pour: [
    "M4.6 10h9.8l-1.2 6.4a2.6 2.6 0 0 1-2.6 2.1H8.4a2.6 2.6 0 0 1-2.6-2.1Z",
    "M8.2 3.2v4.2",
    "M12.6 2.4v5",
    "M19 3.4v13.2a2 2 0 0 1-2 2h-1.4",
  ],
  two: [
    "M3.4 8.6h6.4v5.2a3 3 0 0 1-3 3H6.4a3 3 0 0 1-3-3Z",
    "M14.2 8.6h6.4v5.2a3 3 0 0 1-3 3h-.4a3 3 0 0 1-3-3Z",
  ],
};

function StepIcon({ icon, index }: { icon: (typeof storySteps)[number]["icon"]; index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7"
      aria-hidden
    >
      {STEP_PATHS[icon].map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          className="draw-line"
          style={{ "--draw-delay": `${index * 200 + i * 220}ms` } as CSSProperties}
        />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Small hook: is this element on screen?                             */
/* ------------------------------------------------------------------ */
function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setInView(entry.isIntersecting);
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/* ------------------------------------------------------------------ */
/* One frame: crossfades from the previous plate into the new one     */
/* ------------------------------------------------------------------ */
function SequenceImage({ photo }: { photo: StorySequenceItem }) {
  const [shown, setShown] = useState(photo);
  const [leaving, setLeaving] = useState<StorySequenceItem | null>(null);

  useEffect(() => {
    if (shown.src === photo.src) return;
    setLeaving(shown);
    setShown(photo);
  }, [photo, shown]);

  return (
    <>
      {leaving ? (
        <img
          key={`out-${leaving.src}`}
          src={leaving.src}
          alt=""
          aria-hidden
          width={leaving.width}
          height={leaving.height}
          decoding="async"
          className="seq-out absolute inset-0 size-full object-cover"
        />
      ) : null}
      <img
        key={`in-${shown.src}`}
        src={shown.src}
        alt={shown.alt}
        width={shown.width}
        height={shown.height}
        loading="lazy"
        decoding="async"
        className="seq-in absolute inset-0 size-full object-cover"
      />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Caption card: name, one romantic line, price                       */
/* ------------------------------------------------------------------ */
function CaptionCard({ item, className }: { item: StorySequenceItem; className?: string }) {
  return (
    <div
      className={cn(
        "seq-caption rounded-2xl border border-gold/40 bg-cream/95 px-4 py-3 shadow-soft",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="font-display text-[15px] leading-tight text-espresso">{item.name}</p>
        <p className="text-[9px] tracking-[0.16em] whitespace-nowrap text-gold-deep uppercase">
          from {formatPrice(item.price)}
        </p>
      </div>
      <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{item.line}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dots, gold progress line and small arrows                          */
/* ------------------------------------------------------------------ */
function SequenceControls({
  index,
  onSelect,
  className,
}: {
  index: number;
  onSelect: (next: number) => void;
  className?: string;
}) {
  const total = storySequence.length;

  return (
    <div
      className={cn("flex items-center gap-3", className)}
      role="group"
      aria-label="Plate sequence"
    >
      <button
        type="button"
        onClick={() => onSelect(index - 1)}
        aria-label="Previous plate"
        className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/45 text-espresso/70 transition-colors duration-500 hover:border-espresso/40 hover:text-espresso focus-visible:outline-offset-4"
      >
        <ChevronLeft className="size-4" aria-hidden />
      </button>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-center gap-1">
          {storySequence.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => onSelect(i)}
              aria-label={`Show ${item.name}`}
              aria-current={i === index ? "true" : undefined}
              className="group grid size-6 place-items-center rounded-full"
            >
              <span
                className={cn(
                  "block rounded-full transition-all duration-700 ease-out",
                  i === index
                    ? "size-2 bg-espresso"
                    : "size-1.5 bg-gold/55 group-hover:bg-gold-deep",
                )}
              />
            </button>
          ))}
        </div>
        <div aria-hidden className="mt-1.5 h-px w-full bg-gold/25">
          <span
            className="block h-px bg-gold-deep transition-[width] duration-[900ms] ease-out"
            style={{ width: `${((index + 1) / total) * 100}%` }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelect(index + 1)}
        aria-label="Next plate"
        className="grid size-9 shrink-0 place-items-center rounded-full border border-gold/45 text-espresso/70 transition-colors duration-500 hover:border-espresso/40 hover:text-espresso focus-visible:outline-offset-4"
      >
        <ChevronRight className="size-4" aria-hidden />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Our story                                                          */
/* ------------------------------------------------------------------ */
export function Story() {
  const reduced = useReducedMotion();
  const { ref: desktopRef, inView: desktopInView } = useInView<HTMLDivElement>(0.3);
  const { ref: phoneRef, inView: phoneInView } = useInView<HTMLDivElement>(0.3);

  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [touching, setTouching] = useState(false);
  const startX = useRef<number | null>(null);

  const total = storySequence.length;
  const itemAt = (offset: number) => storySequence[(index - offset + total * 2) % total]!;
  const active = itemAt(0);

  const select = (next: number) => setIndex(((next % total) + total) % total);

  const inView = desktopInView || phoneInView;

  // Starts once the collage is 30% visible, then keeps looping calmly.
  // Hovering, touching or scrolling away simply pauses it — no restart.
  useEffect(() => {
    if (reduced || hovering || touching || !inView) return;
    const id = window.setInterval(
      () => setIndex((current) => (current + 1) % total),
      storySequenceInterval,
    );
    return () => window.clearInterval(id);
  }, [reduced, hovering, touching, inView, total]);

  const onTouchStart = (event: ReactPointerEvent<HTMLElement>) => {
    startX.current = event.clientX;
    setTouching(true);
  };

  const onTouchEnd = (event: ReactPointerEvent<HTMLElement>) => {
    const start = startX.current;
    startX.current = null;
    setTouching(false);
    if (start === null) return;
    const distance = event.clientX - start;
    if (Math.abs(distance) > 44) select(index + (distance < 0 ? 1 : -1));
  };

  const onTouchCancel = () => {
    startX.current = null;
    setTouching(false);
  };

  return (
    <section id="story" className="relative overflow-hidden py-24 sm:py-32">
      <FloatingHearts className="-z-10 text-blush" />
      <FloatingBeans className="-z-10 text-gold/60" />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[0.95fr_1fr] lg:gap-24">
        {/* ---------------------------------------------------------- */}
        {/* Collage — desktop                                          */}
        {/* ---------------------------------------------------------- */}
        <div
          className="relative order-1 mx-auto hidden w-full max-w-[34rem] lg:order-none lg:block"
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          onFocusCapture={() => setHovering(true)}
          onBlurCapture={() => setHovering(false)}
        >
          <div
            ref={desktopRef}
            role="group"
            aria-label="The plates we are known for, one at a time"
            className="relative aspect-[5/6] w-full"
          >
            <div
              aria-hidden
              className="candle-glow pointer-events-none absolute -top-10 -right-6 size-72"
            />

            {/* Arch — the plate being introduced */}
            <Reveal className="absolute top-0 left-0 h-[78%] w-[62%]">
              <div
                className="photo-tilt relative size-full overflow-hidden rounded-t-[999px] rounded-b-[1.9rem] border border-gold/45 shadow-romantic"
                data-cursor="heart"
              >
                <SequenceImage photo={itemAt(0)} />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/5 to-transparent"
                />
                <Steam className="pointer-events-none absolute top-[9%] right-[11%] opacity-60" />
                <CaptionCard
                  key={active.name}
                  item={active}
                  className="absolute right-[29%] bottom-[5%] left-[5%] z-10"
                />
              </div>
            </Reveal>

            {/* Tall rounded rectangle — the plate before the last */}
            <Reveal delay={150} className="absolute top-0 right-0 h-[52%] w-[34%]">
              <div
                className="photo-tilt relative size-full overflow-hidden rounded-[1.6rem] border border-gold/45 shadow-soft"
                data-cursor="heart"
              >
                <Parallax strength={16} className="absolute inset-x-0 -top-[10%] h-[120%]">
                  <SequenceImage photo={itemAt(2)} />
                </Parallax>
              </div>
            </Reveal>

            {/* Small circle — the plate just seen */}
            <Reveal delay={280} className="absolute top-[56%] left-[47%] z-20 w-[31%]">
              <div
                className="photo-tilt relative aspect-square overflow-hidden rounded-full border border-gold/50 shadow-romantic"
                data-cursor="heart"
              >
                <Parallax strength={-10} className="absolute inset-x-0 -top-[12%] h-[124%]">
                  <SequenceImage photo={itemAt(1)} />
                </Parallax>
              </div>
            </Reveal>

            {/* Small landscape card tucked under the arch */}
            <Reveal delay={380} className="absolute bottom-0 left-0 z-10 w-[36%]">
              <div
                className="photo-tilt relative aspect-[4/3] overflow-hidden rounded-[1.4rem] border border-gold/45 bg-cream shadow-soft"
                data-cursor="heart"
              >
                <Parallax strength={9} className="absolute inset-x-0 -top-[8%] h-[116%]">
                  <SequenceImage photo={itemAt(3)} />
                </Parallax>
              </div>
            </Reveal>

            {/* Motto card */}
            <Reveal
              delay={460}
              className="absolute right-0 bottom-[3%] z-30 w-[50%] max-w-[15rem] rounded-2xl bg-espresso px-5 py-4 text-cream shadow-romantic"
            >
              <span
                aria-hidden
                className="absolute -top-3 -right-2 grid size-9 place-items-center rounded-full bg-blush text-espresso"
              >
                <Heart className="size-4 fill-current" />
              </span>
              <blockquote className="font-display text-lg leading-snug italic">
                “Love is brewed slowly.”
              </blockquote>
              <figcaption className="mt-2 text-[9px] tracking-[0.3em] text-latte uppercase">
                House motto
              </figcaption>
            </Reveal>
          </div>

          <SequenceControls index={index} onSelect={select} className="mt-7 px-1" />

          <div className="mt-5 flex justify-center">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-5 py-2.5 text-[10px] tracking-[0.22em] text-espresso uppercase transition-colors duration-500 hover:border-espresso/40 hover:bg-espresso hover:text-cream"
            >
              See the full menu <ArrowDown className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>

        {/* ---------------------------------------------------------- */}
        {/* Collage — one large swipeable card on phones               */}
        {/* ---------------------------------------------------------- */}
        <div
          className="lg:hidden"
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => setHovering(false)}
        >
          <div ref={phoneRef}>
            <figure
              className="relative aspect-[4/5] touch-pan-y overflow-hidden rounded-[1.9rem] border border-gold/45 shadow-soft"
              data-cursor="heart"
              onPointerDown={onTouchStart}
              onPointerUp={onTouchEnd}
              onPointerCancel={onTouchCancel}
            >
              <SequenceImage photo={active} />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/55 via-espresso/5 to-transparent"
              />
              <CaptionCard
                key={active.name}
                item={active}
                className="absolute inset-x-3 bottom-3 z-10"
              />
            </figure>
          </div>

          <SequenceControls index={index} onSelect={select} className="mt-6" />

          <p className="mt-4 text-center text-[10px] tracking-[0.3em] text-gold-deep uppercase">
            Swipe · love is brewed slowly
          </p>

          <div className="mt-5 flex justify-center">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full border border-gold/45 px-5 py-2.5 text-[10px] tracking-[0.22em] text-espresso uppercase transition-colors duration-500 hover:border-espresso/40 hover:bg-espresso hover:text-cream"
            >
              See the full menu <ArrowDown className="size-3.5" aria-hidden />
            </a>
          </div>
        </div>

        {/* ---------------------------------------------------------- */}
        {/* Copy                                                       */}
        {/* ---------------------------------------------------------- */}
        <div className="order-2 lg:order-none">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.4em] text-gold-deep uppercase">
              <span aria-hidden className="h-px w-8 bg-current opacity-60" />
              Our Story
            </p>
            <h2 className="mt-5 text-4xl leading-[1.12] text-balance text-espresso sm:text-5xl lg:text-[3.3rem]">
              {HEADLINE.map((word, i) => (
                <span
                  key={word.text}
                  className={cn("word mr-[0.26em]", word.accent && "font-normal text-rose italic")}
                  style={{ transitionDelay: `${320 + i * 85}ms` }}
                >
                  {word.text}
                </span>
              ))}
            </h2>
          </Reveal>

          <Reveal delay={160} className="mt-7 space-y-5 leading-relaxed text-muted-foreground">
            <p>
              Date Coffee was born from a simple belief: the best conversations of our lives happen
              over a cup of coffee. First dates, long friendships, quiet mornings alone — coffee is
              there for all of them.
            </p>
            <p>
              So we built a place that treats every cup like the beginning of something. We roast
              slowly, pour carefully and light the candles early, because the people at our tables
              deserve a setting as warm as the moment they came for.
            </p>
          </Reveal>

          <Reveal delay={240} as="section">
            <ol className="mt-10 grid gap-7 border-t border-border pt-8 sm:grid-cols-3">
              {storySteps.map((step, index) => (
                <li key={step.title} data-draw-group="">
                  <div className="flex items-center gap-3 text-gold-deep">
                    <StepIcon icon={step.icon} index={index} />
                    <span className="text-[10px] tracking-[0.3em] tabular-nums">0{index + 1}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl text-espresso">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
