import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillLink } from "@/components/ui/PillButton";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Layanan Kargo Udara",
  description:
    "Eksplor 8 layanan logistik udara Garda Cargo: cargo udara reguler, same day, next day, project cargo, heavy cargo, dangerous goods, corporate logistics, dan warehouse & distribution.",
};

export default function ServicesIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Semua layanan"
        title={
          <>
            Pilih layanan kargo udara
            <br />
            <span className="italic font-normal text-[var(--color-signal)]">
              yang sesuai bisnis Anda.
            </span>
          </>
        }
        description="Setiap layanan punya SLA, cut-off, dan handling-standar yang ditulis transparan. Klik kartu untuk melihat detail, use case, dan FAQ-nya."
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan" },
        ]}
      >
        <div className="rounded-[28px] bg-[var(--color-ink)] p-6 text-[var(--color-canvas)]">
          <Eyebrow tone="cream">Butuh bantuan memilih?</Eyebrow>
          <p className="mt-3 text-[14px] text-white/80">
            Tim sales kami akan rekomendasikan layanan terbaik berdasarkan
            volume dan rute Anda.
          </p>
          <div className="mt-5">
            <PillLink href="/quote" variant="signal" arrow>
              Konsultasi gratis
            </PillLink>
          </div>
        </div>
      </PageHero>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group relative flex items-stretch gap-6 overflow-hidden rounded-[var(--radius-stadium)] border border-black/5 bg-[var(--color-canvas-lifted)] p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(20,20,19,0.08)]"
                >
                  <div
                    className={`relative aspect-square w-32 shrink-0 overflow-hidden rounded-full text-white/85`}
                  >
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="128px"
                      className="object-cover"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${s.tone} mix-blend-multiply`}
                    />
                    <div className="absolute inset-0 bg-[var(--color-ink)]/15" />
                    <div className="absolute inset-0 grid place-items-center text-white">
                      <Icon className="size-10 drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]" strokeWidth={1.4} />
                    </div>
                    <span className="absolute left-2 top-2 grid size-7 place-items-center rounded-full bg-white/90 text-[11px] font-semibold text-[var(--color-ink)]">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex-1">
                    <Eyebrow>Service</Eyebrow>
                    <h2 className="font-display mt-3 text-[24px] tracking-tight">
                      {s.title}
                    </h2>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[var(--color-granite)]">
                      {s.short}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.16em] text-[var(--color-slate)]">
                      <span className="rounded-full border border-black/10 bg-white px-3 py-1">
                        SLA {s.sla}
                      </span>
                      <span className="rounded-full border border-black/10 bg-white px-3 py-1">
                        Cut-off {s.cutoff}
                      </span>
                    </div>
                  </div>
                  <div className="grid size-12 shrink-0 self-center place-items-center rounded-full border border-[var(--color-ink)] text-[var(--color-ink)] transition group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-canvas)]">
                    <ArrowUpRight className="size-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
