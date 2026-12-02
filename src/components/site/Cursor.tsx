import { useEffect, useRef, useState } from "react";
import { Coffee, Heart } from "lucide-react";

type HoverKind = "none" | "heart" | "cup";

/**
 * A dot with a soft trailing ring. It grows into a heart over buttons and a
 * coffee cup over menu cards and photos. Only mounted for fine pointers;
 * touch devices and reduced-motion users keep their native cursor.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<HoverKind>("none");
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || calm) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // The native cursor stays visible until the custom one has something to show.
    const root = document.documentElement;
    root.classList.remove("has-custom-cursor");
    dot.style.opacity = "0";
    ring.style.opacity = "0";

    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let ringX = pointerX;
    let ringY = pointerY;
    let frame = 0;
    let seen = false;

    const render = () => {
      frame = 0;
      ringX += (pointerX - ringX) * 0.18;
      ringY += (pointerY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      if (Math.abs(pointerX - ringX) > 0.15 || Math.abs(pointerY - ringY) > 0.15) {
        frame = window.requestAnimationFrame(render);
      }
    };

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;

      if (!seen) {
        seen = true;
        ringX = pointerX;
        ringY = pointerY;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
        // Only now that the custom cursor is on screen do we hide the native one.
        root.classList.add("has-custom-cursor");
      }
      if (!frame) frame = window.requestAnimationFrame(render);

      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest<HTMLElement>("a, button, [role='button'], [data-cursor]");
      if (!interactive || interactive.getAttribute("data-cursor") === "none") {
        setHover((current) => (current === "none" ? current : "none"));
        return;
      }
      const kind: HoverKind = interactive.getAttribute("data-cursor") === "cup" ? "cup" : "heart";
      setHover((current) => (current === kind ? current : kind));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      seen = false;
      if (dot) dot.style.opacity = "0";
      if (ring) ring.style.opacity = "0";
      root.classList.remove("has-custom-cursor");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("pointerleave", onLeave);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden className="cursor-layer" style={{ pointerEvents: "none" }}>
      <div
        ref={dotRef}
        className="cursor-dot"
        data-active={hover !== "none"}
        style={{ pointerEvents: "none" }}
      />
      <div
        ref={ringRef}
        className="cursor-ring"
        data-active={hover !== "none"}
        data-pressed={pressed}
        style={{ pointerEvents: "none" }}
      >
        {hover === "heart" ? <Heart className="size-5 fill-current" strokeWidth={0} /> : null}
        {hover === "cup" ? <Coffee className="size-5" strokeWidth={1.5} /> : null}
      </div>
    </div>
  );
}
