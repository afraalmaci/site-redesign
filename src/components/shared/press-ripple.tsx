"use client";

import { useEffect } from "react";

/**
 * Click feedback for every button and pill link on the site: while pressed the button shrinks a
 * little and springs back on release, and a soft blob grows from the point that was pressed and
 * fades out. The shrink runs as a Web Animation, so every button moves the same way whatever
 * transition classes it has. One listener on the document, so buttons added later get it
 * too. The blob takes the button's own text colour, so it suits light and dark buttons alike.
 * Large click areas (the film poster) opt out with the class .no-press. Styles: .press-ripple
 * in globals.css.
 */
const SELECTOR = 'button, [role="button"], summary, a.rounded-full, input[type="submit"]';

export function PressRipple() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function onPointerDown(event: PointerEvent) {
      if (event.button !== 0) return;
      const target = (event.target as Element | null)?.closest<HTMLElement>(SELECTOR);
      if (!target || target.classList.contains("no-press") || target.matches(":disabled")) return;

      const rect = target.getBoundingClientRect();
      const size = Math.hypot(rect.width, rect.height) * 2;

      // A clipping layer inside the button, so the blob follows its rounded shape.
      const layer = document.createElement("span");
      layer.className = "press-ripple";
      layer.setAttribute("aria-hidden", "true");
      const blob = document.createElement("span");
      blob.style.width = blob.style.height = `${size}px`;
      blob.style.left = `${event.clientX - rect.left - size / 2}px`;
      blob.style.top = `${event.clientY - rect.top - size / 2}px`;
      layer.appendChild(blob);

      if (getComputedStyle(target).position === "static") target.style.position = "relative";
      target.appendChild(layer);
      blob.addEventListener("animationend", () => layer.remove(), { once: true });

      // Shrink while held, spring back on release.
      const press = target.animate([{ scale: 1 }, { scale: 0.94 }], {
        duration: 140,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      });
      const release = () => {
        const current = getComputedStyle(target).scale;
        const from = current === "none" ? "1" : current;
        press.cancel();
        target.animate([{ scale: from }, { scale: 1.02 }, { scale: 1 }], {
          duration: 320,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        });
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
      };
      window.addEventListener("pointerup", release);
      window.addEventListener("pointercancel", release);
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return null;
}
