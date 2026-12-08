"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const interactiveSelector =
  'a, button, [role="button"], summary, [data-cursor="hover"]';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 30, mass: 0.45 });
  const ringY = useSpring(y, { stiffness: 320, damping: 30, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px)",
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    const root = document.documentElement;
    root.classList.add("has-cursor");
    setEnabled(true);

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const onOver = (event: Event) => {
      const target = event.target;
      if (target instanceof Element) {
        setHovering(Boolean(target.closest(interactiveSelector)));
      }
    };

    const onLeave = () => {
      x.set(-100);
      y.set(-100);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      root.classList.remove("has-cursor");
      setEnabled(false);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [x, y]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] hidden lg:block"
    >
      {/* Center point: gold fill with a dark charcoal outline so it stays
          legible on both the ivory paper and the burgundy panels. */}
      <motion.span
        className="absolute left-0 top-0 h-[7px] w-[7px] rounded-full bg-gold will-change-transform"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          boxShadow:
            "0 0 0 1.5px rgba(36,35,35,0.92), 0 0 12px 1px rgba(0,0,0,0.32)",
        }}
      />

      {/* Trailing reticle ring: gold stroke, dark outer outline and an ivory
          inner hairline create a double edge that never melts into a
          background of any colour. */}
      <motion.span
        className="absolute left-0 top-0 rounded-full border border-gold will-change-transform"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          boxShadow:
            "0 0 0 1px rgba(36,35,35,0.55), inset 0 0 0 1px rgba(243,239,231,0.55)",
        }}
        animate={{
          width: hovering ? 56 : 34,
          height: hovering ? 56 : 34,
          opacity: hovering ? 1 : 0.8,
          backgroundColor: hovering
            ? "rgba(182,154,104,0.14)"
            : "rgba(182,154,104,0)",
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
