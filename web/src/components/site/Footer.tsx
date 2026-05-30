import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { SERVICES } from "@/data/services";

const COL_SUPPORT = [
  { label: "Cek Tarif Pengiriman", href: "/quote" },
  { label: "Lacak Resi", href: "/tracking" },
  { label: "Hubungi Customer Service", href: "/contact" },
  { label: "Pusat Bantuan", href: "/contact" },
];

const COL_COMPANY = [
  { label: "Tentang Garda Cargo", href: "/about" },
  { label: "Legalitas Perusahaan", href: "/about" },
  { label: "Coverage Area", href: "/coverage" },
  { label: "Karir", href: "/about" },
  { label: "Press & Media", href: "/insight" },
  { label: "Insight", href: "/insight" },
];

const COL_LEGAL = [
  { label: "Syarat & Ketentuan", href: "/about" },
  { label: "Kebijakan Privasi", href: "/about" },
  { label: "Klaim & Asuransi", href: "/contact" },
  { label: "Cookie", href: "/about" },
];

export function Footer() {
  return (
    <footer className="relative bg-[var(--color-ink)] text-[var(--color-canvas)]">
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-24 md:px-12 md:pb-32 md:pt-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Logo size="md" tone="cream" />
            <h2 className="font-display mt-10 max-w-2xl text-[clamp(2.4rem,4.6vw,4.5rem)] font-medium leading-[1.02]">
              Tim kami selalu siap menerbangkan barang Anda kapan saja.
            </h2>
            <div className="mt-10 flex flex-col gap-5 text-[15px] text-white/75">
              <span className="inline-flex items-center gap-3">
                <MapPin className="size-4" />
                Jl. Logistik Nusantara No. 12, Soekarno-Hatta Cargo Area, Jakarta
              </span>
              <span className="inline-flex items-center gap-3">
                <Phone className="size-4" />
                +62 811 9000 7777 — 24 jam, 7 hari
              </span>
              <span className="inline-flex items-center gap-3">
                <Mail className="size-4" />
                hello@gardacargo.id
              </span>
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-10 sm:grid-cols-2">
            <FooterCol title="Butuh bantuan?">
              {COL_SUPPORT.map((item) => (
                <FooterLink key={item.label} href={item.href}>
                  <span className="inline-flex items-center gap-2">
                    {item.label}
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Layanan">
              {SERVICES.map((s) => (
                <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                  {s.title}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Perusahaan">
              {COL_COMPANY.map((item) => (
                <FooterLink key={item.label} href={item.href}>
                  {item.label}
                </FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Legal">
              {COL_LEGAL.map((item) => (
                <FooterLink key={item.label} href={item.href}>
                  {item.label}
                </FooterLink>
              ))}
            </FooterCol>
          </div>
        </div>

        <div className="mt-20 h-px w-full bg-white/15" />

        <div className="mt-8 flex flex-col items-start justify-between gap-6 text-[13px] text-white/60 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} PT Garda Cargo Nusantara. All rights
            reserved.
          </p>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-white/80 hover:bg-white/10">
              Bahasa Indonesia
              <span className="text-white/60">▾</span>
            </button>
            <SocialDot label="LI" />
            <SocialDot label="FB" />
            <SocialDot label="X" />
            <SocialDot label="YT" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="mb-4 text-[12px] font-bold uppercase tracking-[0.18em] text-white/55">
        {title}
      </h4>
      <ul className="space-y-3 text-[14px] font-[450] text-white/85">
        {children}
      </ul>
    </div>
  );
}

function FooterLink({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className="inline-block transition-colors hover:text-[var(--color-signal-light)]"
      >
        {children}
      </Link>
    </li>
  );
}

function SocialDot({ label }: { label: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="grid size-9 place-items-center rounded-full border border-white/30 text-[11px] font-bold text-white/85 hover:bg-white hover:text-[var(--color-ink)]"
    >
      {label}
    </a>
  );
}
