"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import clsx from "clsx";
import Link from "next/link";

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  icon?: ReactNode;
  variant?: "amber" | "magenta" | "teal" | "ghost";
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit";
}

const variants: Record<string, string> = {
  amber: "bg-amber text-void hover:shadow-[0_0_55px_rgba(255,179,71,0.55)]",
  magenta: "bg-magenta text-void hover:shadow-[0_0_55px_rgba(255,77,141,0.55)]",
  teal: "bg-teal text-void hover:shadow-[0_0_55px_rgba(45,212,191,0.55)]",
  ghost: "bg-transparent text-fog border border-fog/25 hover:border-fog/60",
};

export default function PrimaryButton({
  children,
  onClick,
  href,
  icon,
  variant = "amber",
  size = "md",
  className,
  type = "button",
}: PrimaryButtonProps) {
  const classes = clsx(
    "inline-flex items-center justify-center gap-2 rounded-full font-display font-medium tracking-wide transition-shadow duration-300",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fog",
    size === "lg" ? "px-9 py-4 text-lg" : "px-6 py-3 text-sm",
    variants[variant],
    className
  );

  const content = (
    <motion.span
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={classes}
    >
      {children}
      {icon}
    </motion.span>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className="inline-block">
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className="inline-block">
      {content}
    </button>
  );
}
