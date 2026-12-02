import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Check, Clock, Heart, MessageCircle, Phone, Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cafe, occasions, timeSlots } from "@/data/cafe";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./Decor";

const todayISO = () => new Date().toISOString().slice(0, 10);

const reservationSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name."),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s()-]{8,16}$/, "Enter a phone number we can reach you on."),
  date: z
    .string()
    .min(1, "Pick a date.")
    .refine((value) => value >= todayISO(), "Choose today or a future date."),
  time: z.string().min(1, "Pick a time."),
  guests: z
    .string()
    .min(1, "Choose your party size.")
    .refine((value) => {
      const count = Number(value);
      return Number.isInteger(count) && count >= 1 && count <= 20;
    }, "For parties over 20, please call us."),
  occasion: z.string().min(1),
  request: z.string().max(300, "Please keep it under 300 characters.").optional(),
});

type FormValues = z.infer<typeof reservationSchema>;

const fieldClass =
  "mt-2 h-12 w-full rounded-xl border border-input bg-card px-3.5 text-base text-espresso shadow-none transition-colors focus-visible:border-rose focus-visible:ring-2 focus-visible:ring-ring/30";

function FieldError({ id, message }: { id: string; message?: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-nonveg">
      {message}
    </p>
  );
}

function whatsappHref(values: FormValues) {
  const message = [
    "Hi Date Coffee! I'd like to confirm a reservation.",
    `Name: ${values.name}`,
    `Date: ${values.date} at ${values.time}`,
    `Guests: ${values.guests}`,
    `Occasion: ${values.occasion}`,
    values.request ? `Note: ${values.request}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return `https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function Reservation({
  prefillNote,
  prefillNonce,
}: {
  prefillNote?: string | undefined;
  prefillNonce?: number | undefined;
}) {
  const [confirmation, setConfirmation] = useState<FormValues | null>(null);
  const minDate = useMemo(todayISO, []);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: "",
      phone: "",
      date: "",
      time: "7:00 pm",
      guests: "2",
      occasion: "Just because",
      request: "",
    },
  });

  useEffect(() => {
    if (!prefillNote) return;
    setValue("request", prefillNote.slice(0, 300), { shouldValidate: false });
    setConfirmation(null);
  }, [prefillNote, prefillNonce, setValue]);

  const onSubmit = (values: FormValues) => setConfirmation(values);

  return (
    <section id="reserve" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Reservations"
            title={
              <>
                Save a table.{" "}
                <em className="font-normal text-rose italic">We&apos;ll light the candle.</em>
              </>
            }
          >
            Tell us when, and who with. We hold every reserved table for 15 minutes and keep the
            corner seats for the romantics.
          </SectionHeading>
        </Reveal>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal className="rounded-[2rem] border border-border/80 bg-card p-6 shadow-soft sm:p-9">
            {confirmation ? (
              <div role="status" aria-live="polite" className="text-center">
                <div className="heart-pop relative mx-auto grid size-20 place-items-center rounded-full bg-secondary">
                  <Heart className="size-9 fill-rose text-rose" aria-hidden />
                </div>
                <h3 className="mt-6 text-3xl text-espresso">Your table is pencilled in.</h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  We&apos;ve kept a spot for {confirmation.name} on{" "}
                  <strong className="font-medium text-espresso">{confirmation.date}</strong> at{" "}
                  <strong className="font-medium text-espresso">{confirmation.time}</strong> for{" "}
                  {confirmation.guests} {Number(confirmation.guests) === 1 ? "guest" : "guests"}.
                  Send it to us on WhatsApp so our team can reply personally.
                </p>

                <div className="mx-auto mt-6 max-w-sm rounded-2xl bg-secondary/60 p-5 text-left text-sm">
                  <p className="flex items-center gap-2 text-espresso">
                    <CalendarDays className="size-4 text-rose" aria-hidden /> {confirmation.date}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-espresso">
                    <Clock className="size-4 text-rose" aria-hidden /> {confirmation.time}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-espresso">
                    <Users className="size-4 text-rose" aria-hidden /> {confirmation.guests} guests
                    · {confirmation.occasion}
                  </p>
                  {confirmation.request ? (
                    <p className="mt-3 border-t border-border pt-3 text-muted-foreground">
                      “{confirmation.request}”
                    </p>
                  ) : null}
                </div>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button asChild variant="burgundy" size="pill" className="h-12 px-6">
                    <a
                      href={whatsappHref(confirmation)}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="heart"
                    >
                      <MessageCircle aria-hidden /> Confirm on WhatsApp
                    </a>
                  </Button>
                  <Button
                    variant="outlineBurgundy"
                    size="pill"
                    className="h-12 px-6"
                    onClick={() => {
                      reset();
                      setConfirmation(null);
                    }}
                  >
                    Make another booking
                  </Button>
                </div>
                <p className="mt-5 text-xs text-muted-foreground">
                  Or call us on{" "}
                  <a
                    href={`tel:${cafe.phone.replace(/\s/g, "")}`}
                    className="text-rose underline underline-offset-2"
                  >
                    {cafe.phone}
                  </a>
                </p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="res-name">Your name</Label>
                    <Input
                      id="res-name"
                      autoComplete="name"
                      placeholder="Aanya Sharma"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "res-name-error" : undefined}
                      className={fieldClass}
                      {...register("name")}
                    />
                    <FieldError id="res-name-error" message={errors.name?.message} />
                  </div>
                  <div>
                    <Label htmlFor="res-phone">Phone / WhatsApp</Label>
                    <Input
                      id="res-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "res-phone-error" : undefined}
                      className={fieldClass}
                      {...register("phone")}
                    />
                    <FieldError id="res-phone-error" message={errors.phone?.message} />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <Label htmlFor="res-date">Date</Label>
                    <Input
                      id="res-date"
                      type="date"
                      min={minDate}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? "res-date-error" : undefined}
                      className={fieldClass}
                      {...register("date")}
                    />
                    <FieldError id="res-date-error" message={errors.date?.message} />
                  </div>
                  <div>
                    <Label htmlFor="res-time">Time</Label>
                    <select
                      id="res-time"
                      aria-invalid={Boolean(errors.time)}
                      aria-describedby={errors.time ? "res-time-error" : undefined}
                      className={fieldClass}
                      {...register("time")}
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    <FieldError id="res-time-error" message={errors.time?.message} />
                  </div>
                  <div>
                    <Label htmlFor="res-guests">Guests</Label>
                    <select
                      id="res-guests"
                      aria-invalid={Boolean(errors.guests)}
                      aria-describedby={errors.guests ? "res-guests-error" : undefined}
                      className={fieldClass}
                      {...register("guests")}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 16, 20].map((count) => (
                        <option key={count} value={String(count)}>
                          {count} {count === 1 ? "guest" : "guests"}
                        </option>
                      ))}
                    </select>
                    <FieldError id="res-guests-error" message={errors.guests?.message} />
                  </div>
                </div>

                <div>
                  <Label htmlFor="res-occasion">Occasion</Label>
                  <select id="res-occasion" className={fieldClass} {...register("occasion")}>
                    {occasions.map((occasion) => (
                      <option key={occasion} value={occasion}>
                        {occasion}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-baseline justify-between">
                    <Label htmlFor="res-request">Special request</Label>
                    <span className="text-[10px] text-muted-foreground">Optional · 300 chars</span>
                  </div>
                  <Textarea
                    id="res-request"
                    rows={3}
                    maxLength={300}
                    placeholder="Window seat, birthday candles, a favourite song…"
                    aria-invalid={Boolean(errors.request)}
                    aria-describedby={errors.request ? "res-request-error" : undefined}
                    className="mt-2 rounded-xl border border-input bg-card px-3.5 py-3 text-base focus-visible:border-rose focus-visible:ring-2 focus-visible:ring-ring/30"
                    {...register("request")}
                  />
                  <FieldError id="res-request-error" message={errors.request?.message} />
                </div>

                <div className="flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
                    We&apos;ll send a WhatsApp confirmation. No deposit needed for tables up to six.
                  </p>
                  <Button
                    type="submit"
                    variant="burgundy"
                    size="pill"
                    className="h-12 px-7"
                    disabled={isSubmitting}
                    data-cursor="heart"
                  >
                    <CalendarDays aria-hidden /> Reserve a Table
                  </Button>
                </div>

                <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Check className="size-3.5 text-veg" aria-hidden /> No payment now · Free
                  cancellation up to 2 hours before
                </p>
              </form>
            )}
          </Reveal>

          <Reveal delay={100} className="space-y-5">
            <div
              className="overflow-hidden rounded-[2rem] border border-border/80 shadow-soft"
              data-cursor="cup"
            >
              <img
                src="/images/gallery-table-for-two.jpg"
                alt="Two cappuccinos on a marble table with hands almost touching"
                width={768}
                height={960}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className={cn("rounded-[1.5rem] bg-espresso p-6 text-cream")}>
              <p className="text-[10px] font-medium tracking-[0.32em] text-latte uppercase">
                Good to know
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-cream/80">
                <li className="flex gap-2.5">
                  <Heart className="mt-0.5 size-4 shrink-0 fill-current text-blush" aria-hidden />
                  Tables are held for 15 minutes past your slot.
                </li>
                <li className="flex gap-2.5">
                  <Clock className="mt-0.5 size-4 shrink-0 text-latte" aria-hidden />
                  Candle-lit setups start at 6 pm.
                </li>
                <li className="flex gap-2.5">
                  <Phone className="mt-0.5 size-4 shrink-0 text-latte" aria-hidden />
                  Groups of 8+? Call {cafe.phone} and we&apos;ll arrange the room.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
