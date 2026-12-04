import { useEffect, useRef, useState } from "react";
import { Heart, Menu as MenuIcon, Phone, ShoppingBag, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cafe, navLinks } from "@/data/cafe";
import { cn } from "@/lib/utils";
import { Logo } from "./Decor";

export function Nav({ cartCount, onCartClick }: { cartCount: number; onCartClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-border/70 bg-cream/80 text-espresso shadow-soft backdrop-blur-xl"
          : "border-b border-transparent text-cream",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#home" aria-label="Date Coffee home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative py-2 text-[13px] tracking-wide opacity-85 transition-opacity hover:opacity-100"
                >
                  {link.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onCartClick}
            aria-label={`Open shopping cart, ${cartCount} items`}
            className={cn(
              "relative inline-flex size-11 items-center justify-center rounded-full border transition-colors",
              solid
                ? "border-espresso/20 hover:bg-espresso/5"
                : "border-cream/40 hover:bg-cream/10",
            )}
          >
            <ShoppingBag className="size-5" aria-hidden />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-rose text-[10px] font-semibold text-cream">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>

          <Button
            asChild
            variant="burgundy"
            size="pill"
            className="hidden h-11 px-6 xl:inline-flex"
          >
            <a href="#reserve">
              <Heart className="fill-current" aria-hidden /> Reserve
            </a>
          </Button>

          <button
            type="button"
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full border transition-colors xl:hidden",
              solid ? "border-espresso/20" : "border-cream/40",
            )}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "fixed inset-0 top-20 z-40 xl:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <button
          type="button"
          tabIndex={open ? 0 : -1}
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className={cn(
            "absolute inset-0 bg-espresso/45 backdrop-blur-sm transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={cn(
            "absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-cream px-7 pt-8 pb-10 text-espresso shadow-romantic transition-transform duration-500 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-gold-deep">
            Find your table
          </p>
          <nav aria-label="Mobile" className="mt-6">
            <ul>
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-border/70">
                  <a
                    href={link.href}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 font-display text-2xl leading-tight transition-colors hover:text-rose"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 space-y-3">
            <Button
              type="button"
              variant="romantic"
              size="pill"
              className="w-full"
              onClick={() => {
                setOpen(false);
                onCartClick();
              }}
            >
              <ShoppingBag aria-hidden /> View Cart ({cartCount})
            </Button>

            <Button asChild variant="burgundy" size="pill" className="w-full">
              <a href="#reserve" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                <Heart className="fill-current" aria-hidden /> Reserve a table
              </a>
            </Button>

            <a
              href={`tel:${cafe.phone.replace(/\s/g, "")}`}
              tabIndex={open ? 0 : -1}
              className="flex items-center justify-center gap-2 text-sm text-muted-foreground"
            >
              <Phone className="size-4" aria-hidden /> {cafe.phone}
            </a>
          </div>

          <p className="mt-auto pt-10 font-display text-lg italic text-rose">{cafe.tagline}</p>
        </div>
      </div>
    </header>
  );
}
