"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * Small behaviours for the whole site, so the pages themselves stay server-rendered:
 *
 *   data-track="event" data-track-id="…"          sends an event on click
 *   <details data-track-toggle="event" …>         sends an event when it opens
 *   data-draw                                     plays its drawing once, when it comes into view
 *   <details data-menu>                           closes on Escape, on a link, or on a click outside
 *
 * Events: question_opened, initiative_visited, program_button and form_saved (sent by the forms).
 * Nothing is sent anywhere unless the owner adds an analytics script (src/lib/analytics.ts).
 */
export function SiteBehaviours() {
  useEffect(() => {
    const closeMenus = (except?: Element | null) => {
      document.querySelectorAll<HTMLDetailsElement>("details[data-menu][open]").forEach((menu) => {
        if (!except || !menu.contains(except)) menu.open = false;
      });
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      closeMenus(target?.closest("a") ? null : target);
      const el = target?.closest<HTMLElement>("[data-track]");
      const { track: event, trackId } = el?.dataset ?? {};
      if (event) track(event, trackId ? { id: trackId } : undefined);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const open = document.activeElement?.closest<HTMLDetailsElement>("details[data-menu][open]");
      closeMenus();
      open?.querySelector("summary")?.focus();
    };

    // `toggle` does not bubble, so listen in the capture phase.
    const onToggle = (e: Event) => {
      const el = e.target;
      if (!(el instanceof HTMLDetailsElement) || !el.open) return;
      const { trackToggle: event, trackId } = el.dataset;
      if (event) track(event, trackId ? { id: trackId } : undefined);
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    document.addEventListener("toggle", onToggle, true);

    // Drawings are finished in the HTML. Only those still below the screen are reset and drawn.
    let observer: IntersectionObserver | undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (!isIntersecting) continue;
            target.classList.replace("draw-waiting", "draw-playing");
            observer?.unobserve(target);
          }
        },
        { rootMargin: "0px 0px -25% 0px" },
      );
      document.querySelectorAll("[data-draw]").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add("draw-waiting");
        observer?.observe(el);
      });
    }

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("toggle", onToggle, true);
      observer?.disconnect();
    };
  }, []);

  return null;
}
