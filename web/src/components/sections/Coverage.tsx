"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillLink } from "@/components/ui/PillButton";
import { CITIES } from "@/data/coverage";
import { CoverageMap } from "@/components/map/CoverageMap";

export function Coverage() {
  const [active, setActive] = useState<string | null>("CGK");

  return (
    <section
      id="coverage"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow>Coverage area</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2rem,4.8vw,3.8rem)] leading-[1.04] tracking-[-0.02em]">
              Sabang sampai Merauke,
              <br />
              <span className="italic font-normal text-[var(--color-signal)]">
                satu jaringan udara.
              </span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-[15px] leading-[1.6] text-[var(--color-granite)]">
              16 hub utama dan 75+ kota dengan rute pesawat reguler. Pilih asal
              dan tujuan, kami yang menerbangkan.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {CITIES.slice(0, 5).map((c) => (
                <span
                  key={c.slug}
                  className="inline-flex items-center rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-[12px] font-medium"
                >
                  {c.city}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14">
          <CoverageMap activeCode={active} onActiveChange={setActive} />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[14px] text-[var(--color-granite)]">
            Tidak menemukan kota Anda? Kirim permintaan rute kustom.
          </p>
          <div className="flex gap-3">
            <PillLink href="/coverage" variant="ink" arrow>
              Eksplor coverage
            </PillLink>
            <PillLink href="/quote" variant="outline">
              Cek estimasi
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}
