import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { copy } from "@/lib/copy";
import TechLabel from "@/features/home/components/TechLabel";
import MagneticButton from "@/features/home/components/MagneticButton";
import MaskReveal from "@/features/home/components/MaskReveal";
import HeroBackground from "@/features/home/components/HeroBackground";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import CoreFallback from "@/features/home/three/CoreFallback";
const CoreScene = lazy(() => import("@/features/home/three/CoreScene"));

/** MOTION:
 *  - Headline words reveal mask + y stagger 0.06 power4.out.
 *  - Core: scrub-driven scale and y on scroll.
 *  - Coordinates increment on RAF.
 */
const Hero = ({ start }: { start: boolean }) => {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const reduced = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const objectRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ lat: 0, lon: 0 });

  useEffect(() => {
    let id: number;
    const tick = () => {
      setCoords({ lat: Math.random() * 90, lon: Math.random() * 180 });
      id = window.setTimeout(tick, 600);
    };
    tick();
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (reduced || !objectRef.current) return;
    const st = ScrollTrigger.create({
      trigger: stage.current!,
      start: "top top",
      end: "bottom top",
      scrub: 1,
      animation: gsap.to(objectRef.current, { yPercent: 35, scale: 0.85, opacity: 0.4, ease: "none" }),
    });
    return () => { st.kill(); };
  }, [reduced]);

  return (
    <section ref={stage} id="top" className="relative min-h-screen w-full overflow-hidden">
      {/* Cybersecurity HUD background */}
      <HeroBackground />

      {/* Core object - behind content */}
      <div ref={objectRef} className="absolute inset-0 z-[1]">
        {isDesktop && !reduced ? (
          <Suspense fallback={<CoreFallback />}><CoreScene /></Suspense>
        ) : (
          <CoreFallback />
        )}
      </div>

      {/* Vignette to ensure text readability */}
      <div className="absolute inset-0 z-[2] pointer-events-none" style={{ background: "radial-gradient(ellipse at center, transparent 30%, hsl(var(--bg)/0.9) 75%)" }} />

      {/* Corner labels */}
      <div className="absolute top-24 left-6 md:left-10 z-10">
        <TechLabel>{copy.hero.eyebrow}</TechLabel>
      </div>
      <div className="absolute top-24 right-6 md:right-10 z-10 text-right">
        <TechLabel>LAT {coords.lat.toFixed(3)} / LON {coords.lon.toFixed(3)}</TechLabel>
      </div>

      {/* Headline content */}
      <div className="relative z-10 container mx-auto px-6 md:px-10 pt-40 md:pt-48 pb-32">
        <div className="max-w-5xl">
          <h1 className="font-display font-medium text-ink leading-[0.95] text-[14vw] md:text-[9.5vw] lg:text-[8.2rem] relative z-10">
            {copy.hero.headline.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <span
                  className="block animate-[heroLine_1s_cubic-bezier(0.16,1,0.3,1)_both]"
                  style={{ animationDelay: `${0.1 + i * 0.15}s` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <style>{`@keyframes heroLine { from { transform: translateY(110%); } to { transform: translateY(0); } }`}</style>
          <div className="mt-10 max-w-xl">
            <p className="text-ink-dim text-base md:text-lg leading-relaxed">{copy.hero.sub}</p>
          </div>
          <div className="mt-12 flex flex-wrap gap-4">
            <MagneticButton variant="solid" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              {copy.hero.ctaPrimary}
            </MagneticButton>
            <MagneticButton variant="ghost" onClick={() => document.getElementById("methodology")?.scrollIntoView({ behavior: "smooth" })}>
              {copy.hero.ctaSecondary}
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <TechLabel>SCROLL</TechLabel>
        <div className="h-10 w-px bg-line relative overflow-hidden">
          <span className="absolute top-0 left-0 h-3 w-px bg-accent animate-[scrollHint_2s_ease-in-out_infinite]" />
        </div>
      </div>
      <style>{`@keyframes scrollHint { 0%{ transform:translateY(-100%);} 100%{transform:translateY(40px);}}`}</style>
    </section>
  );
};
export default Hero;
