"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll choreography for the home page. It only ever animates from a hidden
 * state to the element's own resting state, and the hidden state is set only
 * here, so with scripting off or under reduced motion every element is simply
 * where it belongs. Transform and opacity only.
 */
export function ScrollMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ease = "power3.out";

      // Section heads rise in once as they enter.
      gsap.utils.toArray<HTMLElement>(".section-head").forEach((head) => {
        gsap.from(head, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease,
          scrollTrigger: { trigger: head, start: "top 88%", once: true },
        });
      });

      // Release rows arrive one after another, like a schedule filling in.
      gsap.set(".release", { y: 32, opacity: 0 });
      ScrollTrigger.batch(".release", {
        start: "top 90%",
        once: true,
        onEnter: (rows) => gsap.to(rows, { y: 0, opacity: 1, duration: 0.6, ease, stagger: 0.08, overwrite: true }),
      });

      // Origin cards rise in together, a beat apart.
      gsap.set(".origin", { y: 40, opacity: 0 });
      ScrollTrigger.batch(".origin", {
        start: "top 88%",
        once: true,
        onEnter: (cards) => gsap.to(cards, { y: 0, opacity: 1, duration: 0.7, ease, stagger: 0.12, overwrite: true }),
      });

      // The install panel and the closing statement.
      gsap.utils.toArray<HTMLElement>(".install, .footer__statement").forEach((el) => {
        gsap.from(el, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // The CRT drifts up and eases back a touch as the hero scrolls away,
      // tied to the scroll position so it can be reversed at any point.
      gsap.to(".crt__screen", {
        y: -36,
        scale: 0.97,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 },
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}
