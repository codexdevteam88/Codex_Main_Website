"use client";

/**
 * Animated section wrapper using Framer Motion reveal on scroll.
 */

import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  background?: "default" | "alt" | "dark";
}

const backgroundStyles = {
  default: "bg-brand-cream dark:bg-brand-deep-navy",
  alt: "bg-white dark:bg-brand-dark-navy/40",
  dark: "bg-brand-dark-navy text-brand-white dark:bg-brand-deep-navy",
};

export function SectionWrapper({
  id,
  children,
  className,
  background = "default",
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "scroll-mt-24 py-16 sm:py-20 lg:py-24",
        backgroundStyles[background],
        className,
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {children}
      </motion.div>
    </section>
  );
}

interface SectionHeaderProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  align?: "center" | "start";
  loading?: boolean;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  description,
  align = "center",
  loading = false,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-start";

  return (
    <div className={cn("mb-12 max-w-3xl", alignClass)}>
      {loading ? (
        <div className="space-y-4">
          <div className="mx-auto h-6 w-24 animate-pulse rounded-full bg-brand-teal/20" />
          <div className="mx-auto h-10 w-3/4 animate-pulse rounded-lg bg-brand-muted/20" />
          <div className="mx-auto h-6 w-1/2 animate-pulse rounded-lg bg-brand-muted/10" />
        </div>
      ) : (
        <>
          {badge && <span className="section-badge mb-4 inline-block">{badge}</span>}
          {title && (
            <h2 className="section-title mb-4 text-balance">{title}</h2>
          )}
          {subtitle && (
            <p className="section-subtitle mb-3 text-balance">{subtitle}</p>
          )}
          {description && (
            <p className="text-brand-muted dark:text-brand-white/60">{description}</p>
          )}
        </>
      )}
    </div>
  );
}
