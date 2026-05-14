import { useEffect, useRef, useState } from "react";

/** Cybersecurity-themed HUD background for the hero section.
 *  Draws: tech grid, connection lines, network nodes, coordinate labels,
 *  terminal log snippets, and a subtle radar/scanner sweep. */
const HeroBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [logLines] = useState(() => [
    "tcp 443 → SYN_RECV",
    "nmap -sV --top-ports 100",
    "GET /api/v2/auth HTTP/1.1",
    "cert: SHA256:a9f3...c2e1",
    "dns: CNAME → edge.vuln",
    "port 8443: OPEN",
    "tls 1.3 handshake ok",
    "lateral: pivot via ssh-key",
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = 0, h = 0;

    // Nodes for network visualization
    const nodes: { x: number; y: number; vx: number; vy: number; r: number; pulse: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);

      // Re-seed nodes
      nodes.length = 0;
      const count = Math.floor((w * h) / 40000);
      for (let i = 0; i < Math.min(count, 30); i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.15,
          r: 1.5 + Math.random() * 1.5,
          pulse: Math.random() * Math.PI * 2,
        });
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const sec = t / 1000;

      // --- Fine grid ---
      ctx.strokeStyle = "hsla(268, 40%, 50%, 0.04)";
      ctx.lineWidth = 0.5;
      const gridSize = 60;
      for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // --- Major grid with accent ---
      ctx.strokeStyle = "hsla(268, 60%, 55%, 0.07)";
      ctx.lineWidth = 0.8;
      const majorGrid = 240;
      for (let x = 0; x < w; x += majorGrid) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += majorGrid) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // --- Grid intersection markers ---
      ctx.fillStyle = "hsla(268, 70%, 62%, 0.12)";
      for (let x = 0; x < w; x += majorGrid) {
        for (let y = 0; y < h; y += majorGrid) {
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // --- Network nodes + connections ---
      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > w) node.vx *= -1;
        if (node.y < 0 || node.y > h) node.vy *= -1;
        node.pulse += 0.02;
      }

      // Draw connections between close nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200) {
            const alpha = (1 - dist / 200) * 0.12;
            ctx.strokeStyle = `hsla(268, 70%, 62%, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        const pulseSize = Math.sin(node.pulse) * 0.5 + 0.5;
        // Outer pulse
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + pulseSize * 4, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(268, 70%, 62%, ${0.04 * pulseSize})`;
        ctx.fill();
        // Core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(268, 70%, 62%, ${0.2 + pulseSize * 0.15})`;
        ctx.fill();
      }

      // --- Radar sweep (bottom right quadrant) ---
      const radarX = w * 0.82;
      const radarY = h * 0.75;
      const radarR = Math.min(w, h) * 0.15;
      const sweepAngle = (sec * 0.5) % (Math.PI * 2);

      // Radar circle
      ctx.strokeStyle = "hsla(268, 60%, 55%, 0.06)";
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.arc(radarX, radarY, radarR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(radarX, radarY, radarR * 0.5, 0, Math.PI * 2);
      ctx.stroke();

      // Sweep gradient
      const sweepGrad = ctx.createConicalGradient?.(sweepAngle, radarX, radarY);
      if (!sweepGrad) {
        // Fallback: simple line sweep
        ctx.strokeStyle = "hsla(268, 80%, 65%, 0.12)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(radarX, radarY);
        ctx.lineTo(radarX + Math.cos(sweepAngle) * radarR, radarY + Math.sin(sweepAngle) * radarR);
        ctx.stroke();

        // Sweep trail
        for (let i = 1; i <= 8; i++) {
          const trailAngle = sweepAngle - i * 0.08;
          const trailAlpha = 0.08 * (1 - i / 8);
          ctx.strokeStyle = `hsla(268, 80%, 65%, ${trailAlpha})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(radarX, radarY);
          ctx.lineTo(radarX + Math.cos(trailAngle) * radarR, radarY + Math.sin(trailAngle) * radarR);
          ctx.stroke();
        }
      }

      // Radar cross
      ctx.strokeStyle = "hsla(268, 50%, 55%, 0.04)";
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(radarX - radarR, radarY);
      ctx.lineTo(radarX + radarR, radarY);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(radarX, radarY - radarR);
      ctx.lineTo(radarX, radarY + radarR);
      ctx.stroke();

      // --- HUD corner brackets (top-left) ---
      const bSize = 40;
      const bOffset = 30;
      ctx.strokeStyle = "hsla(268, 70%, 62%, 0.1)";
      ctx.lineWidth = 1;
      // top-left
      ctx.beginPath();
      ctx.moveTo(bOffset, bOffset + bSize);
      ctx.lineTo(bOffset, bOffset);
      ctx.lineTo(bOffset + bSize, bOffset);
      ctx.stroke();
      // top-right
      ctx.beginPath();
      ctx.moveTo(w - bOffset - bSize, bOffset);
      ctx.lineTo(w - bOffset, bOffset);
      ctx.lineTo(w - bOffset, bOffset + bSize);
      ctx.stroke();

      // --- Scanning line (horizontal) ---
      const scanY = (sec * 40) % h;
      const scanGrad = ctx.createLinearGradient(0, scanY - 1, 0, scanY + 1);
      scanGrad.addColorStop(0, "hsla(268, 80%, 65%, 0)");
      scanGrad.addColorStop(0.5, "hsla(268, 80%, 65%, 0.06)");
      scanGrad.addColorStop(1, "hsla(268, 80%, 65%, 0)");
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 20, w, 40);

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Canvas layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.9 }}
      />

      {/* Terminal log block — top right */}
      <div className="absolute top-28 right-6 md:right-14 hidden lg:block pointer-events-none">
        <div className="font-mono-tech text-[9px] leading-[1.8] text-accent/[0.15] tracking-wider">
          {logLines.slice(0, 5).map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      </div>

      {/* Terminal log block — bottom left */}
      <div className="absolute bottom-28 left-6 md:left-14 hidden lg:block pointer-events-none">
        <div className="font-mono-tech text-[9px] leading-[1.8] text-accent/[0.12] tracking-wider">
          {logLines.slice(5).map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      </div>

      {/* Subtle radial glow behind center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 45%, hsla(268,80%,55%,0.06) 0%, transparent 70%)",
        }}
      />
    </div>
  );
};
export default HeroBackground;
