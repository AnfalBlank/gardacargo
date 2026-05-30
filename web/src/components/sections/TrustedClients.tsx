"use client";

import { motion } from "framer-motion";

const CLIENTS = [
  "Astra Logistics",
  "Sumber Alfaria",
  "Tokopedia",
  "Pertamina",
  "Indofood",
  "Lazada",
  "Sinarmas",
  "Bluebird Group",
  "Wings Group",
  "Kalbe Farma",
];

export function TrustedClients() {
  return (
    <section className="relative mt-24 overflow-hidden border-y border-black/[0.06] bg-[var(--color-canvas-lifted)] py-12">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 text-center text-[12px] uppercase tracking-[0.22em] text-[var(--color-slate)]"
        >
          Dipercaya 800+ perusahaan & UMKM di Indonesia
        </motion.p>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--color-canvas-lifted)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--color-canvas-lifted)] to-transparent" />
        <div className="marquee-track flex w-max gap-14 whitespace-nowrap text-[var(--color-ink)]/70">
          {[...CLIENTS, ...CLIENTS].map((c, i) => (
            <span
              key={`${c}-${i}`}
              className="font-display text-[24px] tracking-tight md:text-[28px]"
            >
              {c}
              <span className="ml-14 text-[var(--color-signal-light)]">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
