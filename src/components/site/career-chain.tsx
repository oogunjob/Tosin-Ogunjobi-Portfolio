"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DATA } from "@/data/resume";
import { useSeen } from "./reveal";

/** Career milestones as a chain of 3D blocks. Pure CSS 3D, so each block is a real button. */
export function CareerChain() {
  const { ref, seen } = useSeen<HTMLElement>("0px 0px -20% 0px");
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(DATA.chain.length - 1);
  const block = DATA.chain[active];

  // On narrow screens, run along the chain to the newest block as it builds.
  useEffect(() => {
    const scroller = track.current?.parentElement;
    if (!seen || !scroller) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(
      () => scroller.scrollTo({ left: scroller.scrollWidth, behavior: reduce ? "auto" : "smooth" }),
      reduce ? 0 : 700
    );
    return () => clearTimeout(id);
  }, [seen]);

  const turn = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    const box = track.current.getBoundingClientRect();
    track.current.style.setProperty("--turn", ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
  };

  return (
    <section
      ref={ref}
      className={`chain ${seen ? "in" : ""}`}
      aria-label="Career timeline"
      onPointerMove={turn}
      onPointerLeave={() => track.current?.style.setProperty("--turn", "0")}
    >
      <div className="chain-scroll">
        <div className="chain-track" ref={track}>
          {DATA.chain.map((b, i) => (
            <button
              key={b.title}
              type="button"
              className="block"
              aria-pressed={i === active}
              aria-label={`${b.year}, ${b.title}`}
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            >
              <span className="drop">
                <span className="cube">
                  <span className="face front">
                    <Image className={"app" in b ? "app" : undefined} src={b.logo} alt="" width={96} height={96} />
                  </span>
                  <span className="face back" />
                  <span className="face right" />
                  <span className="face left" />
                  <span className="face top" />
                </span>
              </span>
              <span className="block-year">{b.year}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="chain-info" aria-live="polite">
        <div key={active} className="chain-swap">
          <strong>{block.title}</strong>
          <span>{block.detail}</span>
          <a className="lnk" href={block.href}>
            See details
          </a>
        </div>
      </div>
    </section>
  );
}
