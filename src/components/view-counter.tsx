"use client";

import { useEffect } from "react";
import { incrementViews } from "@/lib/actions";

export function ViewCounter({ paletteId }: { paletteId: number }) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const key = `viewed:${paletteId}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      incrementViews(paletteId);
    } catch {}
  }, [paletteId]);

  return null;
}
