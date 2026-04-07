import Link from "next/link";
import { type ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external = false,
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-semibold tracking-[0.04em] transition duration-300",
        variant === "primary" &&
        "border-merseyBlue bg-merseyBlue text-white shadow-[0_0_20px_rgba(30,75,181,0.3)] hover:-translate-y-0.5 hover:bg-merseyBlue/90 hover:shadow-[0_0_30px_rgba(30,75,181,0.5)]",
        variant === "secondary" &&
        "border-white/10 bg-white/5 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-starGold hover:text-starGold hover:bg-starGold/5",
        variant === "ghost" &&
        "border-transparent bg-transparent px-0 text-merseyBlueGlow hover:text-white",
        className,
      )}
      href={href}
      rel={external ? "noopener noreferrer" : undefined}
      target={external ? "_blank" : undefined}
    >
      {children}
    </Link>
  );
}
