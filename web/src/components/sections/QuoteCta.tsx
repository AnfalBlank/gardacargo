"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton, PillLink } from "@/components/ui/PillButton";
import { CheckCircle2 } from "lucide-react";

export function QuoteCta() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="quote" className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="relative overflow-hidden rounded-[var(--radius-stadium)] bg-[var(--color-ink)] p-8 text-[var(--color-canvas)] md:p-16">
          {/* decorative arcs */}
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1200 700"
            preserveAspectRatio="none"
            fill="none"
          >
            <motion.path
              d="M -50 600 C 200 400, 600 800, 1300 200"
              stroke="#F37338"
              strokeOpacity="0.7"
              strokeWidth="1.4"
              strokeDasharray="4 8"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2 }}
            />
            <circle cx="1080" cy="120" r="240" fill="url(#g1)" />
            <defs>
              <radialGradient id="g1" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#F37338" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#141413" stopOpacity="0" />
              </radialGradient>
            </defs>
          </svg>

          <div className="relative grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow tone="cream">Quote request</Eyebrow>
              <h2 className="font-display mt-5 text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.04] tracking-[-0.02em]">
                Cek tarif kargo Anda
                <br />
                <span className="italic font-normal text-[var(--color-signal-light)]">
                  dalam 5 menit.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-[1.6] text-white/70">
                Isi form ini, tim Garda akan merespon via WhatsApp dengan
                penawaran terbaik. Untuk volume corporate, kami sediakan
                kontrak khusus dan dedicated account manager.
              </p>

              <ul className="mt-8 space-y-3 text-[14px] text-white/80">
                {[
                  "Respon < 30 menit pada jam kerja",
                  "Harga pickup, transit, & last-mile transparan",
                  "SLA tertulis untuk volume reguler",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-4 text-[var(--color-signal-light)]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <PillLink
                  href="https://wa.me/6281190007777"
                  external
                  variant="signal"
                  size="lg"
                  arrow
                >
                  Atau chat WhatsApp langsung
                </PillLink>
              </div>
            </div>

            <div className="md:col-span-7">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="rounded-[28px] bg-[var(--color-canvas)] p-6 text-[var(--color-ink)] md:p-8"
              >
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="grid place-items-center gap-4 py-16 text-center"
                  >
                    <span className="grid size-16 place-items-center rounded-full bg-[var(--color-signal-light)] text-white">
                      <CheckCircle2 className="size-7" />
                    </span>
                    <h3 className="font-display text-[28px]">
                      Permintaan Anda terkirim
                    </h3>
                    <p className="max-w-sm text-[14px] text-[var(--color-granite)]">
                      Tim Garda Cargo akan menghubungi Anda via WhatsApp dalam
                      30 menit di jam kerja.
                    </p>
                  </motion.div>
                ) : (
                  <>
                    <Eyebrow>Detail kiriman</Eyebrow>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field label="Nama" placeholder="Nama lengkap" />
                      <Field label="Perusahaan" placeholder="Opsional" />
                      <Field label="Nomor WA" placeholder="08xxxxxxxxx" />
                      <Field
                        label="Email"
                        placeholder="anda@perusahaan.com"
                        type="email"
                      />
                      <Field label="Kota asal" placeholder="Jakarta (CGK)" />
                      <Field label="Kota tujuan" placeholder="Makassar (UPG)" />
                      <Field label="Berat barang" placeholder="kg" />
                      <Field
                        label="Jenis layanan"
                        placeholder="Same day / next day / project"
                      />
                    </div>
                    <Field
                      label="Catatan"
                      placeholder="Jenis barang, dimensi, kebutuhan khusus..."
                      textarea
                      className="mt-4"
                    />
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[12px] text-[var(--color-slate)]">
                        Data Anda aman, tidak dibagikan ke pihak ketiga.
                      </span>
                      <PillButton type="submit" variant="ink" arrow>
                        Kirim permintaan
                      </PillButton>
                    </div>
                  </>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  textarea,
  className,
}: {
  label: string;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--color-slate)]">
        {label}
      </span>
      {textarea ? (
        <textarea
          placeholder={placeholder}
          rows={3}
          className="mt-2 w-full resize-none rounded-2xl border border-black/10 bg-white px-4 py-3 text-[14px] focus:border-[var(--color-ink)] focus:outline-none"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="mt-2 w-full rounded-full border border-black/10 bg-white px-4 py-3 text-[14px] focus:border-[var(--color-ink)] focus:outline-none"
        />
      )}
    </label>
  );
}
