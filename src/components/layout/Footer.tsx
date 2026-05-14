import { copy } from "@/lib/copy";

const Footer = () => (
  <footer className="relative z-10 border-t border-line bg-bg">
    <div className="container mx-auto px-6 py-10 md:px-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 font-mono-tech text-[10px] uppercase tracking-[0.25em] text-ink-dim">
        <div>
          <div className="font-display text-2xl font-semibold tracking-tight text-ink">{copy.brand}</div>
          <div className="mt-1">[ VLN ]</div>
        </div>
        <div>
          <div className="text-ink mb-2">/ STATUS</div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-dot" />
            {copy.footer.status}
          </div>
        </div>
        <div>
          <div className="text-ink mb-2">/ OPS</div>
          {copy.footer.address}
        </div>
        <div>
          <div className="text-ink mb-2">/ © {new Date().getFullYear()}</div>
          {copy.footer.legal}
        </div>
      </div>
    </div>
  </footer>
);
export default Footer;
