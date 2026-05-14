import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props { children: React.ReactNode; className?: string; }

/** MOTION: rotateX/Y -8..8deg following pointer; glow opacity 0->1. power3.out 0.4s. */
const TiltCard = ({ children, className }: Props) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const glow = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * 8;
    const ry = (px - 0.5) * 10;
    gsap.to(el, { rotateX: rx, rotateY: ry, duration: 0.5, ease: "power3.out", transformPerspective: 900 });
    if (glow.current) {
      glow.current.style.background = `radial-gradient(240px circle at ${px*100}% ${py*100}%, hsl(var(--accent)/0.22), transparent 70%)`;
      gsap.to(glow.current, { opacity: 1, duration: 0.3 });
    }
  };
  const onLeave = () => {
    gsap.to(ref.current, { rotateX: 0, rotateY: 0, duration: 0.7, ease: "power3.out" });
    if (glow.current) gsap.to(glow.current, { opacity: 0, duration: 0.4 });
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn("group relative border border-line bg-surface/60 backdrop-blur-sm transition-colors hover:border-accent/60 will-change-transform preserve-3d", className)}
    >
      <div ref={glow} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity" />
      <div className="relative" style={{ transform: "translateZ(20px)" }}>{children}</div>
    </div>
  );
};
export default TiltCard;
