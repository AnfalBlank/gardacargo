import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { Tracking } from "@/components/sections/Tracking";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillLink } from "@/components/ui/PillButton";

export const metadata: Metadata = {
  title: "Tracking Pengiriman",
  description:
    "Lacak nomor resi Garda Cargo secara real-time. Lihat status pickup, in-transit, arrival, hingga delivered.",
};

const STATUSES = [
  {
    label: "Pending",
    desc: "Booking dibuat, menunggu pickup oleh kurir kami.",
  },
  {
    label: "Pickup",
    desc: "Kurir telah menjemput kargo dari alamat asal.",
  },
  {
    label: "Warehouse",
    desc: "Kargo diterima di hub origin, ditimbang, dan masuk manifest.",
  },
  {
    label: "In Transit",
    desc: "Kargo sedang dalam penerbangan menuju kota tujuan.",
  },
  {
    label: "Arrived",
    desc: "Kargo telah tiba di hub destinasi, sedang dipersiapkan untuk last mile.",
  },
  {
    label: "Delivered",
    desc: "Kargo telah diterima penerima, dengan bukti foto dan tanda tangan.",
  },
];

export default function TrackingPage() {
  return (
    <>
      <PageHero
        eyebrow="Live tracking"
        title={
          <>
            Tahu persis di mana
            <br />
            <span className="italic font-normal text-[var(--color-signal)]">
              kargo Anda berada.
            </span>
          </>
        }
        description="Sistem tracking real-time terhubung ke maskapai, hub, dan kurir last-mile. Setiap pergerakan terekam dalam timeline."
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Tracking" },
        ]}
      />

      <Tracking />

      <section className="py-16 md:py-24 bg-[var(--color-canvas-lifted)]">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow>Status pengiriman</Eyebrow>
              <h2 className="font-display mt-4 text-[clamp(1.8rem,3.6vw,2.8rem)] tracking-[-0.02em]">
                Enam tahap dari pickup hingga{" "}
                <span className="italic font-normal text-[var(--color-signal)]">
                  delivered.
                </span>
              </h2>
            </div>
            <div className="md:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STATUSES.map((s, i) => (
                <div
                  key={s.label}
                  className="rounded-[28px] border border-black/5 bg-[var(--color-canvas)] p-6"
                >
                  <span className="grid size-9 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)] text-[12px] font-bold">
                    0{i + 1}
                  </span>
                  <h3 className="font-display mt-4 text-[20px] tracking-tight">
                    {s.label}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[var(--color-granite)]">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="rounded-[var(--radius-stadium)] bg-[var(--color-ink)] p-8 text-[var(--color-canvas)] md:p-14">
            <Eyebrow tone="cream">Notifikasi otomatis</Eyebrow>
            <h2 className="font-display mt-4 max-w-2xl text-[clamp(1.6rem,3.2vw,2.4rem)] tracking-[-0.02em]">
              Setiap perubahan status dikirim ke email & WhatsApp Anda.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink href="/quote" variant="signal" arrow>
                Mulai kirim sekarang
              </PillLink>
              <PillLink
                href="https://wa.me/6281190007777"
                external
                variant="outline"
                className="!bg-transparent !text-[var(--color-canvas)] !border-white/40"
              >
                Chat CS
              </PillLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
