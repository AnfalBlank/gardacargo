"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/PillButton";
import { Check, MapPin, Plane, Search, Warehouse } from "lucide-react";

type Status = "Pending" | "Pickup" | "Warehouse" | "In Transit" | "Arrived" | "Delivered";

const TIMELINE: { status: Status; time: string; place: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }[] = [
  { status: "Pickup", time: "08:14", place: "Pickup di Pulogadung, Jakarta", icon: MapPin },
  { status: "Warehouse", time: "11:32", place: "Diterima Garda Hub Soekarno-Hatta", icon: Warehouse },
  { status: "In Transit", time: "13:50", place: "Departed CGK → UPG (GA-617)", icon: Plane },
  { status: "Arrived", time: "16:42", place: "Mendarat di Sultan Hasanuddin (UPG)", icon: Check },
  { status: "Delivered", time: "—", place: "Estimasi tiba alamat: 18:30", icon: Check },
];

export function Tracking() {
  const [code, setCode] = useState("GC-2026-04812");
  const [stage, setStage] = useState<number>(2);
  const [done, setDone] = useState(true);

  return (
    <section
      id="tracking"
      className="relative bg-[var(--color-canvas-lifted)] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow>Live tracking</Eyebrow>
            <h2 className="font-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.04] tracking-[-0.02em]">
              Tahu persis di mana
              <br />
              <span className="italic font-normal text-[var(--color-signal)]">
                kargo Anda berada.
              </span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="max-w-md text-[16px] leading-[1.55] text-[var(--color-granite)]">
              Sistem tracking real-time terhubung ke maskapai, hub, dan kurir
              last-mile. Tidak ada lagi kebingungan &ldquo;sampai mana
              barangnya&rdquo;.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Tracking input + status card */}
          <div className="md:col-span-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
                setStage(2);
              }}
              className="overflow-hidden rounded-[28px] border border-black/5 bg-[var(--color-canvas)] p-6 shadow-[0_24px_48px_rgba(20,20,19,0.06)]"
            >
              <Eyebrow>Track resi</Eyebrow>
              <div className="mt-4 flex items-center gap-3 rounded-full border border-black/15 bg-white px-4 py-1.5">
                <Search className="size-4 text-[var(--color-slate)]" />
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Masukkan nomor resi"
                  className="w-full bg-transparent py-2 text-[15px] focus:outline-none"
                />
              </div>
              <div className="mt-4 flex items-center gap-3">
                <PillButton type="submit" variant="ink" arrow>
                  Lacak
                </PillButton>
                <span className="text-[12px] text-[var(--color-slate)]">
                  Coba nomor demo: GC-2026-04812
                </span>
              </div>

              <AnimatePresence>
                {done ? (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-6 rounded-3xl bg-[var(--color-ink)] p-5 text-[var(--color-canvas)]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Eyebrow tone="cream">Resi {code}</Eyebrow>
                        <h3 className="font-display mt-2 text-[22px]">
                          CGK → UPG · 14kg
                        </h3>
                      </div>
                      <span className="rounded-full bg-[var(--color-signal-light)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
                        In Transit
                      </span>
                    </div>
                    <div className="mt-5 grid grid-cols-3 gap-3 text-[13px]">
                      <Mini label="Pengirim" value="PT Tanjung Niaga" />
                      <Mini label="Penerima" value="CV Karya Bahari" />
                      <Mini label="ETA" value="Hari ini 18:30" />
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </form>
          </div>

          {/* Timeline */}
          <div className="md:col-span-7">
            <div className="relative overflow-hidden rounded-[28px] border border-black/5 bg-[var(--color-canvas)] p-6 md:p-8">
              <Eyebrow>Timeline</Eyebrow>
              <ol className="mt-6 space-y-1">
                {TIMELINE.map((step, i) => (
                  <motion.li
                    key={step.status}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    onClick={() => setStage(i)}
                    className="group flex cursor-pointer items-start gap-5 rounded-2xl px-2 py-3 transition-colors hover:bg-[var(--color-canvas-lifted)]"
                  >
                    <div className="relative flex flex-col items-center">
                      <div
                        className={`grid size-11 place-items-center rounded-full transition-colors ${
                          i <= stage
                            ? "bg-[var(--color-ink)] text-[var(--color-canvas)]"
                            : "bg-white text-[var(--color-slate)] ring-1 ring-black/10"
                        }`}
                      >
                        <step.icon className="size-4" strokeWidth={1.8} />
                      </div>
                      {i !== TIMELINE.length - 1 ? (
                        <span
                          className={`mt-1 h-12 w-px ${
                            i < stage
                              ? "bg-[var(--color-ink)]"
                              : "bg-black/10 [background-image:linear-gradient(to_bottom,#141413_50%,transparent_50%)] [background-size:1px_8px] [background-repeat:repeat-y]"
                          }`}
                        />
                      ) : null}
                    </div>
                    <div className="flex-1 pt-1.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-display text-[18px] tracking-tight">
                          {step.status}
                        </span>
                        <span className="text-[12px] tabular-nums text-[var(--color-slate)]">
                          {step.time}
                        </span>
                      </div>
                      <p className="mt-1 text-[14px] text-[var(--color-granite)]">
                        {step.place}
                      </p>
                    </div>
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

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.18em] text-white/55">
        {label}
      </div>
      <div className="mt-1 text-[14px]">{value}</div>
    </div>
  );
}
