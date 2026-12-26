"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { DATA } from "@/data/resume";
import { Clock } from "./clock";

const LINES = DATA.name.split(" ");
const REACH = 240; // px around the cursor that affects the letters

export function Hero() {
  const root = useRef<HTMLElement>(null);

  // Letters near the cursor get heavier and wider; the photo leans toward it.
  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLElement>(".ch"));
    let frame = 0;

    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect();
        el.style.setProperty("--px", ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
        el.style.setProperty("--py", ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
        // Read every position first, then write, to avoid layout thrash.
        const near = letters.map((l) => {
          const r = l.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
          return Math.max(0, 1 - d / REACH);
        });
        letters.forEach((l, i) => l.style.setProperty("--near", near[i].toFixed(3)));
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
      letters.forEach((l) => l.style.setProperty("--near", "0"));
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  let index = 0;
  return (
    <section className="hero" ref={root}>
      <div className="hero-grid">
        <div>
          <p className="hero-kicker">
            <span className="dot" />
            Shipping at Microsoft, building Bitcoin software after hours
          </p>
          <h1 className="name" aria-label={DATA.name}>
            {LINES.map((line) => (
              <span className="ln" key={line} aria-hidden="true">
                {line.split("").map((c) => (
                  <span className="ch" key={index} style={{ "--i": index++ } as React.CSSProperties}>
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="lede">
            I build backend services, APIs, and mobile products that hold up in production. At Microsoft I&apos;ve worked
            on features used by millions of people. On my own time I build Bitcoin apps in the open.
          </p>
        </div>
        <div className="shot">
          <Image src={DATA.avatarUrl} alt={DATA.name} width={760} height={760} sizes="300px" priority />
        </div>
      </div>
      <dl className="meta">
        <div><dt>Role</dt><dd>Software Engineer, Microsoft</dd></div>
        <div><dt>Based in</dt><dd>Seattle, Washington</dd></div>
        <div><dt>Local time</dt><dd><Clock /></dd></div>
        <div><dt>Focus</dt><dd>{DATA.focus}</dd></div>
      </dl>
    </section>
  );
}
