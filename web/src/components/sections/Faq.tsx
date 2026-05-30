"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";

const ITEMS = [
  {
    q: "Berapa lama estimasi pengiriman antar kota?",
    a: "Untuk rute mayor seperti Jakarta–Makassar atau Jakarta–Balikpapan, layanan same day delivery tersedia dengan cut-off jam 09:00. Next day delivery tersedia untuk hampir seluruh kota tujuan kami.",
  },
  {
    q: "Apakah ada batasan berat atau dimensi?",
    a: "Untuk reguler air freight, kami menerima minimum 1kg tanpa batas atas selama dimensi memenuhi syarat maskapai. Untuk over-dimension cargo, project cargo team kami akan menyiapkan handling khusus.",
  },
  {
    q: "Bagaimana kebijakan asuransi & klaim?",
    a: "Setiap kargo otomatis tercover asuransi dasar. Untuk kargo bernilai tinggi, tersedia all-risk insurance dengan rate kompetitif. Klaim diproses maksimal 7 hari kerja.",
  },
  {
    q: "Apakah Garda Cargo bisa handle dangerous goods?",
    a: "Ya. Tim kami bersertifikat IATA DGR untuk handling material kelas 1 hingga kelas 9 sesuai regulasi penerbangan internasional, termasuk dokumentasi dan packing standar.",
  },
  {
    q: "Apakah tersedia integrasi API untuk corporate?",
    a: "Tersedia. Kami punya REST API untuk pembuatan resi, tracking, webhook event status, dan integrasi ERP/WMS klien enterprise. Tim teknis akan dampingi onboarding selama 2 minggu.",
  },
  {
    q: "Bagaimana cara request pickup?",
    a: "Anda bisa request pickup melalui website ini, WhatsApp Business, atau dashboard customer. Kurir akan dijadwalkan pada hari yang sama untuk request sebelum jam 14:00.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section className="relative bg-[var(--color-canvas-lifted)] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.04] tracking-[-0.02em]">
              Pertanyaan
              <br />
              <span className="italic font-normal text-[var(--color-signal)]">
                yang sering diajukan.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.6] text-[var(--color-granite)]">
              Tidak menemukan jawaban? Tim kami siap menjawab via WhatsApp atau
              email dengan respon di bawah 5 menit pada jam kerja.
            </p>
          </div>
          <div className="md:col-span-7">
            <ul className="divide-y divide-black/10 border-y border-black/10">
              {ITEMS.map((item, i) => {
                const isOpen = open === i;
                return (
                  <li key={item.q}>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-start justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-display text-[clamp(1.1rem,2vw,1.5rem)] tracking-tight">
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
                          key="content"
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
