import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Instagram,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ambienceStrip, cafe, gallery, galleryFilters, type GalleryTag } from "@/data/cafe";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./Decor";

/* ------------------------------------------------------------------ */
/* Optional ambience — silent until the guest asks for it             */
/* ------------------------------------------------------------------ */
type AudioSession = { stop: () => void };

function createAmbience(): AudioSession | null {
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  const ctx = new Ctor();
  void ctx.resume();

  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  // Soft room hush so the chords never feel dry.
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < channel.length; i += 1) channel[i] = (Math.random() * 2 - 1) * 0.4;

  const hiss = ctx.createBufferSource();
  hiss.buffer = buffer;
  hiss.loop = true;
  const bandpass = ctx.createBiquadFilter();
  bandpass.type = "bandpass";
  bandpass.frequency.value = 820;
  bandpass.Q.value = 0.6;
  const hissGain = ctx.createGain();
  hissGain.gain.value = 0.035;
  hiss.connect(bandpass).connect(hissGain).connect(master);
  hiss.start();

  // A slow, jazzy ii–V–I turn on a warm electric-piano-ish tone.
  const chords: readonly number[][] = [
    [220, 261.63, 329.63, 392],
    [196, 246.94, 293.66, 349.23],
    [174.61, 220, 261.63, 329.63],
    [164.81, 207.65, 246.94, 311.13],
  ];
  let step = 0;

  const playChord = () => {
    const notes = chords[step % chords.length] ?? [];
    step += 1;
    const start = ctx.currentTime + 0.05;
    notes.forEach((frequency, i) => {
      const at = start + i * 0.14;
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.value = frequency;
      const tone = ctx.createGain();
      tone.gain.setValueAtTime(0.0001, at);
      tone.gain.linearRampToValueAtTime(0.055, at + 0.9);
      tone.gain.exponentialRampToValueAtTime(0.0001, at + 4.6);
      osc.connect(tone).connect(master);
      osc.start(at);
      osc.stop(at + 4.7);
    });
  };

  playChord();
  const timer = window.setInterval(playChord, 4300);
  master.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 2.4);

  return {
    stop: () => {
      window.clearInterval(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
      window.setTimeout(() => {
        try {
          hiss.stop();
        } catch {
          /* already stopped */
        }
        void ctx.close();
      }, 900);
    },
  };
}

function AmbienceToggle() {
  const [on, setOn] = useState(false);
  const session = useRef<AudioSession | null>(null);

  useEffect(
    () => () => {
      session.current?.stop();
    },
    [],
  );

  const toggle = () => {
    if (session.current) {
      session.current.stop();
      session.current = null;
      setOn(false);
      return;
    }
    session.current = createAmbience();
    setOn(Boolean(session.current));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={on}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] tracking-[0.18em] uppercase transition-all duration-500",
        on
          ? "border-espresso bg-espresso text-cream shadow-soft"
          : "border-border text-muted-foreground hover:border-espresso/35 hover:text-espresso",
      )}
    >
      {on ? (
        <Volume2 className="size-3.5" aria-hidden />
      ) : (
        <VolumeX className="size-3.5" aria-hidden />
      )}
      {on ? "Ambience on" : "Ambience off"}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Gallery + lightbox                                                 */
/* ------------------------------------------------------------------ */
export function Gallery() {
  const [filter, setFilter] = useState<GalleryTag | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const startX = useRef(0);

  const photos = useMemo(
    () => (filter === "all" ? gallery : gallery.filter((photo) => photo.tag === filter)),
    [filter],
  );
  const photo = openIndex === null ? null : (photos[openIndex] ?? null);

  const step = (direction: number) =>
    setOpenIndex((current) =>
      current === null ? current : (current + direction + photos.length) % photos.length,
    );

  const openAt = (index: number, element: HTMLElement) => {
    const rect = element.getBoundingClientRect();
    setOrigin({
      x: Math.min(100, Math.max(0, ((rect.left + rect.width / 2) / window.innerWidth) * 100)),
      y: Math.min(100, Math.max(0, ((rect.top + rect.height / 2) / window.innerHeight) * 100)),
    });
    setOpenIndex(index);
  };

  // Arrow keys work wherever focus sits inside the lightbox.
  useEffect(() => {
    if (openIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <section id="gallery" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Gallery"
          title={
            <>
              The mood of <em className="font-normal text-rose italic">Date Coffee.</em>
            </>
          }
        >
          Where time slows down for two — low light, warm cups, and the corner where every good
          story starts.
        </SectionHeading>

        {/* Filters */}
        <div
          role="group"
          aria-label="Filter the gallery"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {galleryFilters.map((chip) => (
            <button
              key={chip.id}
              type="button"
              aria-pressed={filter === chip.id}
              onClick={() => {
                setFilter(chip.id);
                setOpenIndex(null);
              }}
              className={cn(
                "rounded-full border px-5 py-2 text-[11px] tracking-[0.18em] uppercase transition-all duration-500",
                filter === chip.id
                  ? "border-espresso bg-espresso text-cream shadow-soft"
                  : "border-border text-muted-foreground hover:border-espresso/35 hover:text-espresso",
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">
          {photos.length} photos
        </p>

        {/* Masonry */}
        <ul className="mt-10 columns-2 gap-4 sm:gap-5 lg:columns-3">
          {photos.map((item, index) => (
            <Reveal
              as="li"
              key={`${filter}-${item.src}`}
              delay={(index % 6) * 70}
              className="mb-4 break-inside-avoid sm:mb-5"
            >
              <button
                type="button"
                onClick={(event) => openAt(index, event.currentTarget)}
                aria-label={`Open photo: ${item.caption}`}
                data-cursor="heart"
                className="group relative block w-full overflow-hidden rounded-2xl border border-gold/25 shadow-soft transition-shadow duration-700 hover:shadow-romantic focus-visible:outline-offset-4"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full scale-100 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
                <span
                  aria-hidden
                  className="masonry-caption absolute inset-x-0 bottom-0 flex translate-y-0 items-end justify-between gap-3 px-4 pt-14 pb-4 text-left font-display text-base text-cream italic opacity-100 transition-all duration-700 ease-out group-hover:translate-y-0 group-hover:opacity-100 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
                >
                  {item.caption}
                  <Sparkles className="size-4 shrink-0 text-latte" />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* Slow ambience strip */}
      <div className="mt-16 sm:mt-20">
        <div className="mx-auto mb-6 flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8">
          <p className="text-[11px] tracking-[0.34em] text-gold-deep uppercase">
            The ambience, in motion
          </p>
          <AmbienceToggle />
        </div>
        <div className="marquee group relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-cream to-transparent sm:w-28"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-cream to-transparent sm:w-28"
          />
          <div className="marquee-track flex w-max">
            {[...ambienceStrip, ...ambienceStrip].map((item, index) => (
              <figure
                key={`${item.src}-${index}`}
                aria-hidden={index >= ambienceStrip.length}
                className="mr-4 h-40 w-56 shrink-0 overflow-hidden rounded-2xl border border-gold/25 shadow-soft sm:h-48 sm:w-64"
              >
                <img
                  src={item.src}
                  alt={index >= ambienceStrip.length ? "" : item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Soft closing call to action */}
      <div className="mx-auto mt-16 max-w-2xl px-5 text-center sm:mt-20 sm:px-8">
        <Reveal>
          <p className="font-display text-2xl leading-snug text-espresso italic sm:text-3xl">
            Save the corner table. We&apos;ll light the candle.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild variant="burgundy" size="pill" className="w-full sm:w-auto">
              <a href="#reserve" data-cursor="heart">
                <Heart className="fill-current" aria-hidden /> Book your candlelit table
              </a>
            </Button>
            <a
              href={cafe.instagram.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm text-muted-foreground transition-colors duration-500 hover:border-espresso/35 hover:text-espresso"
            >
              <Instagram className="size-4" aria-hidden /> Follow us on Instagram
            </a>
          </div>
        </Reveal>
      </div>

      {/* Lightbox */}
      <Dialog open={openIndex !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <DialogContent
          style={{ transformOrigin: `${origin.x}% ${origin.y}%` }}
          className="inset-0 top-0 left-0 z-[95] grid h-[100dvh] max-w-none translate-x-0 translate-y-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-0 rounded-none border-none bg-espresso/95 p-0 text-cream shadow-none backdrop-blur-2xl duration-700 sm:rounded-none data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 [&>button]:top-5 [&>button]:right-5 [&>button]:z-20 [&>button]:grid [&>button]:size-10 [&>button]:place-items-center [&>button]:rounded-full [&>button]:border [&>button]:border-cream/25 [&>button]:text-cream [&>button]:opacity-90 [&>button]:hover:bg-cream/10"
        >
          <DialogTitle className="sr-only">{photo?.caption ?? "Gallery photo"}</DialogTitle>
          <DialogDescription className="sr-only">
            Use the left and right arrow keys, the on-screen arrows, or swipe to move through the
            gallery. Press Escape to close.
          </DialogDescription>

          {photo ? (
            <>
              <div className="flex items-center justify-between px-6 pt-6 pr-20">
                <p className="text-[10px] tracking-[0.34em] text-cream/60 uppercase">Date Coffee</p>
                <p className="text-[11px] tracking-[0.24em] text-cream/70 tabular-nums">
                  {openIndex! + 1} / {photos.length}
                </p>
              </div>

              <div
                className="relative flex min-h-0 items-center justify-center px-4 py-4 touch-pan-y"
                onPointerDown={(event) => {
                  startX.current = event.clientX;
                }}
                onPointerUp={(event) => {
                  const distance = event.clientX - startX.current;
                  if (Math.abs(distance) > 48) step(distance < 0 ? 1 : -1);
                }}
              >
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="absolute left-2 z-10 grid size-11 place-items-center rounded-full border border-cream/25 bg-espresso/50 transition-colors duration-300 hover:bg-cream/15 sm:left-6 sm:size-12"
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>

                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className="lightbox-photo max-h-full max-w-[min(100%,64rem)] rounded-2xl object-contain shadow-romantic select-none"
                />

                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="absolute right-2 z-10 grid size-11 place-items-center rounded-full border border-cream/25 bg-espresso/50 transition-colors duration-300 hover:bg-cream/15 sm:right-6 sm:size-12"
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </div>

              <div className="px-5 pb-6">
                <p className="text-center font-display text-xl text-cream">{photo.caption}</p>
                <p className="mx-auto mt-1 max-w-lg text-center text-xs text-cream/60">
                  {photo.alt}
                </p>
                <ul className="mt-5 flex justify-start gap-2 overflow-x-auto pb-1 sm:justify-center">
                  {photos.map((item, index) => (
                    <li key={`${item.src}-thumb`} className="shrink-0">
                      <button
                        type="button"
                        onClick={() => setOpenIndex(index)}
                        aria-label={`Show ${item.caption}`}
                        aria-current={index === openIndex}
                        className={cn(
                          "block size-14 overflow-hidden rounded-lg border transition-all duration-500",
                          index === openIndex
                            ? "border-gold opacity-100"
                            : "border-transparent opacity-45 hover:opacity-80",
                        )}
                      >
                        <img
                          src={item.src}
                          alt=""
                          width={item.width}
                          height={item.height}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-cover"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
