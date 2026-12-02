import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Coffee, Heart, Star } from "lucide-react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Ambient atmosphere                                                  */
/* ------------------------------------------------------------------ */

// Fixed positions and timings: random values would differ between server and browser.
const HEARTS = [
  { left: "4%", size: 14, delay: "0s", duration: "17s", opacity: 0.35 },
  { left: "13%", size: 10, delay: "6s", duration: "21s", opacity: 0.25 },
  { left: "27%", size: 18, delay: "3s", duration: "19s", opacity: 0.3 },
  { left: "41%", size: 11, delay: "10s", duration: "23s", opacity: 0.22 },
  { left: "56%", size: 15, delay: "1.5s", duration: "18s", opacity: 0.3 },
  { left: "68%", size: 9, delay: "8s", duration: "22s", opacity: 0.25 },
  { left: "81%", size: 16, delay: "4.5s", duration: "20s", opacity: 0.32 },
  { left: "93%", size: 12, delay: "12s", duration: "24s", opacity: 0.24 },
];

const BEANS = [
  { left: "6%", size: 16, delay: "0s", duration: "24s", opacity: 0.3, rotate: "18deg" },
  { left: "19%", size: 12, delay: "5s", duration: "28s", opacity: 0.24, rotate: "-32deg" },
  { left: "38%", size: 18, delay: "9s", duration: "26s", opacity: 0.28, rotate: "64deg" },
  { left: "57%", size: 13, delay: "2s", duration: "30s", opacity: 0.22, rotate: "-12deg" },
  { left: "74%", size: 17, delay: "12s", duration: "25s", opacity: 0.26, rotate: "42deg" },
  { left: "89%", size: 11, delay: "7s", duration: "29s", opacity: 0.24, rotate: "-58deg" },
];

export function FloatingHearts({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {HEARTS.map((h) => (
        <Heart
          key={h.left}
          className="floating-heart fill-current"
          strokeWidth={0}
          style={
            {
              left: h.left,
              width: h.size,
              height: h.size,
              "--heart-delay": h.delay,
              "--heart-duration": h.duration,
              "--heart-opacity": h.opacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function FloatingBeans({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {BEANS.map((b) => (
        <Coffee
          key={b.left}
          className="floating-bean"
          strokeWidth={1.4}
          style={
            {
              left: b.left,
              width: b.size,
              height: b.size,
              rotate: b.rotate,
              "--bean-delay": b.delay,
              "--bean-duration": b.duration,
              "--bean-opacity": b.opacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function Steam({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none flex items-end gap-4", className)}>
      <span className="steam-wisp" />
      <span className="steam-wisp" style={{ animationDelay: "1.4s", height: 80 }} />
      <span className="steam-wisp" style={{ animationDelay: "2.8s" }} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scroll reveal                                                       */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section" | "article";
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      el.dataset["visible"] = "true";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Gentle image parallax                                               */
/* ------------------------------------------------------------------ */

export function Parallax({
  children,
  className,
  strength = 7,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      el.style.transform = `translate3d(0, ${(-progress * strength).toFixed(2)}%, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      el.style.transform = "";
    };
  }, [reduced, strength]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Brand bits                                                          */
/* ------------------------------------------------------------------ */

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="grid size-9 place-items-center rounded-full border border-current/30">
        <Heart className="size-4 fill-current" strokeWidth={0} aria-hidden />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-[0.14em] uppercase">
          Date Coffee
        </span>
        <span className="mt-1 text-[8px] font-medium tracking-[0.34em] uppercase opacity-65">
          Café &amp; dates
        </span>
      </span>
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  align = "center",
  tone = "light",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          "flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.4em]",
          align === "center" && "justify-center",
          tone === "dark" ? "text-latte" : "text-gold-deep",
        )}
      >
        <span aria-hidden className="h-px w-8 bg-current opacity-60" />
        {eyebrow}
        <span aria-hidden className="h-px w-8 bg-current opacity-60" />
      </p>
      <h2
        className={cn(
          "mt-5 text-4xl leading-[1.08] text-balance sm:text-5xl lg:text-[3.4rem]",
          tone === "dark" ? "text-cream" : "text-espresso",
        )}
      >
        {title}
      </h2>
      {children ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed",
            tone === "dark" ? "text-cream/70" : "text-muted-foreground",
          )}
        >
          {children}
        </p>
      ) : null}
    </div>
  );
}

export function DietMark({ veg, className }: { veg: boolean; className?: string }) {
  return (
    <span
      role="img"
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      title={veg ? "Vegetarian" : "Non-vegetarian"}
      className={cn(
        "inline-grid size-4 shrink-0 place-items-center rounded-[3px] border bg-cream/95",
        veg ? "border-veg" : "border-nonveg",
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", veg ? "bg-veg" : "bg-nonveg")} />
    </span>
  );
}

export function StarRating({
  rating,
  className,
  label = true,
}: {
  rating: number;
  className?: string;
  label?: boolean;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 text-gold", className)}
      role="img"
      aria-label={label ? `${rating} out of 5 stars` : undefined}
      aria-hidden={!label}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn("size-3.5", i < rating ? "fill-current" : "opacity-25")}
          strokeWidth={0}
          aria-hidden
        />
      ))}
    </span>
  );
}
