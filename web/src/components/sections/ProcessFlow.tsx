"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";

const STEPS = [
  {
    no: "01",
    title: "Request Quote",
    desc: "Submit detail kargo melalui form atau langsung WhatsApp tim CS.",
  },
  {
    no: "02",
    title: "Konfirmasi & Pickup",
    desc: "Kurir Garda menjemput tepat waktu dengan packing standar penerbangan.",
  },
  {
    no: "03",
    title: "Hub & Manifesting",
    desc: "Cargo discan, ditimbang, dan ditempatkan dalam manifest penerbangan.",
  },
  {
    no: "04",
    title: "Air Transit",
    desc: "Diterbangkan via maskapai partner dengan first-flight priority opsional.",
  },
  {
    no: "05",
    title: "Last Mile",
    desc: "Tiba di hub destinasi, langsung diteruskan ke penerima dengan bukti foto.",
  },
];

export function ProcessFlow() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow>Process flow</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.04] tracking-[-0.02em]">
              Lima langkah,
              <br />
              <span className="italic font-normal text-[var(--color-signal)]">
                tanpa rumit.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.6] text-[var(--color-granite)]">
              Alur kerja kami dirancang transparan. Setiap fase punya SLA,
              update otomatis, dan PIC yang bisa Anda hubungi langsung.
            </p>
          </div>

          <div className="md:col-span-7">
            <ol className="relative space-y-3">
              {/* track */}
              <div className="absolute left-[34px] top-0 bottom-0 w-px bg-[var(--color-ink)]/15" />
              {STEPS.map((s, i) => (
                <motion.li
                  key={s.no}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.6 }}
                  className="group relative flex items-start gap-6 rounded-3xl bg-[var(--color-canvas-lifted)] p-5 pl-4 transition-shadow hover:shadow-[0_24px_48px_rgba(20,20,19,0.06)]"
                >
                  <div className="relative grid size-[60px] shrink-0 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)] font-display text-[20px]">
                    {s.no}
                    <span className="absolute -inset-1 -z-10 rounded-full border border-[var(--color-signal-light)]/40 opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-[22px] tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-[1.55] text-[var(--color-granite)]">
                      {s.desc}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
