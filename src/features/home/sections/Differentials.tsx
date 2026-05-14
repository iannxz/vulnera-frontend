import { copy } from "@/lib/copy";
import TechLabel from "@/features/home/components/TechLabel";
import SplitText from "@/components/ui/SplitText";

/** MOTION: each phrase reveals word-by-word on scroll. */
const Differentials = () => (
  <section className="relative py-32 md:py-48 border-t border-line">
    <div className="container mx-auto px-6 md:px-10">
      <TechLabel>{copy.differentials.label}</TechLabel>
      <div className="mt-12 divide-y divide-line">
        {copy.differentials.items.map((line, i) => (
          <div key={i} className="py-10 md:py-14 grid grid-cols-12 gap-6 items-baseline">
            <div className="col-span-2 md:col-span-1 font-mono-tech text-xs text-accent">0{i + 1}</div>
            <h3 className="col-span-10 md:col-span-11 font-display text-ink text-4xl md:text-7xl leading-[1.02]">
              <SplitText text={line} stagger={0.04} />
            </h3>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default Differentials;
