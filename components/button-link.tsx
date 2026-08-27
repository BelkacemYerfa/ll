import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: boolean;
};

export function ButtonLink({
  children,
  className = "",
  variant = "primary",
  icon = true,
  ...props
}: ButtonLinkProps) {
  const styles = {
    primary:
      "border border-[color:var(--accent)] bg-[color:var(--accent)] text-white shadow-[0_18px_36px_rgba(240,68,29,0.18)] hover:-translate-y-0.5 hover:shadow-[0_26px_44px_rgba(240,68,29,0.24)]",
    secondary:
      "border border-black/15 bg-white/60 text-[color:var(--foreground)] hover:-translate-y-0.5 hover:bg-white",
    ghost:
      "border-b border-black/60 px-0 py-0 text-[color:var(--foreground)] hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]",
  }[variant];

  const padding =
    variant === "ghost"
      ? "inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.22em]"
      : "inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 text-sm font-semibold uppercase tracking-[0.22em]";

  return (
    <a
      {...props}
      className={`${padding} ${styles} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--page)] ${className}`.trim()}
    >
      <span>{children}</span>
      {icon ? <ArrowRight className="h-4 w-4" strokeWidth={1.75} /> : null}
    </a>
  );
}
