import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * GSAP Animation Utilities for NSCT Pulse
 */

export function animateHero(containerRef: React.RefObject<HTMLElement>) {
  if (!containerRef.current) return;
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".hero-badge", {
      opacity: 0,
      y: -20,
      duration: 0.6,
    })
      .from(
        ".hero-title",
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
        },
        "-=0.3"
      )
      .from(
        ".hero-desc",
        {
          opacity: 0,
          y: 20,
          duration: 0.6,
        },
        "-=0.4"
      )
      .from(
        ".hero-cta",
        {
          opacity: 0,
          scale: 0.95,
          stagger: 0.12,
          duration: 0.5,
        },
        "-=0.3"
      )
      .from(
        ".hero-metric",
        {
          opacity: 0,
          y: 15,
          stagger: 0.1,
          duration: 0.5,
        },
        "-=0.2"
      )
      .from(
        ".hero-widget",
        {
          opacity: 0,
          x: 40,
          duration: 0.9,
          ease: "back.out(1.4)",
        },
        "-=0.6"
      );
  }, containerRef);

  return () => ctx.revert();
}

export function animatePulseGlow(target: string | HTMLElement) {
  return gsap.to(target, {
    scale: 1.05,
    opacity: 0.85,
    repeat: -1,
    yoyo: true,
    duration: 1.8,
    ease: "sine.inOut",
  });
}

export function animateOptionClick(element: HTMLElement) {
  gsap.fromTo(
    element,
    { scale: 0.98 },
    { scale: 1, duration: 0.25, ease: "back.out(2)" }
  );
}

export function animateCardStagger(containerRef: React.RefObject<HTMLElement>, selector: string) {
  if (!containerRef.current) return;
  const ctx = gsap.context(() => {
    gsap.from(selector, {
      opacity: 0,
      y: 25,
      stagger: 0.1,
      duration: 0.6,
      ease: "power2.out",
    });
  }, containerRef);

  return () => ctx.revert();
}
