import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { copy } from "@/lib/copy";
import TechLabel from "@/features/home/components/TechLabel";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/** MOTION:
 *  - Pinned section, end +=400%, scrub:1.
 *  - 4 step "labels" on a single timeline; bg color, central polygon morph (rotation/scale/stroke), text crossfade.
 *  - Fragment lines burst at step 2; mono log columns at step 3; consolidate at step 4.
 *  - Mobile / reduced: stacked sequential reveal.
 */
const Scrollytelling = () => {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  useEffect(() => {
    if (reduced || !isDesktop) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=400%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
      const dots = gsap.utils.toArray<HTMLElement>("[data-dot]");
      const polygon = root.current!.querySelector("[data-poly]") as SVGPolygonElement;

      // Resolve actual HSL color strings (comma form) — GSAP cannot tween CSS var() and prefers commas.
      const toHsl = (cssVar: string) => {
        const raw = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
        const parts = raw.split(/\s+/);
        return parts.length === 3 ? `hsl(${parts[0]}, ${parts[1]}, ${parts[2]})` : raw;
      };
      const accentColor = toHsl("--accent");
      const lineColor = toHsl("--line");
      const fragments = gsap.utils.toArray<SVGLineElement>("[data-frag]");
      const logs = gsap.utils.toArray<HTMLElement>("[data-log]");
      const bg = root.current!.querySelector("[data-bg]") as HTMLElement;

      // hide all but first
      steps.forEach((s, i) => gsap.set(s, { autoAlpha: i === 0 ? 1 : 0, y: i === 0 ? 0 : 40 }));
      gsap.set(dots[0], { backgroundColor: accentColor });
      gsap.set(fragments, { opacity: 0, scale: 0.6, transformOrigin: "0 0" });
      gsap.set(logs, { autoAlpha: 0, x: -10 });

      const transitionTo = (idx: number, label: string) => {
        tl.addLabel(label);
        steps.forEach((s, i) => {
          tl.to(s, { autoAlpha: i === idx ? 1 : 0, y: i === idx ? 0 : (i < idx ? -40 : 40), duration: 1, ease: "power2.inOut" }, label);
        });
        dots.forEach((d, i) => {
          tl.to(d, { backgroundColor: i <= idx ? accentColor : lineColor, duration: 0.6 }, label);
        });
      };

      // step 1 -> 2
      transitionTo(1, "s2");
      tl.to(bg, { backgroundColor: "hsl(0, 0%, 6%)", duration: 1 }, "s2")
        .to(polygon, { rotate: 35, scale: 0.85, transformOrigin: "50% 50%", duration: 1.2, ease: "power2.inOut" }, "s2")
        .to(fragments, { opacity: 1, duration: 0.8, stagger: 0.04 }, "s2");

      // step 2 -> 3
      transitionTo(2, "s3");
      tl.to(polygon, { rotate: 70, scale: 0.7, duration: 1.2 }, "s3")
        .to(fragments, { opacity: 0.4, duration: 0.6 }, "s3")
        .to(logs, { autoAlpha: 1, x: 0, duration: 0.8, stagger: 0.06 }, "s3");

      // step 3 -> 4
      transitionTo(3, "s4");
      tl.to(bg, { backgroundColor: "hsl(0, 0%, 4%)", duration: 1 }, "s4")
        .to(polygon, { rotate: 0, scale: 1, stroke: accentColor, duration: 1.2, ease: "power2.inOut" }, "s4")
        .to(fragments, { opacity: 0, duration: 0.8 }, "s4")
        .to(logs, { autoAlpha: 0.3, duration: 0.6 }, "s4");

      tl.to({}, { duration: 1 });
    }, root);
    return () => ctx.revert();
  }, [reduced, isDesktop]);

  // Mobile / reduced: simple stacked render
  if (!isDesktop || reduced) {
    return (
      <section id="operation" className="relative py-32 px-6 border-t border-line">
        <TechLabel>{copy.scrollytelling.label}</TechLabel>
        <div className="mt-10 space-y-16">
          {copy.scrollytelling.steps.map((s) => (
            <div key={s.n} className="border-l border-line pl-6">
              <div className="font-mono-tech text-xs text-accent">{s.n} / {s.state}</div>
              <h3 className="font-display text-3xl text-ink mt-2">{s.title}</h3>
              <p className="text-ink-dim mt-3 max-w-md">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  const steps = copy.scrollytelling.steps;
  return (
    <section id="operation" ref={root} className="relative h-screen w-full overflow-hidden border-t border-line">
      <div data-bg className="absolute inset-0 bg-bg transition-colors" />
      <div className="absolute top-8 left-8 right-8 flex items-center justify-between z-10">
        <TechLabel>{copy.scrollytelling.label}</TechLabel>
        <TechLabel>SCENE 03 / 09</TechLabel>
      </div>

      {/* progress dots */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 z-10">
        {steps.map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="font-mono-tech text-[10px] text-ink-dim w-6 text-right">0{i + 1}</span>
            <span data-dot className="h-1.5 w-1.5 rounded-full bg-line transition-colors" />
          </div>
        ))}
      </div>

      <div className="relative h-full w-full grid grid-cols-2 items-center container mx-auto px-10">
        {/* Text column */}
        <div className="relative h-[60vh]">
          {steps.map((s, i) => (
            <div key={s.n} data-step className="absolute inset-0 flex flex-col justify-center">
              <div className="font-mono-tech text-xs text-accent uppercase tracking-[0.3em]">{s.n} / {s.state}</div>
              <h3 className="font-display text-6xl xl:text-7xl text-ink mt-4 leading-[0.95]">{s.title}</h3>
              <p className="text-ink-dim mt-6 max-w-md text-lg leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        {/* Visual column */}
        <div className="relative h-[60vh] flex items-center justify-center">
          {/* logs */}
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 space-y-1 font-mono-tech text-[10px] text-ink-dim/70">
            {["GET /api/v1/users 200", "POST /auth/refresh 401", "GET /admin 302", "PATCH /accounts/{id} 204", "POST /upload 500"].map((l, i) => (
              <div key={i} data-log className="whitespace-nowrap"><span className="text-accent">›</span> {l}</div>
            ))}
          </div>
          <svg viewBox="-100 -100 200 200" className="h-[60vh] w-[60vh] max-h-[520px] max-w-[520px]">
            <polygon
              data-poly
              points="0,-90 78,-45 78,45 0,90 -78,45 -78,-45"
              fill="none"
              stroke="hsl(var(--ink-dim))"
              strokeWidth="0.6"
            />
            {/* fragment lines */}
            {Array.from({ length: 14 }).map((_, i) => {
              const a = (i / 14) * Math.PI * 2;
              return (
                <line
                  key={i}
                  data-frag
                  x1={Math.cos(a) * 30}
                  y1={Math.sin(a) * 30}
                  x2={Math.cos(a) * 90}
                  y2={Math.sin(a) * 90}
                  stroke="hsl(var(--accent))"
                  strokeWidth="0.4"
                  strokeDasharray="2 3"
                />
              );
            })}
            <circle cx="0" cy="0" r="14" fill="hsl(var(--accent))" />
            <circle cx="0" cy="0" r="22" fill="none" stroke="hsl(var(--accent-glow))" strokeWidth="0.4" strokeDasharray="2 4" />
          </svg>
        </div>
      </div>
    </section>
  );
};
export default Scrollytelling;
