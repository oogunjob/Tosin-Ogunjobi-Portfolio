"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Vertical line down the page that fills as you scroll. */
export function Spine() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <div className="rail" aria-hidden="true">
      <motion.div className="rail-fill" style={{ scaleY }} />
    </div>
  );
}
