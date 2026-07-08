import type { AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "./icons";

type Variant = "primary" | "secondary" | "light" | "dark";

const variants: Record<Variant, string> = {
  primary: "btn-grad pulse-hover text-white",
  secondary:
    "border border-primary/70 text-primary hover:bg-primary hover:text-white",
  light: "bg-white text-ink hover:bg-cream shadow-sm",
  dark: "bg-ink text-cream hover:bg-black",
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  external?: boolean;
  arrow?: boolean;
};

export default function Button({
  variant = "primary",
  external,
  arrow,
  className,
  children,
  ...rest
}: Props) {
  return (
    <a
      data-cursor="Ir"
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-[6px] px-7 py-3.5 font-label text-[13px] font-semibold uppercase tracking-[0.08em] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5",
        variants[variant],
        className,
      )}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : null)}
      {...rest}
    >
      {children}
      {arrow ? (
        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      ) : null}
    </a>
  );
}
