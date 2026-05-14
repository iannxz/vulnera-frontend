import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { copy } from "@/lib/copy";
import TechLabel from "@/features/home/components/TechLabel";
import MaskReveal from "@/features/home/components/MaskReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/** MOTION:
 *  Desktop: pin + horizontal translate of the rail; SVG line strokeDashoffset animates with scroll.
 *  Mobile / reduced: vertical stacked timeline.
 */
const Methodology = () => {
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  useEffect(() => {
    if (reduced || !isDesktop || !rail.current || !root.current) return;
    const ctx = gsap.context(() => {
      const distance = rail.current!.scrollWidth - window.innerWidth + 80;
      gsap.to(rail.current, {
        x: -distance,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          pin: true,
          scrub: 1,
          end: () => `+=${distance}`,
          invalidateOnRefresh: true,
        },
      });

      // line draw
      const line = root.current!.querySelector("[data-line]") as SVGPathElement;
      if (line) {
        const len = line.getTotalLength();
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(line, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            scrub: 1,
            start: "top top",
            end: () => `+=${distance}`,
          },
        });
      }
    }, root);
    return () => ctx.revert();
  }, [reduced, isDesktop]);

  return (
    <section id="methodology" ref={root} className="relative border-t border-line overflow-hidden">
      <div className="container mx-auto px-6 md:px-10 pt-32 pb-12">
        <TechLabel>{copy.methodology.label}</TechLabel>
        <div className="mt-4 flex items-end justify-between flex-wrap gap-6">
          <MaskReveal>
            <h2 className="font-display text-ink text-5xl md:text-7xl leading-[0.95]">{copy.methodology.title}</h2>
          </MaskReveal>
          <p className="text-ink-dim max-w-sm">{copy.methodology.sub}</p>
        </div>
      </div>

      {isDesktop && !reduced ? (
        <div className="relative h-[80vh] w-full">
          <svg className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-24 w-full" viewBox="0 0 1600 100" preserveAspectRatio="none">
            <path data-line d="M0 50 L1600 50" stroke="hsl(var(--accent))" strokeWidth="1" fill="none" />
          </svg>
          <div ref={rail} className="absolute top-1/2 -translate-y-1/2 left-10 flex items-stretch gap-10 will-change-transform">
            {copy.methodology.steps.map((s) => (
              <div key={s.code} className="w-[420px] shrink-0 border border-line bg-surface/60 backdrop-blur-sm p-8">
                <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.3em] text-ink-dim">
                  <span className="text-accent">{s.code}</span>
                  <span>STAGE</span>
                </div>
                <h3 className="font-display text-4xl text-ink mt-6">{s.k}</h3>
                <p className="text-ink-dim mt-4 leading-relaxed">{s.body}</p>
              </div>
            ))}
            <div className="w-[40vw] shrink-0" />
          </div>
        </div>
      ) : (
        <div className="container mx-auto px-6 pb-32 space-y-px bg-line">
          {copy.methodology.steps.map((s) => (
            <div key={s.code} className="bg-bg p-6 flex gap-6">
              <div className="font-mono-tech text-accent">{s.code}</div>
              <div>
                <h3 className="font-display text-2xl text-ink">{s.k}</h3>
                <p className="text-ink-dim mt-2">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
export default Methodology;
