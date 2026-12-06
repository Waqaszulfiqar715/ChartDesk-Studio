import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  /** Renders an internal react-router link when provided. */
  to?: string;
  /** Renders an external anchor when provided. */
  href?: string;
};

type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps>;

const variants: Record<Variant, string> = {
  primary:
    "bg-signal text-ink-950 font-semibold shadow-[0_0_0_0_rgba(47,214,193,0)] hover:bg-signal-bright hover:shadow-[0_10px_40px_-12px_rgba(47,214,193,0.75)]",
  secondary:
    "border border-hair bg-ink-800/60 text-mist-100 hover:border-signal/50 hover:bg-ink-800",
  ghost: "text-mist-200 hover:text-mist-100 hover:bg-ink-800/60",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-[0.82rem]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.95rem]",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  to,
  href,
  ...rest
}: ButtonProps) {
  const classes = cn(
    "inline-flex select-none items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
