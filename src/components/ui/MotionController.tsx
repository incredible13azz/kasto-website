"use client";

import { useEffect } from "react";

const SELECTOR = [
  "section",
  ".group",
  "article",
  "[data-motion]",
].join(",");

export default function MotionController() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) return;

    const nodes = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    nodes.forEach((node) => {
      if (!node.dataset.motionReady) {
        node.dataset.motionReady = "true";
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.inView = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.08,
      },
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  return null;
}
