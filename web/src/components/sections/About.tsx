"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillLink } from "@/components/ui/PillButton";
import { ArrowUpRight } from "lucide-react";

const TIMELINE = [
  { year: "2014", text: "Garda Cargo berdiri sebagai jasa cargo Jakarta–Surabaya." },
  { year: "2017", text: "Membuka hub Makassar, fokus Indonesia Timur." },
  { year: "2020", text: "Sertifikasi DG handling IATA & ekspansi ke 8 hub." },
  { year: "2023", text: "Launch dashboard self-service & API integrasi corporate." },
  { year: "2026", text: "Jaringan 75+ kota dengan 12.000+ shipment per bulan." },
];

export function About() {
  return (
    <section
      id="about"
      className="relative bg-[var(--color-canvas-lifted)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow>Tentang Garda</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.04] tracking-[-0.02em]">
              Dibangun oleh
              <br />
              <span className="italic font-normal text-[var(--color-signal)]">
                operator logistik,
              </span>
              <br />
              untuk operator logistik.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.6] text-[var(--color-granite)]">
              Sejak 2014 kami menerbangkan jutaan kilogram kargo lintas
              kepulauan. Tim kami terdiri dari operator gudang, dispatcher
              maskapai, dan engineer software yang membangun sistem dari dalam.
            </p>
            <div className="mt-8 flex gap-3">
              <PillLink href="#" variant="ink" arrow>
                Profil perusahaan
              </PillLink>
              <PillLink href="#" variant="outline">
                Legalitas
              </PillLink>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="relative">
              <div className="grid grid-cols-2 gap-5">
                <Stat label="Tahun beroperasi" value="12+" />
                <Stat label="Tonase bulanan" value="320T" />
                <Stat label="Kota terjangkau" value="75+" />
                <Stat label="Kepuasan klien" value="4.9/5" />
              </div>

              <ol className="mt-10 space-y-2">
                {TIMELINE.map((t, i) => (
                  <motion.li
                    key={t.year}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.06 * i, duration: 0.5 }}
                    className="group flex items-start gap-5 rounded-3xl bg-[var(--color-canvas)] p-5 transition-shadow hover:shadow-[0_24px_48px_rgba(20,20,19,0.06)]"
                  >
                    <span className="font-display text-[28px] tabular-nums tracking-tight text-[var(--color-signal)]">
                      {t.year}
                    </span>
                    <span className="flex-1 text-[15px] leading-[1.55]">
                      {t.text}
                    </span>
                    <ArrowUpRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-[28px] bg-[var(--color-ink)] p-6 text-[var(--color-canvas)]"
    >
      <div className="font-display text-[clamp(2rem,4vw,3rem)] tracking-tight">
        {value}
      </div>
      <div className="mt-2 text-[12px] uppercase tracking-[0.2em] text-white/55">
        {label}
      </div>
    </motion.div>
  );
}
