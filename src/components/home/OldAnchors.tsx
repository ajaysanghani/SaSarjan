"use client";

import { useEffect } from "react";

/** Sections that used to be on the home page. A server never sees the part after "#". */
const moved: Record<string, string> = {
  "#purpose": "/about",
  "#focus-areas": "/unsolved",
  "#participation": "/join",
  "#participate": "/join",
  "#principles": "/about#principles",
  "#inclusion": "/about#inclusion",
  "#how-we-work": "/about#how-we-work",
  "#who-we-are": "/about",
  "#faq": "/about#faq",
};

export function OldAnchors() {
  useEffect(() => {
    const { hash } = window.location;
    const target = Object.hasOwn(moved, hash) ? moved[hash] : undefined;
    if (target) window.location.replace(target);
  }, []);
  return null;
}
