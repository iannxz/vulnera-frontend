import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props { children: React.ReactNode; className?: string; delay?: number; }

/** MOTION: clip-path inset(0 0 100% 0) -> inset(0). expo.out 1.0s. */
const MaskReveal = ({ children, className, delay = 0 }: Props) => {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.set(el, { y: 32, opacity: 0 });
    const reveal = () => gsap.to(el, { y: 0, opacity: 1, duration: 1.0, delay, ease: "expo.out" });
    // If already in or above viewport on mount, animate immediately.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      reveal();
      return;
    }
    const st = ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: reveal });
    return () => { st.kill(); };
  }, [delay]);
  return <div ref={ref} className={cn("will-change-transform", className)}>{children}</div>;
};
export default MaskReveal;
