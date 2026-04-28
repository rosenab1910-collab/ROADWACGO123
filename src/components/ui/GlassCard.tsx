import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  gradient?: boolean;
  glow?: boolean;
};

export function GlassCard({ children, className, gradient = false, glow = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/10 bg-[rgba(15,23,42,0.72)] backdrop-blur-xl",
        "shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition duration-300",
        gradient && "gradient-border p-[1px]",
        glow && "hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)]",
        className,
      )}
    >
      {gradient ? <div className="glass relative h-full rounded-[calc(1.5rem-1px)]">{children}</div> : children}
    </div>
  );
}
