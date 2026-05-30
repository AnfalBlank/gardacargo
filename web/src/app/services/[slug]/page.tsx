import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, Clock, Package, Plane } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillLink } from "@/components/ui/PillButton";
import { ServiceFaq } from "@/components/site/ServiceFaq";
import { SERVICES, getService } from "@/data/services";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return { title: "Layanan tidak ditemukan" };
  return {
    title: s.title,
    description: s.short,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return notFound();

  const Icon = service.icon;
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow={`Layanan · ${service.title}`}
        title={
          <>
            {service.title}
            <span className="text-[var(--color-signal)]">.</span>
          </>
        }
        description={service.long}
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Layanan", href: "/services" },
          { label: service.title },
        ]}
      >
        <div
          className={`relative mx-auto aspect-square w-full max-w-[260px] overflow-hidden rounded-full shadow-[0_24px_48px_rgba(20,20,19,0.12)]`}
        >
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="260px"
            className="object-cover"
            priority
          />
          <div
            className={`absolute inset-0 bg-gradient-to-br ${service.tone} mix-blend-multiply`}
          />
          <div className="absolute inset-0 bg-[var(--color-ink)]/20" />
          <div className="absolute inset-0 grid place-items-center text-white">
            <Icon className="size-20 drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]" strokeWidth={1.2} />
          </div>
          <div className="absolute -bottom-2 -right-2 grid size-14 place-items-center rounded-full bg-white text-[var(--color-ink)] shadow">
            <ArrowUpRight className="size-5" />
          </div>
        </div>
      </PageHero>

      {/* Spec strip */}
      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Spec icon={Clock} label="SLA" value={service.sla} />
            <Spec icon={Plane} label="Cut-off" value={service.cutoff} />
            <Spec icon={Package} label="Berat" value={service.weight} />
            <Spec icon={Check} label="Tracking" value="Real-time" />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow>Benefit</Eyebrow>
              <h2 className="font-display mt-5 text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.06] tracking-[-0.02em]">
                Kenapa{" "}
                <span className="italic font-normal text-[var(--color-signal)]">
                  {service.title}
                </span>{" "}
                cocok untuk Anda?
              </h2>
            </div>
            <div className="md:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.benefits.map((b, i) => (
                  <div
                    key={b.title}
                    className="rounded-[28px] border border-black/5 bg-[var(--color-canvas-lifted)] p-6"
                  >
                    <span className="grid size-9 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)] text-[12px] font-semibold">
                      0{i + 1}
                    </span>
                    <h3 className="font-display mt-4 text-[20px] tracking-tight">
                      {b.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[var(--color-granite)]">
                      {b.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="bg-[var(--color-canvas-lifted)] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <Eyebrow>Use case</Eyebrow>
          <h2 className="font-display mt-5 text-[clamp(1.8rem,3.6vw,2.8rem)] leading-[1.06] tracking-[-0.02em]">
            Untuk siapa layanan ini dirancang.
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
            {service.useCases.map((u, i) => (
              <li
                key={u}
                className="flex items-center gap-4 rounded-full border border-black/5 bg-[var(--color-canvas)] px-5 py-4"
              >
                <span className="grid size-9 place-items-center rounded-full bg-[var(--color-signal)] text-white text-[13px] font-bold">
                  0{i + 1}
                </span>
                <span className="text-[15px]">{u}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <ServiceFaq items={service.faqs} />

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="relative overflow-hidden rounded-[var(--radius-stadium)] bg-[var(--color-ink)] p-8 text-[var(--color-canvas)] md:p-14">
            <div className="absolute -right-24 -top-32 size-96 rounded-full bg-gradient-to-br from-[var(--color-signal-light)]/40 to-transparent blur-3xl" />
            <div className="relative grid grid-cols-1 items-end gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <Eyebrow tone="cream">{service.title}</Eyebrow>
                <h2 className="font-display mt-4 text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.05]">
                  Siap menerbangkan kargo Anda hari ini?
                </h2>
              </div>
              <div className="md:col-span-5 flex flex-wrap gap-3 md:justify-end">
                <PillLink href="/quote" variant="signal" size="lg" arrow>
                  Cek tarif
                </PillLink>
                <PillLink
                  href="https://wa.me/6281190007777"
                  external
                  variant="outline"
                  size="lg"
                  className="!bg-transparent !text-[var(--color-canvas)] !border-white/40"
                >
                  Chat WhatsApp
                </PillLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <Eyebrow>Layanan lain</Eyebrow>
              <h2 className="font-display mt-4 text-[clamp(1.6rem,3vw,2.4rem)]">
                Kombinasikan untuk solusi end-to-end.
              </h2>
            </div>
            <PillLink href="/services" variant="outline" arrow>
              Semua layanan
            </PillLink>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            {others.map((o, i) => {
              const I = o.icon;
              return (
                <Link
                  key={o.slug}
                  href={`/services/${o.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-full transition-transform duration-500 group-hover:-translate-y-1">
                    <Image
                      src={o.image}
                      alt={o.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${o.tone} mix-blend-multiply`}
                    />
                    <div className="absolute inset-0 bg-[var(--color-ink)]/15" />
                    <div className="absolute inset-0 grid place-items-center text-white">
                      <I className="size-10 drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]" strokeWidth={1.4} />
                    </div>
                    <span className="absolute left-2 top-2 grid size-7 place-items-center rounded-full bg-white/90 text-[11px] font-semibold">
                      0{i + 1}
                    </span>
                    <div className="absolute -bottom-2 -right-2 grid size-12 place-items-center rounded-full bg-white text-[var(--color-ink)] shadow group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-canvas)]">
                      <ArrowUpRight className="size-4" />
                    </div>
                  </div>
                  <h3 className="font-display mt-5 text-[18px] tracking-tight">
                    {o.title}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

function Spec({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-[28px] border border-black/5 bg-[var(--color-canvas-lifted)] p-5">
      <span className="grid size-12 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-canvas)]">
        <Icon className="size-5" strokeWidth={1.6} />
      </span>
      <div>
        <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-slate)]">
          {label}
        </div>
        <div className="font-display text-[18px] tracking-tight">{value}</div>
      </div>
    </div>
  );
}
