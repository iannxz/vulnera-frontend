/** MOTION: pure SVG. concentric polygons rotating CSS, orbital rings, dashed circles. */
const CoreFallback = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="relative h-[70vmin] w-[70vmin] max-h-[520px] max-w-[520px]">
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 50%, hsla(268,80%,55%,0.12) 0%, transparent 55%)" }}
      />
      <svg viewBox="-100 -100 200 200" className="absolute inset-0 h-full w-full text-accent">
        {/* Outer wireframe — slow rotation */}
        <g className="origin-center" style={{ animation: "spin 30s linear infinite" }}>
          <polygon
            points="0,-90 78,-45 78,45 0,90 -78,45 -78,-45"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.4"
            opacity="0.35"
          />
        </g>
        {/* Mid wireframe — counter-rotate */}
        <g className="origin-center" style={{ animation: "spin 20s linear infinite reverse" }}>
          <polygon
            points="0,-70 60,-35 60,35 0,70 -60,35 -60,-35"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.25"
          />
        </g>
        {/* Inner wireframe */}
        <g className="origin-center" style={{ animation: "spin 25s linear infinite" }}>
          <polygon
            points="0,-48 42,-24 42,24 0,48 -42,24 -42,-24"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.3"
            opacity="0.15"
          />
        </g>
        {/* Orbital ring 1 */}
        <ellipse
          cx="0" cy="0" rx="85" ry="30"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.3"
          opacity="0.15"
          className="origin-center"
          style={{ animation: "spin 18s linear infinite" }}
        />
        {/* Orbital ring 2 */}
        <ellipse
          cx="0" cy="0" rx="75" ry="25"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.25"
          opacity="0.1"
          className="origin-center"
          style={{ animation: "spin 22s linear infinite reverse", transform: "rotate(60deg)" }}
        />
        {/* Core glow */}
        <circle cx="0" cy="0" r="16" fill="hsl(var(--accent))" opacity="0.7" />
        <circle cx="0" cy="0" r="22" fill="hsl(var(--accent))" opacity="0.08" />
        {/* Dashed orbit */}
        <circle cx="0" cy="0" r="35" fill="none" stroke="hsl(var(--accent-glow))" strokeWidth="0.3" strokeDasharray="2 5" opacity="0.2" />
      </svg>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  </div>
);
export default CoreFallback;
