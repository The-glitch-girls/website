"use client";

import { useEffect } from "react";

/**
 * Motor de escenas con scroll.
 *
 * Cada sección con `data-scene` recibe `--p` (0 → 1) según cuánto se ha
 * recorrido mientras está fijada (sticky). Si el navegador soporta
 * `animation-timeline: view()`, el CSS calcula `--p` solo y aquí no se hace
 * nada más. Si no, este componente lo actualiza con un único
 * requestAnimationFrame: primero lee todas las posiciones y después escribe,
 * para no forzar layouts intercalados.
 *
 * Los elementos con `data-reveal` reciben la clase `is-in` al entrar en pantalla.
 * Con `prefers-reduced-motion: reduce` el CSS muestra todo estático.
 *
 * `?scrolljs` en la URL fuerza el modo JS para probarlo en Chrome.
 */
export default function ScrollScenes({ rootSelector = "[data-si-root]" }: { rootSelector?: string }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(rootSelector);
    if (!root) return;

    const cleanups: Array<() => void> = [];

    const reveals = root.querySelectorAll<HTMLElement>("[data-reveal]");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    reveals.forEach((el) => revealObserver.observe(el));
    cleanups.push(() => revealObserver.disconnect());

    const forceJs = new URLSearchParams(window.location.search).has("scrolljs");
    const cssTimeline =
      !forceJs && typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()");
    root.dataset.engine = cssTimeline ? "css" : "js";

    if (!cssTimeline) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
      const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-scene]"));
      const active = new Set<HTMLElement>();
      let frame = 0;

      const update = () => {
        frame = 0;
        if (reduce.matches) return;
        const vh = window.innerHeight;
        const values: Array<[HTMLElement, number]> = [];
        active.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const travel = rect.height - vh;
          const raw = travel > 0 ? -rect.top / travel : rect.top <= 0 ? 1 : 0;
          values.push([el, Math.min(1, Math.max(0, raw))]);
        });
        for (const [el, p] of values) el.style.setProperty("--p", p.toFixed(4));
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };

      const sceneObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const el = entry.target as HTMLElement;
            if (entry.isIntersecting) {
              active.add(el);
            } else {
              // Al salir, la escena queda en su estado inicial o final.
              const p = entry.boundingClientRect.top < 0 ? 1 : 0;
              el.style.setProperty("--p", String(p));
              active.delete(el);
            }
          }
          schedule();
        },
        { rootMargin: "50% 0px 50% 0px" },
      );
      scenes.forEach((el) => sceneObserver.observe(el));

      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      reduce.addEventListener("change", schedule);
      schedule();

      cleanups.push(() => {
        sceneObserver.disconnect();
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        reduce.removeEventListener("change", schedule);
        if (frame) cancelAnimationFrame(frame);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [rootSelector]);

  return null;
}
