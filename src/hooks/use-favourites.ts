import { useCallback, useEffect, useState } from "react";

const KEY = "date-coffee-favourites";

// Favourites live in this browser only (the site has no accounts).
export function useFavourites() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(parsed)) {
        setIds(parsed.filter((v): v is string => typeof v === "string"));
      }
    } catch {
      // Unreadable storage: start with no favourites.
    }
  }, []);

  const toggle = useCallback((id: string) => {
    setIds((prev) => {
      const next = prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // Storage unavailable: keep favourites for this visit only.
      }
      return next;
    });
  }, []);

  return { ids, toggle };
}
