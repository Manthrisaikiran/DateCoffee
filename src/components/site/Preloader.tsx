import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

/** Brief brand moment on first paint; never longer than 1.1s and skipped for reduced motion. */
export function Preloader() {
  const [hidden, setHidden] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      setHidden(true);
      return;
    }
    const timer = window.setTimeout(() => setHidden(true), 900);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  return (
    <div className="preloader" data-hidden={hidden} aria-hidden="true">
      <div className="flex flex-col items-center text-espresso">
        <div className="relative">
          <div className="preloader-cup grid size-20 place-items-center rounded-full border border-espresso/15 bg-card shadow-soft">
            <div className="relative">
              <div className="mx-auto h-2 w-8 rounded-full bg-espresso/80" />
              <div className="h-10 w-12 rounded-b-[1.4rem] border-2 border-espresso/80 bg-blush/30" />
              <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 gap-1">
                <span className="h-5 w-1 animate-pulse rounded-full bg-espresso/25" />
                <span
                  className="h-5 w-1 animate-pulse rounded-full bg-espresso/25"
                  style={{ animationDelay: "180ms" }}
                />
              </div>
            </div>
          </div>
          <Heart className="absolute -right-1 -bottom-1 size-5 fill-rose text-rose" />
        </div>
        <p className="mt-6 font-display text-2xl tracking-[0.18em] uppercase">Date Coffee</p>
        <p className="mt-2 text-[10px] tracking-[0.34em] uppercase opacity-60">
          Brewing your story
        </p>
      </div>
    </div>
  );
}
