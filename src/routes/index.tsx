import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Cart } from "@/components/site/Cart";
import { Combos } from "@/components/site/Combos";
import { Cursor } from "@/components/site/Cursor";
import { Hero } from "@/components/site/Hero";
import { MenuSection } from "@/components/site/MenuSection";
import { Nav } from "@/components/site/Nav";
import { Preloader } from "@/components/site/Preloader";
import { Customise } from "@/components/site/Customise";
import { Quiz } from "@/components/site/Quiz";
import { Reservation } from "@/components/site/Reservation";
import { Testimonials } from "@/components/site/Testimonials";
import { Gallery } from "@/components/site/Gallery";
import { Contact, Footer, LoveNotes } from "@/components/site/Sections";
import { Story } from "@/components/site/Story";
import { cafe, type Combo, type MenuItem } from "@/data/cafe";
import { useFavourites } from "@/hooks/use-favourites";

const TITLE = "Date Coffee — Romantic Café & Coffee Dates in Your City";
const DESCRIPTION =
  "Date Coffee is a romantic café for coffee dates: signature rose lattes, candlelit tables, couple combos, personalised cups and easy table reservations. Where every sip becomes a story.";
const SITE_URL = "https://datecoffee.example";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: cafe.name,
  description: DESCRIPTION,
  image: `${SITE_URL}/images/og-date-coffee.jpg`,
  url: SITE_URL,
  telephone: cafe.phone,
  email: cafe.email,
  servesCuisine: ["Coffee", "Desserts", "Café"],
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: cafe.address[0],
    addressLocality: cafe.city,
    postalCode: "000 000",
    addressCountry: "IN",
  },
  sameAs: [cafe.instagram.href],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "08:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "00:00",
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "theme-color", content: "#FFF8F0" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: `${SITE_URL}/images/og-date-coffee.jpg` },
      { property: "og:image:width", content: "1392" },
      { property: "og:image:height", content: "752" },
      { property: "og:image:alt", content: "Two rose lattes and a candle on a café table" },
      { property: "og:site_name", content: cafe.name },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: `${SITE_URL}/images/og-date-coffee.jpg` },
    ],
  }),
  component: Index,
});

function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
}

function Index() {
  const favourites = useFavourites();

  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [preset, setPreset] = useState<{ drinkId: string; nonce: number } | null>(null);
  const [reservationPrefill, setReservationPrefill] = useState<{
    note: string;
    nonce: number;
  } | null>(null);

  const addToCart = (item: MenuItem) => {
    setCart((currentCart) => {
      const existing = currentCart.find((line) => line.item.id === item.id);

      if (existing) {
        return currentCart.map((line) =>
          line.item.id === item.id ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }

      return [...currentCart, { item, quantity: 1 }];
    });
  };
  const increaseQuantity = (id: string) => {
    setCart((current) =>
      current.map((line) =>
        line.item.id === id ? { ...line, quantity: line.quantity + 1 } : line,
      ),
    );
  };

  const decreaseQuantity = (id: string) => {
    setCart((current) =>
      current
        .map((line) => (line.item.id === id ? { ...line, quantity: line.quantity - 1 } : line))
        .filter((line) => line.quantity > 0),
    );
  };

  const removeFromCart = (id: string) => {
    setCart((current) => current.filter((line) => line.item.id !== id));
  };

  const customiseCombo = (combo: Combo) => {
    setPreset({ drinkId: combo.presetDrinkId, nonce: Date.now() });
    window.setTimeout(() => scrollToSection("customise"), 30);
  };

  const reserveCustomOrder = (summary: string) => {
    setReservationPrefill({ note: summary, nonce: Date.now() });
    window.setTimeout(() => scrollToSection("reserve"), 30);
  };

  return (
    <div className="overflow-x-clip">
      <Preloader />
      <Cursor />
      <Nav
        cartCount={cart.reduce((total, line) => total + line.quantity, 0)}
        onCartClick={() => scrollToSection("cart")}
      />
      <main>
        <Hero />
        <Story />
        <MenuSection
          favourites={favourites.ids}
          onToggleFavourite={favourites.toggle}
          onAddToCart={addToCart}
        />

        <Cart
          items={cart}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
        />
        <Quiz favourites={favourites.ids} onToggleFavourite={favourites.toggle} />
        <Combos onCustomise={customiseCombo} />
        <Customise preset={preset} onReserve={reserveCustomOrder} />
        <Reservation
          prefillNote={reservationPrefill?.note}
          prefillNonce={reservationPrefill?.nonce}
        />
        <Gallery />
        <Testimonials />
        <LoveNotes />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </div>
  );
}
