import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { copy } from "@/lib/copy";

/** MOTION:
 *  - Three lines reveal via clip-path inset, staggered.
 *  - Thin scan line crosses width.
 *  - Exit: panel splits vertically (top up / bottom down) revealing app.
 *  Total ~2.4s. Skipped if seen this session.
 */
const Preloader = ({ onDone }: { onDone: () => void }) => {
  const root = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const bot = useRef<HTMLDivElement>(null);
  const [skip] = useState(() => typeof window !== "undefined" && sessionStorage.getItem("vln_loaded") === "1");

  useEffect(() => {
    if (skip) { onDone(); return; }
    sessionStorage.setItem("vln_loaded", "1");
    const lines = root.current?.querySelectorAll("[data-line]");
    if (!lines) return;
    gsap.set(lines, { yPercent: 110 });

    const tl = gsap.timeline({
      onComplete: () => onDone(),
    });
    tl.to(lines, { yPercent: 0, duration: 0.7, ease: "power4.out", stagger: 0.18 }, 0.2)
      .to(lines, { yPercent: -110, duration: 0.5, ease: "power4.in", stagger: 0.05 }, "+=0.9")
      .to(top.current, { yPercent: -101, duration: 0.9, ease: "expo.inOut" }, "-=0.2")
      .to(bot.current, { yPercent: 101, duration: 0.9, ease: "expo.inOut" }, "<")
      .to(root.current, { autoAlpha: 0, duration: 0.01 });
  }, [onDone, skip]);

  if (skip) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100] pointer-events-none">
      <div ref={top} className="absolute top-0 left-0 right-0 h-1/2 bg-bg" />
      <div ref={bot} className="absolute bottom-0 left-0 right-0 h-1/2 bg-bg" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
        <div className="absolute top-10 left-10 right-10 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.3em] text-ink-dim">
          <span>VULNERA / SECURE_BOOT</span>
          <span>v1.0.0</span>
        </div>
        <div className="space-y-3 text-center max-w-3xl">
          {copy.preloader.map((l, i) => (
            <div key={i} className="overflow-hidden">
              <div data-line className={i === 0 ? "font-mono-tech text-[11px] uppercase tracking-[0.3em] text-accent" : "font-display text-2xl md:text-4xl text-ink"}>
                {l}
              </div>
            </div>
          ))}
        </div>
        <div className="absolute bottom-10 left-10 right-10 h-px bg-line overflow-hidden">
          <div className="h-full w-1/3 bg-accent animate-scan" />
        </div>
      </div>
    </div>
  );
};
export default Preloader;
