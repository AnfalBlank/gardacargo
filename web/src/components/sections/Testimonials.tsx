"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const QUOTES = [
  {
    name: "Rangga Pratama",
    role: "Head of Supply Chain · Indah Retail",
    quote:
      "Sejak partner dengan Garda Cargo, lead time pengiriman ke Indonesia Timur turun 28%. Tracking dashboard mereka realtime banget.",
    rating: 5,
    company: "Indah Retail",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Putri Larasati",
    role: "Founder · Komala Beauty",
    quote:
      "UMKM pertama yang kami coba dan langsung cocok. Same day Jakarta-Surabaya untuk launching, tidak ada barang rusak satu pun.",
    rating: 5,
    company: "Komala Beauty",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Hendra Wijaya",
    role: "Logistics Manager · Cipta Energi",
    quote:
      "Project cargo untuk turbin offshore. Tim Garda menyiapkan permit, packing, dan koordinasi maskapai sampai selesai. Profesional.",
    rating: 5,
    company: "Cipta Energi",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Anastasia Devi",
    role: "Ops Director · Foresta Group",
    quote:
      "Pelaporan bulanan rapi, account manager responsif, harga kompetitif untuk volume kami. Sudah masuk vendor pool top tier.",
    rating: 5,
    company: "Foresta Group",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const max = QUOTES.length;

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % max), 6500);
    return () => clearInterval(t);
  }, [max]);

  const q = QUOTES[i];

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow>Testimoni</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.04] tracking-[-0.02em]">
              Brand yang kami bantu
              <br />
              <span className="italic font-normal text-[var(--color-signal)]">
                terbang lebih jauh.
              </span>
            </h2>
          </div>
          <div className="md:col-span-5 flex items-center justify-end gap-3">
            <button
              aria-label="Previous"
              onClick={() => setI((p) => (p - 1 + max) % max)}
              className="grid size-12 place-items-center rounded-full border border-[var(--color-ink)] text-[var(--color-ink)] transition hover:bg-[var(--color-ink)] hover:text-[var(--color-canvas)]"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              aria-label="Next"
              onClick={() => setI((p) => (p + 1) % max)}
              className="grid size-12 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)] transition hover:bg-[var(--color-charcoal)]"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="relative mt-14 grid grid-cols-1 items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[420px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={q.company}
                  initial={{ opacity: 0, scale: 0.92, rotate: -4 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.96, rotate: 4 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative size-full overflow-hidden rounded-full shadow-[0_24px_48px_rgba(20,20,19,0.12)]"
                >
                  <Image
                    src={q.photo}
                    alt={q.name}
                    fill
                    sizes="(max-width: 768px) 80vw, 420px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/40 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-ink)]">
                    <span className="size-1.5 rounded-full bg-[var(--color-signal)]" />
                    Client story
                  </div>
                </motion.div>
              </AnimatePresence>
              <svg
                className="pointer-events-none absolute -inset-6"
                viewBox="0 0 100 100"
                fill="none"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="49"
                  stroke="#F37338"
                  strokeWidth="0.4"
                  strokeDasharray="1 2"
                />
              </svg>
            </div>
          </div>

          <div className="md:col-span-7">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={q.company + "-text"}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5 }}
                className="font-display text-[clamp(1.5rem,3.3vw,2.4rem)] leading-[1.18] tracking-[-0.015em] text-balance"
              >
                <span className="text-[var(--color-signal)]">“</span>
                {q.quote}
                <span className="text-[var(--color-signal)]">”</span>
              </motion.blockquote>
            </AnimatePresence>
            <div className="mt-6 flex items-center gap-3">
              {Array.from({ length: q.rating }).map((_, idx) => (
                <Star
                  key={idx}
                  className="size-4 fill-[var(--color-signal)] text-[var(--color-signal)]"
                />
              ))}
            </div>
            <div className="mt-3 text-[15px] text-[var(--color-granite)]">
              <strong className="text-[var(--color-ink)]">{q.name}</strong> ·{" "}
              {q.role}
            </div>

            <div className="mt-10 flex items-center gap-2">
              {QUOTES.map((_, idx) => (
                <button
                  key={idx}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setI(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === i
                      ? "w-10 bg-[var(--color-signal-light)]"
                      : "w-4 bg-black/15"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
