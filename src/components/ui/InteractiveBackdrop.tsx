"use client";

import { useEffect, useState } from "react";

type Ripple = {
  id: number;
  x: number;
  y: number;
};

export default function InteractiveBackdrop() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    let frame = 0;

    function setPointer(x: number, y: number) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--pointer-x", `${x}px`);
        document.documentElement.style.setProperty("--pointer-y", `${y}px`);
        document.documentElement.style.setProperty(
          "--pointer-x-pct",
          `${(x / window.innerWidth - 0.5) * 2}`,
        );
        document.documentElement.style.setProperty(
          "--pointer-y-pct",
          `${(y / window.innerHeight - 0.5) * 2}`,
        );
      });
    }

    function handleMove(event: PointerEvent) {
      setPointer(event.clientX, event.clientY);
    }

    function handleDown(event: PointerEvent) {
      const id = Date.now();
      setRipples((current) => [
        ...current.slice(-3),
        { id, x: event.clientX, y: event.clientY },
      ]);
      window.setTimeout(() => {
        setRipples((current) => current.filter((ripple) => ripple.id !== id));
      }, 900);
    }

    setPointer(window.innerWidth * 0.62, window.innerHeight * 0.22);
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
    };
  }, []);

  return (
    <div className="interactive-backdrop" aria-hidden="true">
      <div className="interactive-backdrop__grid" />
      <div className="interactive-backdrop__cursor" />
      <div className="interactive-backdrop__orb interactive-backdrop__orb--one" />
      <div className="interactive-backdrop__orb interactive-backdrop__orb--two" />
      <div className="interactive-backdrop__scan" />
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="interactive-backdrop__ripple"
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
    </div>
  );
}
