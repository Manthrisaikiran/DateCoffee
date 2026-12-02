import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Clock,
  Heart,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cafe, loveNotes, navLinks } from "@/data/cafe";
import { cn } from "@/lib/utils";
import { FloatingHearts, Logo, Reveal, SectionHeading } from "./Decor";

/* ------------------------------------------------------------------ */
/* Love notes wall                                                    */
/* ------------------------------------------------------------------ */
const NOTE_STYLES = [
  "bg-card text-espresso -rotate-1",
  "bg-espresso text-cream rotate-1",
  "bg-blush text-espresso -rotate-[0.6deg]",
  "bg-gold/15 text-espresso rotate-[1.4deg] border border-gold/30",
];

export function LoveNotes() {
  return (
    <section id="notes" className="bg-secondary/45 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Love Notes Wall"
          title={
            <>
              Words left behind <em className="font-normal text-rose italic">between sips.</em>
            </>
          }
        >
          Little notes from our tables, pinned up for everyone who needs one today.
        </SectionHeading>

        <ul className="mt-14 columns-1 gap-6 sm:columns-2 lg:columns-4">
          {loveNotes.map((note, index) => (
            <Reveal
              as="li"
              key={note.quote}
              delay={(index % 4) * 70}
              className="mb-6 break-inside-avoid"
            >
              <figure
                className={cn(
                  "rounded-2xl p-7 shadow-soft transition-transform duration-500 hover:-translate-y-1.5 hover:rotate-0",
                  NOTE_STYLES[index % NOTE_STYLES.length],
                )}
              >
                <Quote className="size-5 opacity-40" aria-hidden />
                <blockquote className="mt-4 font-display text-xl leading-snug italic">
                  {note.quote}
                </blockquote>
                <figcaption className="mt-5 text-[10px] tracking-[0.26em] uppercase opacity-70">
                  {note.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Contact + map                                                      */
/* ------------------------------------------------------------------ */
export function Contact() {
  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-espresso py-24 text-cream sm:py-32"
    >
      <FloatingHearts className="-z-10 text-blush" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow="Find us"
          title={
            <>
              Come and write <em className="font-normal text-blush italic">your next chapter.</em>
            </>
          }
        >
          Walk in any time, or call ahead and we&apos;ll keep a candle lit for you.
        </SectionHeading>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="rounded-3xl border border-cream/15 bg-cream/[0.04] p-7">
              <MapPin className="size-5 text-latte" aria-hidden />
              <h3 className="mt-5 font-display text-2xl">Visit us</h3>
              <address className="mt-3 text-sm leading-relaxed text-cream/75 not-italic">
                {cafe.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={cafe.directions}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm text-latte hover:text-cream"
              >
                Get directions <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>

            <div className="rounded-3xl border border-cream/15 bg-cream/[0.04] p-7">
              <Clock className="size-5 text-latte" aria-hidden />
              <h3 className="mt-5 font-display text-2xl">Opening hours</h3>
              <dl className="mt-3 space-y-3 text-sm text-cream/75">
                {cafe.hours.map((entry) => (
                  <div key={entry.days}>
                    <dt className="text-cream/90">{entry.days}</dt>
                    <dd className="tabular-nums">{entry.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-cream/60">Kitchen closes 45 minutes before we do.</p>
            </div>

            <div className="rounded-3xl border border-cream/15 bg-cream/[0.04] p-7 sm:col-span-2 lg:col-span-1 xl:col-span-2">
              <Phone className="size-5 text-latte" aria-hidden />
              <h3 className="mt-5 font-display text-2xl">Say hello</h3>
              <ul className="mt-3 grid gap-3 text-sm text-cream/75 sm:grid-cols-2">
                <li>
                  <a
                    href={`tel:${cafe.phone.replace(/\s/g, "")}`}
                    className="inline-flex items-center gap-2.5 hover:text-cream"
                  >
                    <Phone className="size-4 shrink-0" aria-hidden /> {cafe.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${cafe.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-cream"
                  >
                    <MessageCircle className="size-4 shrink-0" aria-hidden /> WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={cafe.instagram.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Instagram: ${cafe.instagram.handle}`}
                    className="inline-flex items-center gap-2.5 hover:text-cream"
                  >
                    <Instagram className="size-4 shrink-0" aria-hidden /> {cafe.instagram.handle}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${cafe.email}`}
                    className="inline-flex items-center gap-2.5 break-all hover:text-cream"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden /> {cafe.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-3xl border border-cream/15 bg-cream/[0.04]">
            <div className="aspect-[4/3] w-full lg:aspect-auto lg:flex-1">
              <iframe
                title={`Map showing ${cafe.name} at ${cafe.address.join(", ")}`}
                src={cafe.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="size-full min-h-[20rem] border-0 grayscale-[0.15]"
              />
            </div>
            <div className="flex flex-col gap-3 border-t border-cream/15 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-cream/60">
                Two minutes from the Garden Quarter metro · street parking after 7 pm
              </p>
              <div className="flex gap-2.5">
                <Button asChild variant="gold" size="pill" className="h-11 px-5">
                  <a href={cafe.directions} target="_blank" rel="noreferrer" data-cursor="heart">
                    Directions <ArrowUpRight aria-hidden />
                  </a>
                </Button>
                <Button asChild variant="outlineCream" size="pill" className="h-11 px-5">
                  <a href={`https://wa.me/${cafe.whatsapp}`} target="_blank" rel="noreferrer">
                    <MessageCircle aria-hidden /> WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Footer + newsletter                                               */
/* ------------------------------------------------------------------ */
export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "done">("idle");

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("done");
    setEmail("");
  };

  return (
    <footer className="bg-espresso pb-8 text-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 border-t border-cream/15 py-14 lg:grid-cols-[1.1fr_0.9fr_1fr]">
          <div>
            <Logo className="text-blush" />
            <p className="mt-5 max-w-xs font-display text-lg leading-snug text-cream/80 italic">
              {cafe.tagline}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={cafe.instagram.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram: ${cafe.instagram.handle}`}
                className="grid size-10 place-items-center rounded-full border border-cream/20 transition-colors hover:border-blush hover:text-blush"
              >
                <Instagram className="size-4" aria-hidden />
              </a>
              <a
                href={`https://wa.me/${cafe.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Date Coffee"
                className="grid size-10 place-items-center rounded-full border border-cream/20 transition-colors hover:border-blush hover:text-blush"
              >
                <MessageCircle className="size-4" aria-hidden />
              </a>
              <a
                href={`tel:${cafe.phone.replace(/\s/g, "")}`}
                aria-label={`Call ${cafe.phone}`}
                className="grid size-10 place-items-center rounded-full border border-cream/20 transition-colors hover:border-blush hover:text-blush"
              >
                <Phone className="size-4" aria-hidden />
              </a>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-[10px] font-medium tracking-[0.34em] text-latte uppercase">
              Quick links
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-cream/70">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-cream">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#reserve" className="transition-colors hover:text-cream">
                  Reserve
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-[10px] font-medium tracking-[0.34em] text-latte uppercase">
              The love letter
            </p>
            <p className="mt-5 text-sm leading-relaxed text-cream/70">
              New seasonal drinks, secret date nights and the occasional love note. One email a
              month, never more.
            </p>
            <form onSubmit={subscribe} className="mt-5" noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="flex gap-2">
                <Input
                  id="newsletter-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  aria-invalid={status === "error"}
                  aria-describedby="newsletter-status"
                  placeholder="you@example.com"
                  className="h-12 rounded-full border-cream/20 bg-cream/5 px-5 text-cream placeholder:text-cream/50 focus-visible:border-blush focus-visible:ring-blush/30"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to the newsletter"
                  className="grid size-12 shrink-0 place-items-center rounded-full bg-blush text-espresso transition-colors hover:bg-blush/90"
                >
                  <Send className="size-4" aria-hidden />
                </button>
              </div>
              <div id="newsletter-status" aria-live="polite">
                {status === "error" ? (
                  <p className="mt-2 text-xs text-blush">Please enter a valid email address.</p>
                ) : null}
                {status === "done" ? (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-latte">
                    <Heart className="size-3 fill-current" aria-hidden /> You&apos;re on the list.
                    See you soon.
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Date Coffee. Brewed with love.</p>
          <p className="flex items-center gap-1.5">
            Made for slow mornings and long goodbyes
            <Heart className="size-3 fill-blush text-blush" aria-hidden />
          </p>
        </div>
      </div>
    </footer>
  );
}
