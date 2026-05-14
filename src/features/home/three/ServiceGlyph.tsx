interface Props { id: string; }
/** MOTION: SVG paths animate strokeDashoffset on hover via parent group-hover. */
const ServiceGlyph = ({ id }: Props) => {
  const common = "stroke-ink-dim group-hover:stroke-accent transition-colors duration-500";
  const path = "transition-[stroke-dashoffset] duration-[1200ms] ease-out [stroke-dasharray:200] [stroke-dashoffset:200] group-hover:[stroke-dashoffset:0]";
  return (
    <svg viewBox="0 0 80 80" className="h-14 w-14" fill="none" strokeWidth="1.2">
      {id === "WEB" && (<>
        <rect x="8" y="14" width="64" height="52" className={`${common} ${path}`} />
        <line x1="8" y1="26" x2="72" y2="26" className={`${common} ${path}`} />
        <circle cx="14" cy="20" r="1.4" className={common} fill="currentColor" />
        <circle cx="20" cy="20" r="1.4" className={common} fill="currentColor" />
      </>)}
      {id === "MOB" && (<>
        <rect x="24" y="8" width="32" height="64" rx="4" className={`${common} ${path}`} />
        <line x1="34" y1="64" x2="46" y2="64" className={common} />
        <line x1="28" y1="14" x2="52" y2="14" className={`${common} ${path}`} />
      </>)}
      {id === "API" && (<>
        <circle cx="40" cy="40" r="22" className={`${common} ${path}`} />
        <line x1="18" y1="40" x2="62" y2="40" className={`${common} ${path}`} />
        <line x1="40" y1="18" x2="40" y2="62" className={`${common} ${path}`} />
        <ellipse cx="40" cy="40" rx="22" ry="9" className={common} />
      </>)}
      {id === "CLD" && (<>
        <path d="M22 50 Q12 50 12 40 Q12 30 24 30 Q26 18 40 18 Q56 18 56 32 Q70 32 70 44 Q70 54 58 54 L24 54 Q22 54 22 50Z" className={`${common} ${path}`} />
      </>)}
      {id === "RED" && (<>
        <polygon points="40,10 70,28 60,66 20,66 10,28" className={`${common} ${path}`} />
        <line x1="40" y1="10" x2="40" y2="66" className={common} strokeDasharray="2 3" />
      </>)}
      {id === "RPT" && (<>
        <rect x="14" y="10" width="44" height="60" className={`${common} ${path}`} />
        <line x1="22" y1="22" x2="50" y2="22" className={common} />
        <line x1="22" y1="30" x2="50" y2="30" className={common} />
        <line x1="22" y1="38" x2="40" y2="38" className={common} />
        <rect x="46" y="46" width="20" height="24" className={`${common} ${path}`} />
      </>)}
    </svg>
  );
};
export default ServiceGlyph;
