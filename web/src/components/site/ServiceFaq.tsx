"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function ServiceFaq({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.06] tracking-[-0.02em]">
              Pertanyaan
              <br />
              <span className="italic font-normal text-[var(--color-signal)]">
                yang sering muncul.
              </span>
            </h2>
          </div>
          <div className="md:col-span-7">
            <ul className="divide-y divide-black/10 border-y border-black/10">
              {items.map((item, i) => {
                const isOpen = open === i;
                return (
                  <li key={item.q}>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-[clamp(1.05rem,1.8vw,1.4rem)] tracking-tight">
                        {item.q}
                      </span>
                      <span
                        className={`grid size-10 shrink-0 place-items-center rounded-full border border-[var(--color-ink)] transition-all duration-500 ${
                          isOpen
                            ? "rotate-45 bg-[var(--color-ink)] text-[var(--color-canvas)]"
                            : "bg-transparent text-[var(--color-ink)]"
                        }`}
                      >
                        <Plus className="size-4" strokeWidth={2} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.45,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-12 text-[15px] leading-[1.6] text-[var(--color-granite)]">
                            {item.a}
                          </p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
