"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => null,
});

// Tailwind's `lg` breakpoint, where the hero's 3D column becomes visible.
// Below it the scene is never rendered, so phones and tablets never download three.js.
const desktopQuery = "(min-width: 64rem)";

function subscribe(callback: () => void) {
  const mql = window.matchMedia(desktopQuery);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

export function LazyHeroScene() {
  const isDesktop = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(desktopQuery).matches,
    () => false
  );

  return isDesktop ? <HeroScene /> : null;
}
