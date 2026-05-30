"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";

export type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  breadcrumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="dot-grid absolute inset-0 -z-10 opacity-[0.35]" />

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {breadcrumbs ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-[var(--color-slate)]"
          >
            {breadcrumbs.map((c, i) => (
              <span key={c.label} className="inline-flex items-center gap-2">
                {c.href ? (
                  <Link
                    href={c.href}
                    className="hover:text-[var(--color-ink)]"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-[var(--color-ink)]">{c.label}</span>
                )}
                {i < breadcrumbs.length - 1 ? (
                  <ChevronRight className="size-3" />
                ) : null}
              </span>
            ))}
          </nav>
        ) : null}

        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-8"
          >
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="font-display mt-5 text-[clamp(2.2rem,5.6vw,4.8rem)] leading-[1.02] tracking-[-0.025em] text-balance">
              {title}
            </h1>
            {description ? (
              <p className="mt-6 max-w-2xl text-[17px] leading-[1.55] text-[var(--color-granite)] text-pretty">
                {description}
              </p>
            ) : null}
          </motion.div>

          {children ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="md:col-span-4"
            >
              {children}
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
