import { cn } from "@/lib/utils";

interface Props { children: React.ReactNode; className?: string; }
const TechLabel = ({ children, className }: Props) => (
  <span className={cn("font-mono-tech text-[10px] uppercase tracking-[0.3em] text-ink-dim", className)}>
    {children}
  </span>
);
export default TechLabel;
