import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props { front: React.ReactNode; back: React.ReactNode; className?: string; }

/** MOTION: rotateY 0<->180 on hover; preserve-3d, perspective parent. power2.inOut 0.7s. */
const FlipCard = ({ front, back, className }: Props) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const enter = () => gsap.to(ref.current, { rotateY: 180, duration: 0.7, ease: "power2.inOut" });
  const leave = () => gsap.to(ref.current, { rotateY: 0, duration: 0.7, ease: "power2.inOut" });

  return (
    <div className={cn("perspective-1200", className)}>
      <div
        ref={ref}
        onPointerEnter={enter}
        onPointerLeave={leave}
        className="relative h-full w-full preserve-3d transition-transform"
      >
        <div className="absolute inset-0 backface-hidden">{front}</div>
        <div className="absolute inset-0 backface-hidden" style={{ transform: "rotateY(180deg)" }}>{back}</div>
      </div>
    </div>
  );
};
export default FlipCard;
