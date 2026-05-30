"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillLink } from "@/components/ui/PillButton";
import { ArrowUpRight, Clock } from "lucide-react";
import { ARTICLES } from "@/data/articles";

export function Insight() {
  const top = ARTICLES.slice(0, 3);
  return (
    <section id="insight" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow>Insight & blog</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.04] tracking-[-0.02em]">
              Kelola logistik
              <br />
              <span className="italic font-normal text-[var(--color-signal)]">
                dengan lebih cerdas.
              </span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <PillLink href="/insight" variant="outline" arrow>
              Lihat semua artikel
            </PillLink>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {top.map((a, i) => (
            <motion.div
              key={a.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Link href={`/insight/${a.slug}`} className="group block">
                <div
                  className={`relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-pill)] transition-transform duration-500 group-hover:-translate-y-1`}
                >
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${a.tone} mix-blend-multiply opacity-80`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/60 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]">
                    {a.category}
                  </div>
                  <div className="absolute right-5 bottom-5 grid size-14 place-items-center rounded-full bg-white text-[var(--color-ink)] shadow transition-all group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-canvas)]">
                    <ArrowUpRight className="size-5" />
                  </div>
                  <div className="absolute inset-0 grid place-items-end p-6 text-white/95">
                    <span className="font-display text-[80px] leading-none opacity-30">
                      0{i + 1}
                    </span>
                  </div>
                </div>
                <h3 className="font-display mt-6 text-[22px] leading-[1.2] tracking-[-0.01em] transition-colors group-hover:text-[var(--color-signal)]">
                  {a.title}
                </h3>
                <div className="mt-3 inline-flex items-center gap-2 text-[13px] text-[var(--color-slate)]">
                  <Clock className="size-3.5" />
                  {a.read} read
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
