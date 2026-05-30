"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { ArrowDown, Search, ShieldCheck, Zap, BadgeCheck } from "lucide-react";
import { PillLink } from "@/components/ui/PillButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PlaneIcon, CrateIcon } from "@/components/site/Logo";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const planeY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const planeX = useTransform(scrollYProgress, [0, 1], [0, 280]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden pt-32 md:pt-40"
    >
      {/* Subtle dot grid */}
      <div className="dot-grid absolute inset-0 -z-10 opacity-[0.4]" />

      {/* Watermark */}
      <div className="pointer-events-none absolute -left-6 top-24 -z-10 hidden md:block">
        <span className="watermark text-[18vw] leading-none">cargo</span>
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <Eyebrow>Air freight network · Indonesia</Eyebrow>

            <motion.h1
              style={{ y: titleY }}
              className="font-display mt-6 text-[clamp(2.6rem,7vw,5.5rem)] leading-[1] tracking-[-0.025em] text-balance"
            >
              <span className="block">Terbangkan</span>
              <span className="block">
                <Italic>kargo Anda</Italic> ke seluruh
              </span>
              <span className="relative inline-block">
                penjuru Nusantara
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    delay: 0.9,
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute -bottom-2 left-0 block h-[6px] w-full origin-left rounded-full bg-[var(--color-signal-light)]"
                />
              </span>
              .
            </motion.h1>

            {/* Tagline pills */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mt-7 flex flex-wrap items-center gap-2.5 text-[13px]"
            >
              <TaglinePill icon={Zap} label="Cepat" />
              <Dot />
              <TaglinePill icon={ShieldCheck} label="Aman" />
              <Dot />
              <TaglinePill icon={BadgeCheck} label="Terpercaya" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="mt-7 max-w-xl text-[17px] leading-[1.55] text-[var(--color-granite)] text-pretty"
            >
              Garda Cargo adalah partner logistik udara untuk perusahaan,
              ekspor-impor, dan UMKM yang menuntut pengiriman cepat, aman, dan
              terpercaya. Same day, next day, hingga project cargo dengan SLA
              tertulis.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <PillLink href="/quote" variant="ink" size="lg" arrow>
                Cek Tarif Sekarang
              </PillLink>
              <PillLink href="/tracking" variant="outline" size="lg">
                Lacak Resi
              </PillLink>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="mt-14 grid grid-cols-3 gap-6 border-t border-black/10 pt-8"
            >
              {[
                { k: "12K+", v: "Shipment per bulan" },
                { k: "75+", v: "Kota dijangkau" },
                { k: "99.4%", v: "On-time delivery" },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="font-display text-[clamp(1.6rem,3.6vw,2.4rem)] font-medium">
                    {s.k}
                  </dt>
                  <dd className="mt-1 text-[13px] text-[var(--color-slate)]">
                    {s.v}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Air freight orbit */}
          <div className="relative md:col-span-5 min-h-[460px] md:min-h-[600px]">
            <AirFreightOrbit planeX={planeX} planeY={planeY} />
          </div>
        </div>
      </div>

      {/* Tracking quick search bar */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mx-auto mt-20 max-w-7xl px-6 md:px-12"
      >
        <div className="relative overflow-hidden rounded-[var(--radius-stadium)] bg-[var(--color-ink)] p-6 text-[var(--color-canvas)] md:p-10">
          <div className="absolute -right-24 -top-32 size-96 rounded-full bg-gradient-to-br from-[var(--color-signal-light)]/40 to-transparent blur-3xl" />
          <div className="relative grid items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow tone="cream">Quick tracking</Eyebrow>
              <h3 className="font-display mt-3 text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.05]">
                Pantau pergerakan kargo Anda real-time.
              </h3>
            </div>
            <form
              className="md:col-span-7 flex w-full items-center gap-3 rounded-full bg-white/10 p-2 pl-6 backdrop-blur"
              onSubmit={(e) => e.preventDefault()}
            >
              <Search className="size-4 text-white/60" />
              <input
                type="text"
                placeholder="Masukkan nomor resi (contoh: GC-2026-04812)"
                className="w-full bg-transparent text-[15px] text-white placeholder:text-white/55 focus:outline-none"
              />
              <PillLink
                href="/tracking"
                variant="signal"
                size="md"
                className="!rounded-full"
                arrow
              >
                Lacak
              </PillLink>
            </form>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-12 flex justify-center text-[12px] uppercase tracking-[0.2em] text-[var(--color-slate)]"
      >
        <span className="inline-flex items-center gap-2">
          <ArrowDown className="size-3.5 animate-bounce" /> Scroll untuk
          mengeksplor
        </span>
      </motion.div>
    </section>
  );
}

function Italic({ children }: { children: React.ReactNode }) {
  return (
    <span className="italic font-normal text-[var(--color-signal)]">
      {children}
    </span>
  );
}

function Dot() {
  return <span className="text-[var(--color-signal-light)]">•</span>;
}

function TaglinePill({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 font-semibold text-[var(--color-ink)] shadow-[0_2px_8px_rgba(20,20,19,0.04)]">
      <Icon className="size-3.5 text-[var(--color-signal)]" strokeWidth={2.2} />
      {label}
    </span>
  );
}

function AirFreightOrbit({
  planeX,
  planeY,
}: {
  planeX: MotionValue<number>;
  planeY: MotionValue<number>;
}) {
  return (
    <div className="absolute inset-0">
      {/* Big circle: cargo aircraft photo */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-0 top-4 size-[min(85%,460px)] overflow-hidden rounded-full shadow-[0_24px_48px_rgba(20,20,19,0.14)] md:right-4"
      >
        <Image
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=80"
          alt="Cargo plane in flight"
          fill
          sizes="(max-width: 768px) 80vw, 460px"
          className="object-cover"
          priority
        />
        {/* Warm tint */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#cf4500]/20 via-transparent to-[#0b1c3d]/40 mix-blend-multiply" />
        {/* dotted globe overlay */}
        <Globe />

        {/* Satellite CTA */}
        <motion.a
          href="/services"
          aria-label="Eksplor layanan"
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -bottom-4 -right-4 grid size-20 place-items-center rounded-full bg-white text-[var(--color-ink)] shadow-[0_8px_24px_rgba(20,20,19,0.18)] hover:bg-[var(--color-ink)] hover:text-[var(--color-canvas)]"
        >
          <span className="text-[22px]">→</span>
        </motion.a>

        {/* corner badges */}
        <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-ink)]">
          <span className="size-1.5 rounded-full bg-[var(--color-signal)]" />
          Air freight
        </span>
      </motion.div>

      {/* Orbit arcs */}
      <svg
        viewBox="0 0 600 600"
        className="absolute inset-0 -z-0 h-full w-full"
        fill="none"
      >
        <motion.path
          d="M -60 480 C 100 320, 320 80, 600 60"
          stroke="#F37338"
          strokeWidth="1.4"
          strokeDasharray="4 6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M -100 600 C 50 500, 200 380, 460 320"
          stroke="#141413"
          strokeOpacity="0.25"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.4, duration: 2 }}
        />
      </svg>

      {/* Plane (small ink circle) following arc */}
      <motion.div
        style={{ x: planeX, y: planeY }}
        className="absolute bottom-12 left-2 grid size-16 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)] shadow-[0_18px_40px_rgba(20,20,19,0.25)] float-slow"
      >
        <PlaneIcon className="size-7 -rotate-45" />
      </motion.div>

      {/* Crate satellite */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute right-0 top-1/2 -translate-y-1/2 grid size-14 place-items-center rounded-full bg-white text-[var(--color-ink)] shadow-[0_12px_24px_rgba(20,20,19,0.12)] md:-right-4"
      >
        <CrateIcon className="size-6" />
      </motion.div>

      {/* Floating chips */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute left-1 top-10 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12px] shadow-[0_6px_18px_rgba(20,20,19,0.08)]"
      >
        <span className="relative grid size-2.5 place-items-center">
          <span className="absolute inset-0 rounded-full bg-[var(--color-signal-light)]" />
          <span className="relative size-2.5 rounded-full bg-[var(--color-signal)]" />
        </span>
        Live · CGK → UPG · ETA 2j 14m
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-32 right-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12px] shadow-[0_6px_18px_rgba(20,20,19,0.08)] md:bottom-6"
      >
        <span className="size-2.5 rounded-full bg-[var(--color-electric)]" />
        SLA 99.4% on-time
      </motion.div>
    </div>
  );
}

function Globe() {
  return (
    <svg
      viewBox="0 0 400 400"
      className="absolute inset-0 h-full w-full text-white/30 mix-blend-overlay"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <circle cx="200" cy="200" r="160" />
      <ellipse cx="200" cy="200" rx="160" ry="60" />
      <ellipse cx="200" cy="200" rx="160" ry="110" />
      <ellipse cx="200" cy="200" rx="60" ry="160" />
      <ellipse cx="200" cy="200" rx="110" ry="160" />
      <line x1="40" y1="200" x2="360" y2="200" />
      <line x1="200" y1="40" x2="200" y2="360" />
    </svg>
  );
}
