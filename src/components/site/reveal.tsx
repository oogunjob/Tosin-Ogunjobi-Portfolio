"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** True once the element has scrolled into view. Never flips back. */
export function useSeen<T extends HTMLElement>(rootMargin = "0px 0px -12% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Also reveal anything already scrolled past (deep links, restored scroll).
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return { ref, seen };
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { ref, seen } = useSeen<HTMLDivElement>();
  return (
    <div ref={ref} className={`rv ${seen ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  id,
  title,
  tag,
  children,
}: {
  id: string;
  title: string;
  tag?: string;
  children: ReactNode;
}) {
  const { ref, seen } = useSeen<HTMLElement>("0px 0px -35% 0px");
  return (
    <section ref={ref} id={id} className={`sec ${seen ? "live" : ""}`}>
      <div className="sec-head">
        <h2>{title}</h2>
        {tag && <span className="tag">{tag}</span>}
      </div>
      {children}
    </section>
  );
}
