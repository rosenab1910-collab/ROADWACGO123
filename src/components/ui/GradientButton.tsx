import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type CommonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  glow?: boolean;
  arrow?: boolean;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type LinkProps = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children"> & {
    href: NonNullable<ComponentPropsWithoutRef<typeof Link>["href"]>;
  };

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-transparent bg-[linear-gradient(135deg,#00C896_0%,#6366F1_100%)] text-black hover:shadow-[0_0_60px_rgba(0,200,150,0.4)]",
  secondary:
    "border border-white/20 bg-white/5 text-white backdrop-blur-xl hover:border-white/40 hover:bg-white/10",
  outline:
    "border border-white/20 bg-transparent text-white hover:border-white/40 hover:bg-white/5",
  ghost: "border border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-white/5 hover:text-white",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

function baseClasses(variant: ButtonVariant, size: ButtonSize, glow: boolean) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300",
    "focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg)]",
    "hover:-translate-y-0.5 active:translate-y-0",
    variantClasses[variant],
    sizeClasses[size],
    glow && "shadow-[0_0_30px_rgba(0,200,150,0.25)]",
  );
}

export function GradientButton(props: ButtonProps): JSX.Element;
export function GradientButton(props: LinkProps): JSX.Element;
export function GradientButton(
  props: ButtonProps | LinkProps,
): JSX.Element {
  const { children, className, variant = "primary", size = "md", glow = false, arrow = false } = props;
  const content = (
    <>
      <span>{children}</span>
      {arrow ? <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /> : null}
    </>
  );

  if ("href" in props) {
    const linkProps = props as LinkProps;
    const { href, arrow: _arrow, glow: _glow, size: _size, variant: _variant, ...rest } = linkProps;
    return (
      <Link href={href} className={cn(baseClasses(variant, size, glow), "group", className)} {...rest}>
        {content}
      </Link>
    );
  }

  const { type = "button", arrow: _arrow, glow: _glow, size: _size, variant: _variant, ...buttonProps } = props;
  return (
    <button type={type} className={cn(baseClasses(variant, size, glow), "group", className)} {...buttonProps}>
      {content}
    </button>
  );
}
