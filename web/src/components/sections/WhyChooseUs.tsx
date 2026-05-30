"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Globe2,
  Headphones,
  BadgeCheck,
  TrendingUp,
} from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";

const REASONS = [
  {
    icon: Zap,
    title: "Kecepatan presisi",
    desc: "Same day delivery aktif untuk 12 rute strategis. First-flight priority untuk shipment kritis.",
  },
  {
    icon: ShieldCheck,
    title: "Aman, terasuransi",
    desc: "Setiap kargo terdaftar dengan tracking real-time, segel, dan opsi asuransi all-risk.",
  },
  {
    icon: Globe2,
    title: "Cakupan nasional",
    desc: "75+ kota dijangkau dengan koneksi langsung Sabang–Merauke melalui maskapai partner.",
  },
  {
    icon: Headphones,
    title: "Customer success 24/7",
    desc: "CS dedicated untuk akun corporate, plus WhatsApp business untuk respon cepat.",
  },
  {
    icon: BadgeCheck,
    title: "Legal & berlisensi",
    desc: "PT berbadan hukum, anggota asosiasi logistik, sertifikasi DG handling resmi IATA.",
  },
  {
    icon: TrendingUp,
    title: "Skalabel B2B",
    desc: "API integration, dashboard customer, dan dedicated account untuk volume enterprise.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative bg-[var(--color-canvas-lifted)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow>Why Garda Cargo</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.04] tracking-[-0.02em] text-balance">
              Bukan sekadar
              <br />
              ekspedisi.{" "}
              <span className="italic font-normal text-[var(--color-signal)]">
                Partner logistik
              </span>
              .
            </h2>
            <p className="mt-6 max-w-md text-[16px] leading-[1.55] text-[var(--color-granite)]">
              Kami merancang sistem agar setiap shipment Anda mendarat tepat
              waktu, dalam kondisi sempurna, tanpa drama. Itu sebabnya brand
              besar mempercayakan logistik harian mereka pada Garda Cargo.
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {REASONS.map((r, i) => (
                <motion.article
                  key={r.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: 0.06 * i }}
                  className="group relative overflow-hidden rounded-[28px] border border-black/5 bg-[var(--color-canvas)] p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(20,20,19,0.08)]"
                >
                  <div className="grid size-12 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)] transition-transform duration-500 group-hover:scale-110">
                    <r.icon className="size-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display mt-5 text-[20px] tracking-tight">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[var(--color-granite)]">
                    {r.desc}
                  </p>
                  <div className="absolute -bottom-12 -right-12 size-40 rounded-full border border-[var(--color-signal-light)]/40 transition-transform duration-700 group-hover:scale-125" />
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
