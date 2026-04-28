import { cn } from "@/lib/utils";
import { GradientText } from "@/components/ui/GradientText";

type SectionHeaderProps = {
  label: string;
  title: string;
  subtitle: string;
  gradient?: "primary" | "aurora" | "cool" | "sunset" | "royal";
  className?: string;
};

export function SectionHeader({ label, title, subtitle, gradient = "primary", className }: SectionHeaderProps) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--primary)]">{label}</p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        <GradientText gradient={gradient}>{title}</GradientText>
      </h2>
      <p className="mt-4 text-base leading-8 text-[var(--text-secondary)] sm:text-lg">{subtitle}</p>
    </div>
  );
}
