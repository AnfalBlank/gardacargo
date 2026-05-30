"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillLink } from "@/components/ui/PillButton";
import { cn } from "@/lib/cn";
import { SERVICES } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow>Layanan</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2rem,5vw,4rem)] leading-[1.02] tracking-[-0.02em] text-balance">
              Satu jaringan udara,
              <br />
              <span className="italic font-normal text-[var(--color-signal)]">
                delapan jenis pengiriman.
              </span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="max-w-md text-[16px] leading-[1.55] text-[var(--color-granite)]">
              Mulai dari paket UMKM same day hingga project cargo enterprise.
              Setiap layanan dilengkapi tracking real-time, SLA, dan asuransi
              opsional.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PillLink href="/services" variant="ink" arrow>
                Semua layanan
              </PillLink>
              <PillLink href="/quote" variant="outline">
                Konsultasi
              </PillLink>
            </div>
          </div>
        </div>

        {/* Constellation grid */}
        <div className="relative mt-20">
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
            preserveAspectRatio="none"
            viewBox="0 0 1200 900"
            fill="none"
          >
            <motion.path
              d="M150 200 C 350 80, 600 320, 950 180 C 1100 140, 1180 240, 1100 380"
              stroke="#F37338"
              strokeWidth="1.2"
              strokeDasharray="3 7"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M100 600 C 380 460, 700 700, 1000 600"
              stroke="#141413"
              strokeOpacity="0.18"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            />
          </svg>

          <div className="grid grid-cols-2 gap-x-6 gap-y-16 md:grid-cols-4 md:gap-y-24">
            {SERVICES.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[number];
  index: number;
}) {
  const Icon = service.icon;
  const yClass =
    index % 4 === 1
      ? "md:translate-y-12"
      : index % 4 === 2
        ? "md:translate-y-6"
        : index % 4 === 3
          ? "md:translate-y-20"
          : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: 0.05 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(yClass)}
    >
      <Link
        href={`/services/${service.slug}`}
        className="group relative block"
      >
        <div className="relative mx-auto aspect-square w-full max-w-[260px]">
          <div
            className={cn(
              "relative h-full w-full overflow-hidden rounded-full shadow-[0_24px_48px_rgba(20,20,19,0.08)] transition-transform duration-500 group-hover:scale-[1.03]",
              index % 2 === 0 ? "-rotate-2" : "rotate-2",
            )}
          >
            <Image
              src={service.image}
              alt={service.title}
              fill
              sizes="260px"
              className="object-cover"
            />
            {/* color tint */}
            <div
              className={cn(
                "absolute inset-0 bg-gradient-to-br mix-blend-multiply",
                service.tone,
              )}
            />
            <div className="absolute inset-0 bg-[var(--color-ink)]/15" />
            <div className="absolute inset-0 grid place-items-center text-white/90">
              <Icon className="size-14 drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]" strokeWidth={1.4} />
            </div>
            <div className="absolute -inset-x-10 -top-1/2 h-full rotate-12 bg-white/15 blur-2xl transition-transform duration-700 group-hover:translate-x-1/4" />
          </div>

          <div className="absolute -bottom-2 -right-2 grid size-14 place-items-center rounded-full bg-white text-[var(--color-ink)] shadow-[0_8px_24px_rgba(20,20,19,0.16)] transition-all duration-500 group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-canvas)]">
            <ArrowUpRight className="size-5" strokeWidth={2} />
          </div>

          <span className="absolute left-2 top-2 grid size-9 place-items-center rounded-full bg-white/90 text-[12px] font-semibold backdrop-blur">
            0{index + 1}
          </span>
        </div>

        <div className="mt-7 px-2 text-center md:text-left">
          <Eyebrow>Service</Eyebrow>
          <h3 className="font-display mt-3 text-[22px] leading-[1.15] tracking-tight">
            {service.title}
          </h3>
          <p className="mt-2 text-[14px] leading-[1.5] text-[var(--color-granite)]">
            {service.short}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
