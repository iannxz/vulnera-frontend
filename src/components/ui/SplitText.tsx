import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface Props {
  text: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  /** word | char */
  split?: "word" | "char";
  delay?: number;
  stagger?: number;
  trigger?: "mount" | "scroll";
}

/** MOTION: each word/char wrapped in mask; y:110% -> 0 with stagger. power4.out 0.9s. */
const SplitText = ({ text, as = "span", className, split = "word", delay = 0, stagger = 0.05, trigger = "scroll" }: Props) => {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>("[data-split]");
    if (!targets.length) return;
    gsap.set(targets, { yPercent: 110 });
    const anim = () => gsap.to(targets, { yPercent: 0, duration: 0.9, ease: "power4.out", stagger, delay, overwrite: "auto" });
    let st: ScrollTrigger | undefined;
    if (trigger === "scroll") {
      st = ScrollTrigger.create({ trigger: el, start: "top 82%", once: true, onEnter: anim });
    } else {
      const id = window.setTimeout(anim, 50);
      return () => window.clearTimeout(id);
    }
    return () => { st?.kill(); };
  }, [text, delay, stagger, trigger]);

  const Tag = as as any;
  const tokens = split === "word" ? text.split(" ") : text.split("");
  return (
    <Tag ref={ref as any} className={cn("inline-block", className)}>
      {tokens.map((t, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <span data-split className="inline-block will-change-transform">
            {t}{split === "word" && i < tokens.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
};
export default SplitText;
