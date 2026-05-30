import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { ContactForm } from "@/components/site/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Mail, MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { PillLink } from "@/components/ui/PillButton";

export const metadata: Metadata = {
  title: "Kontak Garda Cargo",
  description:
    "Hubungi tim Garda Cargo via WhatsApp, telepon, email, atau datang langsung ke kantor kami di area cargo Soekarno-Hatta.",
};

const OFFICES = [
  {
    city: "Jakarta — Main Hub",
    address:
      "Jl. Logistik Nusantara No. 12, Soekarno-Hatta Cargo Area, Tangerang",
    phone: "+62 811 9000 7777",
    hours: "24/7 operational",
  },
  {
    city: "Surabaya — Hub Jawa",
    address: "Komplek Cargo Juanda, Jl. Cargo Utama No. 5, Sidoarjo",
    phone: "+62 811 8500 6666",
    hours: "24/7 operational",
  },
  {
    city: "Makassar — East Hub",
    address: "Cargo Terminal Hasanuddin, Jl. Garuda No. 8, Maros",
    phone: "+62 811 8400 5555",
    hours: "24/7 operational",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title={
          <>
            Mari{" "}
            <span className="italic font-normal text-[var(--color-signal)]">
              ngobrol
            </span>{" "}
            tentang kebutuhan Anda.
          </>
        }
        description="Kami merespon di bawah 5 menit pada jam kerja. Untuk urgent shipment di luar jam kerja, gunakan WhatsApp."
        breadcrumbs={[{ label: "Beranda", href: "/" }, { label: "Kontak" }]}
      />

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <ContactCard
              icon={MessageCircle}
              title="WhatsApp"
              value="+62 811 9000 7777"
              cta="Chat sekarang"
              href="https://wa.me/6281190007777"
            />
            <ContactCard
              icon={Phone}
              title="Telepon"
              value="+62 21 5599 8800"
              cta="Hubungi"
              href="tel:+622155998800"
            />
            <ContactCard
              icon={Mail}
              title="Email"
              value="hello@gardacargo.id"
              cta="Kirim email"
              href="mailto:hello@gardacargo.id"
            />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow>Kirim pesan</Eyebrow>
            <h2 className="font-display mt-4 text-[clamp(1.8rem,3.6vw,2.8rem)] tracking-[-0.02em]">
              Tim CS akan merespon segera.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.6] text-[var(--color-granite)]">
              Untuk request quotation lebih spesifik, gunakan halaman cek tarif
              yang sudah ada field detail kargo.
            </p>
            <PillLink href="/quote" variant="ink" className="mt-6" arrow>
              Cek tarif sekarang
            </PillLink>
          </div>
          <div className="md:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-canvas-lifted)] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <Eyebrow>Kantor kami</Eyebrow>
          <h2 className="font-display mt-4 text-[clamp(1.8rem,3.6vw,2.8rem)] tracking-[-0.02em]">
            Tiga hub utama di tiga zona Indonesia.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {OFFICES.map((o) => (
              <div
                key={o.city}
                className="rounded-[28px] border border-black/5 bg-[var(--color-canvas)] p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)]">
                    <MapPin className="size-4" strokeWidth={1.7} />
                  </span>
                  <h3 className="font-display text-[18px] tracking-tight">
                    {o.city}
                  </h3>
                </div>
                <p className="mt-4 text-[14px] leading-[1.55] text-[var(--color-granite)]">
                  {o.address}
                </p>
                <div className="mt-5 space-y-2 text-[13px] text-[var(--color-slate)]">
                  <span className="flex items-center gap-2">
                    <Phone className="size-3.5" />
                    {o.phone}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="size-3.5" />
                    {o.hours}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ContactCard({
  icon: Icon,
  title,
  value,
  cta,
  href,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  value: string;
  cta: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group flex items-center justify-between gap-4 rounded-[28px] border border-black/5 bg-[var(--color-canvas-lifted)] p-6 transition hover:-translate-y-0.5 hover:shadow-[0_24px_48px_rgba(20,20,19,0.06)]"
    >
      <div className="flex items-center gap-4">
        <span className="grid size-12 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)]">
          <Icon className="size-5" strokeWidth={1.7} />
        </span>
        <div>
          <div className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-slate)]">
            {title}
          </div>
          <div className="font-display text-[18px] tracking-tight">
            {value}
          </div>
        </div>
      </div>
      <span className="text-[13px] font-medium underline-offset-4 group-hover:underline">
        {cta}
      </span>
    </a>
  );
}
