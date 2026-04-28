import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type GradientTextProps = {
  children: ReactNode;
  className?: string;
  gradient?: "primary" | "aurora" | "cool" | "sunset" | "royal";
};

const gradientClasses: Record<NonNullable<GradientTextProps["gradient"]>, string> = {
  primary: "bg-[linear-gradient(135deg,#00C896_0%,#6366F1_100%)]",
  aurora: "bg-[linear-gradient(135deg,#00C896_0%,#6366F1_50%,#EC4899_100%)]",
  cool: "bg-[linear-gradient(135deg,#6366F1_0%,#06B6D4_100%)]",
  sunset: "bg-[linear-gradient(135deg,#F59E0B_0%,#EF4444_100%)]",
  royal: "bg-[linear-gradient(135deg,#6366F1_0%,#A855F7_100%)]",
};

export function GradientText({ children, className, gradient = "primary" }: GradientTextProps) {
  return (
    <span
      className={cn(
        gradientClasses[gradient],
        "bg-clip-text text-transparent",
        className,
      )}
    >
      {children}
    </span>
  );
}
