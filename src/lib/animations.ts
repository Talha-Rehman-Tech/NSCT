import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * GSAP Animation Utilities for NSCT Pulse
 * High-performance, production-grade animations matching the official video interaction.
 */

export function animateHero(containerRef: React.RefObject<HTMLElement>) {
  if (!containerRef.current) return;

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // 1. Badge entrance
    tl.from(".hero-badge", {
      opacity: 0,
      y: -18,
      duration: 0.6,
    })
      // 2. Main title reveal with slight upward spring
      .from(
        ".hero-title",
        {
          opacity: 0,
          y: 32,
          duration: 0.8,
        },
        "-=0.3"
      )
      // 3. Subtitle description
      .from(
        ".hero-desc",
        {
          opacity: 0,
          y: 20,
          duration: 0.6,
        },
        "-=0.4"
      )
      // 4. Dual CTA buttons
      .from(
        ".hero-cta",
        {
          opacity: 0,
          scale: 0.94,
          stagger: 0.1,
          duration: 0.5,
        },
        "-=0.3"
      )
      // 5. 4 Metric stat counters
      .from(
        ".hero-metric",
        {
          opacity: 0,
          y: 16,
          stagger: 0.08,
          duration: 0.5,
        },
        "-=0.2"
      )
      // 6. Right-column Layered Hero Cards (Background Weightage card + Foreground Quiz card)
      .from(
        ".hero-bg-card",
        {
          opacity: 0,
          y: 40,
          scale: 0.95,
          duration: 0.8,
          ease: "back.out(1.2)",
        },
        "-=0.5"
      )
      .from(
        ".hero-quiz-card",
        {
          opacity: 0,
          y: 50,
          scale: 0.96,
          duration: 0.9,
          ease: "back.out(1.4)",
        },
        "-=0.6"
      );
  }, containerRef);

  return () => ctx.revert();
}

/**
 * Subtle floating idle animation for layered background cards
 */
export function animateFloating(target: HTMLElement | string) {
  return gsap.to(target, {
    y: "-=8",
    rotation: "+=0.5",
    duration: 3.2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });
}

/**
 * Option selection micro-interaction on Quiz options
 */
export function animateOptionClick(element: HTMLElement) {
  gsap.fromTo(
    element,
    { scale: 0.97 },
    { scale: 1, duration: 0.3, ease: "back.out(2.5)" }
  );
}

/**
 * Staggered card entrance for sections (Value Cards, Ten Areas, Three Steps, etc.)
 * Uses fromTo with clearProps: "all" so elements are guaranteed to remain 100% visible
 */
export function animateCardStagger(containerRef: React.RefObject<HTMLElement>, selector: string) {
  if (!containerRef.current || typeof window === "undefined") return;

  const ctx = gsap.context(() => {
    const elements = containerRef.current?.querySelectorAll(selector);
    if (!elements || elements.length === 0) return;

    // Use gentle fromTo with clearProps: "all" so elements are guaranteed 100% visible
    gsap.fromTo(
      elements,
      { opacity: 0.1, y: 16 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.06,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "all",
      }
    );
  }, containerRef);

  return () => ctx.revert();
}

/**
 * Speedometer needle sweep animation
 */
export function animateSpeedometerNeedle(needleElement: HTMLElement) {
  return gsap.to(needleElement, {
    rotation: 65,
    transformOrigin: "bottom center",
    duration: 2.2,
    ease: "power2.inOut",
    repeat: -1,
    yoyo: true,
  });
}

/**
 * Smooth transition for subject detail panel when selecting a new subject
 */
export function animateSubjectTransition(element: HTMLElement) {
  gsap.fromTo(
    element,
    { opacity: 0.4, y: 12, scale: 0.99 },
    { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power2.out" }
  );
}
