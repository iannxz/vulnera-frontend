import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "ghost";
}

/** MOTION: pointer-driven translate(x,y) lerp + label slight follow. power3.out 0.4s. */
const MagneticButton = ({ children, className, variant = "solid", ...rest }: Props) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    gsap.to(el, { x: x * 0.2, y: y * 0.3, duration: 0.4, ease: "power3.out" });
    gsap.to(labelRef.current, { x: x * 0.1, y: y * 0.15, duration: 0.4, ease: "power3.out" });
  };
  const onLeave = () => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" });
    gsap.to(labelRef.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" });
  };

  const base = "relative inline-flex items-center gap-3 px-7 py-[14px] font-mono-tech text-[11px] uppercase tracking-[0.25em] will-change-transform transition-all duration-300 group";
  const styles = variant === "solid"
    ? "bg-accent/90 text-white border border-accent/60 hover:bg-accent hover:border-accent hover:shadow-[0_0_28px_-4px_hsl(268_83%_62%/0.4),inset_0_1px_0_hsl(0_0%_100%/0.08)]"
    : "border border-white/[0.12] text-ink-dim hover:text-ink hover:border-accent/50 hover:bg-accent/[0.04] hover:shadow-[0_0_20px_-6px_hsl(268_83%_62%/0.15)]";

  return (
    <button
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn(base, styles, className)}
      {...rest}
    >
      <span ref={labelRef} className="inline-flex items-center gap-3">
        <span className={cn(
          "h-1.5 w-1.5 transition-all duration-300",
          variant === "solid"
            ? "bg-white/80 group-hover:bg-white"
            : "bg-accent/50 group-hover:bg-accent"
        )} />
        {children}
      </span>
    </button>
  );
};
export default MagneticButton;
