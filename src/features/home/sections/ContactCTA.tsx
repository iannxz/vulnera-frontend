import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { copy } from "@/lib/copy";
import TechLabel from "@/features/home/components/TechLabel";
import MagneticButton from "@/features/home/components/MagneticButton";
import SplitText from "@/components/ui/SplitText";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const schema = z.object({
  name: z.string().trim().min(2, "Mínimo 2 caracteres").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  company: z.string().trim().min(2).max(150),
  message: z.string().trim().min(10, "Conte um pouco mais").max(1000),
});
type FormValues = z.infer<typeof schema>;

/** MOTION: animated grid canvas with pulsing dots in sin-wave field. Pauses if reduced. */
const GridField = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf = 0; let t = 0; let alive = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const step = 28;
    const draw = () => {
      if (!alive) return;
      const w = canvas.clientWidth, h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      for (let x = 0; x < w; x += step) {
        for (let y = 0; y < h; y += step) {
          const v = (Math.sin((x + y) * 0.012 + t) + 1) / 2;
          const r = 0.6 + v * 1.6;
          ctx.fillStyle = `hsla(268, 90%, ${50 + v * 25}%, ${0.15 + v * 0.55})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!reduced) t += 0.018;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { alive = false; cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [reduced]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
};

const ContactCTA = () => {
  const [open, setOpen] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });
  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Mensagem registrada. Retornaremos em até 24h úteis.");
    reset();
    setOpen(false);
    console.log("[VLN_LEAD]", data);
  };

  return (
    <section id="contact" className="relative py-32 md:py-48 border-t border-line overflow-hidden">
      <div className="absolute inset-0">
        <GridField />
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%, transparent 30%, hsl(var(--bg)) 80%)" }} />
      </div>

      <div className="relative container mx-auto px-6 md:px-10 text-center max-w-4xl">
        <TechLabel>{copy.contact.label}</TechLabel>
        <h2 className="font-display text-ink text-4xl md:text-7xl leading-[1.02] mt-6">
          <SplitText text={copy.contact.title} stagger={0.04} />
        </h2>
        <p className="text-ink-dim mt-8 max-w-xl mx-auto text-lg">{copy.contact.sub}</p>
        <div className="mt-12 flex justify-center">
          <MagneticButton variant="solid" onClick={() => setOpen(true)}>{copy.contact.cta}</MagneticButton>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-bg border-line max-w-lg">
          <DialogHeader>
            <TechLabel>[VLN_09 // INTAKE]</TechLabel>
            <DialogTitle className="font-display text-3xl text-ink mt-2">Solicitar contato</DialogTitle>
            <DialogDescription className="text-ink-dim">Resposta em 24h úteis com escopo proposto.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
            {([
              { k: "name" as const, label: "Nome", type: "text" },
              { k: "email" as const, label: "Email", type: "email" },
              { k: "company" as const, label: "Empresa", type: "text" },
            ]).map((f) => (
              <div key={f.k}>
                <label className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-ink-dim">/ {f.label}</label>
                <input
                  type={f.type}
                  {...register(f.k)}
                  className="mt-1 w-full bg-surface border border-line px-3 py-2.5 text-ink focus:border-accent outline-none font-sans"
                />
                {errors[f.k] && <p className="text-destructive text-xs mt-1">{errors[f.k]?.message as string}</p>}
              </div>
            ))}
            <div>
              <label className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-ink-dim">/ Mensagem</label>
              <textarea
                {...register("message")}
                rows={4}
                className="mt-1 w-full bg-surface border border-line px-3 py-2.5 text-ink focus:border-accent outline-none font-sans resize-none"
              />
              {errors.message && <p className="text-destructive text-xs mt-1">{errors.message.message}</p>}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-accent text-white py-3 font-mono-tech text-[11px] uppercase tracking-[0.3em] hover:bg-accent-glow transition-colors disabled:opacity-60"
            >
              {isSubmitting ? "Transmitindo..." : "Enviar"}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};
export default ContactCTA;
