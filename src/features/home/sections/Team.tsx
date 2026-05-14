import { copy } from "@/lib/copy";
import TechLabel from "@/features/home/components/TechLabel";
import FlipCard from "@/features/home/components/FlipCard";
import MaskReveal from "@/features/home/components/MaskReveal";

const Portrait = ({ seed }: { seed: number }) => (
  <div className="absolute inset-0 overflow-hidden">
    <div
      className="absolute inset-0"
      style={{
        background: `radial-gradient(circle at ${30 + (seed % 3) * 20}% ${30 + (seed % 5) * 10}%, hsl(var(--accent)/0.55), transparent 60%), linear-gradient(135deg, hsl(var(--surface)) 0%, hsl(var(--bg)) 100%)`,
      }}
    />
    <svg className="absolute inset-0 h-full w-full opacity-40" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id={`g${seed}`} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="0.6" cy="0.6" r="0.6" fill="hsl(var(--ink-dim))" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#g${seed})`} />
    </svg>
  </div>
);

const Team = () => (
  <section id="team" className="relative py-32 md:py-48 border-t border-line">
    <div className="container mx-auto px-6 md:px-10">
      <div className="flex items-end justify-between flex-wrap gap-6">
        <div>
          <TechLabel>{copy.team.label}</TechLabel>
          <MaskReveal>
            <h2 className="font-display text-ink text-5xl md:text-7xl mt-4 leading-[0.95]">{copy.team.title}</h2>
          </MaskReveal>
        </div>
        <p className="text-ink-dim max-w-xs">{copy.team.sub}</p>
      </div>

      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {copy.team.members.map((m, i) => (
          <div key={m.code} className="aspect-[3/4]">
            <FlipCard
              className="h-full w-full"
              front={
                <div className="relative h-full w-full border border-line bg-surface overflow-hidden">
                  <Portrait seed={i + 1} />
                  <div className="absolute inset-0 flex flex-col justify-between p-5">
                    <div className="flex justify-between font-mono-tech text-[10px] uppercase tracking-[0.25em] text-ink-dim">
                      <span>{m.code}</span><span>0{i + 1}</span>
                    </div>
                    <div>
                      <div className="font-display text-2xl text-ink">{m.handle}</div>
                      <div className="font-mono-tech text-[11px] text-ink-dim mt-1">{m.role}</div>
                    </div>
                  </div>
                </div>
              }
              back={
                <div className="relative h-full w-full border border-accent/60 bg-bg p-5 flex flex-col justify-between glow-accent">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-accent">{m.code} / {m.years}</div>
                    <div className="font-display text-xl text-ink mt-3">{m.role}</div>
                    <p className="text-ink-dim text-sm mt-3 leading-relaxed">{m.focus}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="font-mono-tech text-[10px] text-ink-dim">/ CERTS</div>
                    <div className="flex flex-wrap gap-1">
                      {m.certs.map((c) => (
                        <span key={c} className="font-mono-tech text-[10px] border border-line px-2 py-0.5 text-ink">{c}</span>
                      ))}
                    </div>
                  </div>
                </div>
              }
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default Team;
