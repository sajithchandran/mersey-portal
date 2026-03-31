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
          "border-accent bg-accent text-white shadow-soft hover:-translate-y-0.5 hover:bg-ink",
        variant === "secondary" &&
          "border-line bg-white/80 text-ink hover:-translate-y-0.5 hover:border-accent hover:text-accent",
        variant === "ghost" &&
          "border-transparent bg-transparent px-0 text-accent hover:text-ink",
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
