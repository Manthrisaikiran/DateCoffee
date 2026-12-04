import { useState, type FormEvent } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatPrice, type MenuItem } from "@/data/cafe";

type CartLine = {
  item: MenuItem;
  quantity: number;
};

export function Cart({
  items,
  onIncrease,
  onDecrease,
  onRemove,
}: {
  items: CartLine[];
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
}) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [instructions, setInstructions] = useState("");
  const [orderMessageReady, setOrderMessageReady] = useState(false);
  const subtotal = items.reduce((total, line) => total + line.item.price * line.quantity, 0);

  const placeOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const orderMessage = [
      "*DATE COFFEE - NEW ORDER*",
      "",
      `Customer: ${customerName.trim()}`,
      `Mobile: ${customerPhone.trim()}`,
      `Delivery Address: ${deliveryAddress.trim()}`,
      landmark.trim() ? `Landmark: ${landmark.trim()}` : "",
      "",
      "*ORDER ITEMS*",
      ...items.map(
        (line) =>
          `${line.item.name} x ${line.quantity} = ${formatPrice(line.item.price * line.quantity)}`,
      ),
      "",
      `Subtotal: ${formatPrice(subtotal)}`,
      "Delivery charges: To be confirmed",
      instructions.trim() ? `Special Instructions: ${instructions.trim()}` : "",
      "",
      "Please confirm my order and delivery charges.",
    ]
      .filter(Boolean)
      .join("\n");
    setOrderMessageReady(true);
    const whatsappUrl = `https://wa.me/919030320411?text=${encodeURIComponent(orderMessage)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const fieldClass =
    "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-espresso outline-none transition focus:border-rose";

  return (
    <section id="cart" className="scroll-mt-24 bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <ShoppingBag className="mx-auto size-8 text-rose" />
          <p className="mt-4 text-xs font-medium uppercase tracking-[0.3em] text-gold-deep">
            Your selection
          </p>
          <h2 className="mt-3 font-display text-4xl text-espresso sm:text-5xl">
            Your <em className="italic text-rose">Cart.</em>
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            A few lovely things, ready for your order.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-border bg-card p-10 text-center shadow-soft">
            <ShoppingBag className="mx-auto size-10 text-rose/60" />
            <h3 className="mt-4 font-display text-2xl text-espresso">Your cart is waiting</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Explore our menu and add your favourite coffee, desserts and snacks.
            </p>
            <a
              href="#menu"
              className="mt-6 inline-flex rounded-full bg-espresso px-6 py-3 text-sm text-cream transition-colors hover:bg-rose"
            >
              Explore the menu
            </a>
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-8">
            <div className="space-y-5">
              {items.map((line) => (
                <div
                  key={line.item.id}
                  className="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center"
                >
                  <img
                    src={line.item.image}
                    alt={line.item.name}
                    className="size-20 rounded-2xl object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl text-espresso">{line.item.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {formatPrice(line.item.price)} each
                    </p>
                    <p className="mt-1 text-sm font-medium text-rose">
                      Total: {formatPrice(line.item.price * line.quantity)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onDecrease(line.item.id)}
                      aria-label={`Decrease ${line.item.name} quantity`}
                      className="inline-flex size-9 items-center justify-center rounded-full border border-border text-espresso hover:bg-cream"
                    >
                      <Minus className="size-4" />
                    </button>

                    <span className="min-w-5 text-center text-sm font-semibold text-espresso">
                      {line.quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => onIncrease(line.item.id)}
                      aria-label={`Increase ${line.item.name} quantity`}
                      className="inline-flex size-9 items-center justify-center rounded-full border border-border text-espresso hover:bg-cream"
                    >
                      <Plus className="size-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onRemove(line.item.id)}
                      aria-label={`Remove ${line.item.name}`}
                      className="ml-2 inline-flex size-9 items-center justify-center rounded-full text-rose hover:bg-rose/10"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-espresso">Subtotal</span>
              <span className="font-display text-2xl text-rose">{formatPrice(subtotal)}</span>
            </div>

            <p className="mt-3 text-xs text-muted-foreground">
              Delivery charges will be confirmed before your order is accepted.
            </p>

            <div className="mt-10 border-t border-border pt-8">
              <h3 className="font-display text-2xl text-espresso">
                Delivery <em className="italic text-rose">Details.</em>
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Enter your details to continue your order on WhatsApp.
              </p>
              {orderMessageReady && (
                <div className="mb-5 rounded-2xl border border-rose/30 bg-rose/10 p-4 text-center">
                  <p className="font-medium text-espresso">
                    Your order details are ready on WhatsApp!
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Please send the WhatsApp message to confirm your order.
                  </p>
                </div>
              )}
              <form onSubmit={placeOrder} className="mt-6 space-y-5">
                <div>
                  <label className="text-sm font-medium text-espresso">Full Name *</label>
                  <input
                    required
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                    placeholder="Enter your name"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-espresso">Mobile Number *</label>
                  <input
                    required
                    type="tel"
                    value={customerPhone}
                    onChange={(event) => setCustomerPhone(event.target.value)}
                    placeholder="Enter your mobile number"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-espresso">Delivery Address *</label>
                  <textarea
                    required
                    rows={3}
                    value={deliveryAddress}
                    onChange={(event) => setDeliveryAddress(event.target.value)}
                    placeholder="House number, street, area, city and PIN code"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-espresso">Landmark</label>
                  <input
                    value={landmark}
                    onChange={(event) => setLandmark(event.target.value)}
                    placeholder="Nearby landmark (optional)"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-espresso">Special Instructions</label>
                  <textarea
                    rows={2}
                    value={instructions}
                    onChange={(event) => setInstructions(event.target.value)}
                    placeholder="Any special requests? (optional)"
                    className={fieldClass}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-espresso px-6 py-4 text-sm font-medium text-cream transition-colors hover:bg-rose"
                >
                  Place Order on WhatsApp
                </button>

                <p className="text-center text-xs text-muted-foreground">
                  Your order details will open in WhatsApp. Review and send the message to confirm
                  your order.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
