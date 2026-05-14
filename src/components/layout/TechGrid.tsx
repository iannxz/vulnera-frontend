/** MOTION: static fixed background grid + corner crosshairs. */
const TechGrid = () => (
  <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
    <div className="absolute inset-0 opacity-[0.35] grid-tech-bg" />
    <div className="absolute inset-x-0 top-0 h-px bg-line" />
    <div className="absolute inset-x-0 bottom-0 h-px bg-line" />
    <div className="absolute inset-y-0 left-0 w-px bg-line" />
    <div className="absolute inset-y-0 right-0 w-px bg-line" />
    {/* corner ticks */}
    {[
      "top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3",
    ].map((p, i) => (
      <div key={i} className={`absolute ${p} h-3 w-3`}>
        <span className="absolute left-0 top-0 h-px w-3 bg-accent" />
        <span className="absolute left-0 top-0 h-3 w-px bg-accent" />
      </div>
    ))}
  </div>
);
export default TechGrid;
