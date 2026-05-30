import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/site/PageHero";
import { About } from "@/components/sections/About";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Award, BadgeCheck, ShieldCheck, Users } from "lucide-react";
import { PillLink } from "@/components/ui/PillButton";

export const metadata: Metadata = {
  title: "Tentang Garda Cargo",
  description:
    "Sejak 2014, Garda Cargo membangun jaringan logistik udara terpercaya di Indonesia. Kenali tim, vision, mission, dan legalitas kami.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Aman",
    desc: "Setiap kargo dilacak, disegel, dan ditangani staff bersertifikasi.",
  },
  {
    icon: Award,
    title: "Cepat",
    desc: "First-flight priority dan jaringan hub strategis untuk SLA terjamin.",
  },
  {
    icon: BadgeCheck,
    title: "Terpercaya",
    desc: "Kontrak SLA tertulis, klaim transparan, dan reporting bulanan.",
  },
  {
    icon: Users,
    title: "Partner",
    desc: "Account manager dedicated yang memahami flow bisnis Anda.",
  },
];

const LICENSES = [
  { code: "NIB · 2024-3210", label: "Nomor Induk Berusaha" },
  { code: "SIUJPT · 089/JT/2024", label: "Surat Izin Usaha Jasa Pengurusan Transportasi" },
  { code: "IATA · CASS-VID-2026", label: "IATA Cargo Agent" },
  { code: "ALFI Member · 2025", label: "Asosiasi Logistik & Forwarder Indonesia" },
];

const TEAM = [
  {
    name: "Bagas Maulana",
    role: "Founder & CEO",
    photo:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Larasati Wijaya",
    role: "COO",
    photo:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Reza Pratama",
    role: "Head of Air Operations",
    photo:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Indah Permata",
    role: "Head of Customer Success",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang Garda"
        title={
          <>
            Cargo udara{" "}
            <span className="italic font-normal text-[var(--color-signal)]">
              cepat, aman, terpercaya
            </span>{" "}
            sejak 2014.
          </>
        }
        description="Kami partner logistik udara untuk perusahaan dan UMKM. Dibangun oleh operator gudang, dispatcher maskapai, dan engineer software."
        breadcrumbs={[{ label: "Beranda", href: "/" }, { label: "Tentang" }]}
      />

      {/* Values */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="rounded-[28px] border border-black/5 bg-[var(--color-canvas-lifted)] p-6"
              >
                <span className="grid size-12 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)]">
                  <v.icon className="size-5" strokeWidth={1.6} />
                </span>
                <h3 className="font-display mt-4 text-[20px]">{v.title}</h3>
                <p className="mt-2 text-[14px] text-[var(--color-granite)]">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Mission */}
      <section className="bg-[var(--color-ink)] py-20 text-[var(--color-canvas)] md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12 grid gap-12 md:grid-cols-2">
          <div>
            <Eyebrow tone="cream">Vision</Eyebrow>
            <p className="font-display mt-5 text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.1] tracking-[-0.02em]">
              Menjadi tulang punggung logistik udara Indonesia yang menyatukan
              17.000+ pulau dalam satu jaringan harian.
            </p>
          </div>
          <div>
            <Eyebrow tone="cream">Mission</Eyebrow>
            <ul className="mt-5 space-y-3 text-[16px] leading-[1.55] text-white/80">
              <li>• Memberikan SLA tertulis untuk setiap shipment.</li>
              <li>• Transparan dalam harga, status, dan klaim.</li>
              <li>• Mempersiapkan tim & sistem untuk skala enterprise.</li>
              <li>• Menggunakan teknologi terbuka untuk integrasi pelanggan.</li>
            </ul>
          </div>
        </div>
      </section>

      <About />

      {/* Team */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <Eyebrow>Team</Eyebrow>
          <h2 className="font-display mt-4 text-[clamp(1.8rem,3.6vw,2.8rem)] tracking-[-0.02em]">
            Operator yang membangun Garda dari dalam.
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
            {TEAM.map((m) => (
              <div key={m.name}>
                <div className="relative aspect-square w-full overflow-hidden rounded-full">
                  <Image
                    src={m.photo}
                    alt={m.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/30 via-transparent to-transparent" />
                </div>
                <h3 className="font-display mt-5 text-[18px]">{m.name}</h3>
                <p className="text-[13px] text-[var(--color-slate)]">
                  {m.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legalitas */}
      <section className="bg-[var(--color-canvas-lifted)] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow>Legalitas</Eyebrow>
              <h2 className="font-display mt-4 text-[clamp(1.8rem,3.6vw,2.8rem)] tracking-[-0.02em]">
                Berbadan hukum, terdaftar, terverifikasi.
              </h2>
              <PillLink href="/contact" variant="ink" className="mt-6" arrow>
                Hubungi tim legal
              </PillLink>
            </div>
            <div className="md:col-span-7 grid grid-cols-1 gap-3">
              {LICENSES.map((l) => (
                <div
                  key={l.code}
                  className="flex items-start gap-4 rounded-3xl bg-[var(--color-canvas)] p-5"
                >
                  <span className="grid size-10 place-items-center rounded-full bg-[var(--color-signal)] text-white">
                    <BadgeCheck className="size-5" strokeWidth={2} />
                  </span>
                  <div>
                    <div className="font-display text-[16px] tracking-tight">
                      {l.label}
                    </div>
                    <div className="text-[12px] text-[var(--color-slate)]">
                      {l.code}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
