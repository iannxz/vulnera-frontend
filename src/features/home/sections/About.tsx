import { copy } from "@/lib/copy";
import TechLabel from "@/features/home/components/TechLabel";
import MaskReveal from "@/features/home/components/MaskReveal";

const About = () => (
  <section id="about" className="relative py-32 md:py-48 border-t border-line">
    <div className="container mx-auto px-6 md:px-10 grid grid-cols-12 gap-6">
      <div className="col-span-12 md:col-span-1">
        <TechLabel>{copy.about.label}</TechLabel>
      </div>
      <div className="col-span-12 md:col-span-6 md:col-start-3">
        <MaskReveal>
          <h2 className="font-display text-ink text-4xl md:text-6xl leading-[1.05]">{copy.about.title}</h2>
        </MaskReveal>
        <MaskReveal delay={0.15}>
          <p className="text-ink-dim mt-8 text-lg leading-relaxed max-w-lg">{copy.about.body}</p>
        </MaskReveal>
      </div>
      <div className="col-span-12 md:col-span-3 md:col-start-10 mt-12 md:mt-0 space-y-6">
        {copy.about.stats.map((s, i) => (
          <MaskReveal key={s.k} delay={i * 0.08}>
            <div className="border-t border-line pt-3">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-ink-dim">{s.k}</div>
              <div className="font-display text-3xl text-ink mt-1">{s.v}</div>
            </div>
          </MaskReveal>
        ))}
      </div>
    </div>
  </section>
);
export default About;
