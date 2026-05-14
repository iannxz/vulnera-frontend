import { copy } from "@/lib/copy";
import TechLabel from "@/features/home/components/TechLabel";
import TiltCard from "@/features/home/components/TiltCard";
import ServiceGlyph from "@/features/home/three/ServiceGlyph";
import MaskReveal from "@/features/home/components/MaskReveal";

const Services = () => (
  <section id="services" className="relative py-32 md:py-48 border-t border-line">
    <div className="container mx-auto px-6 md:px-10">
      <div className="flex items-end justify-between flex-wrap gap-6">
        <div>
          <TechLabel>{copy.services.label}</TechLabel>
          <MaskReveal>
            <h2 className="font-display text-ink text-5xl md:text-7xl mt-4 leading-[0.95]">{copy.services.title}</h2>
          </MaskReveal>
        </div>
        <TechLabel>06 DOMAINS</TechLabel>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-line">
        {copy.services.items.map((s, i) => (
          <TiltCard key={s.id} className="bg-bg p-8 min-h-[320px] flex flex-col">
            <div className="flex items-start justify-between">
              <ServiceGlyph id={s.id} />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.3em] text-ink-dim">[{s.id}_0{i + 1}]</span>
            </div>
            <h3 className="font-display text-2xl text-ink mt-8">{s.title}</h3>
            <p className="text-ink-dim mt-2 text-sm">{s.line}</p>
            <ul className="mt-6 space-y-2 font-mono-tech text-[11px] text-ink-dim/90">
              {s.bullets.map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-accent">›</span><span>{b}</span>
                </li>
              ))}
            </ul>
          </TiltCard>
        ))}
      </div>
    </div>
  </section>
);
export default Services;
