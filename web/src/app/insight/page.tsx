import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ARTICLES } from "@/data/articles";

export const metadata: Metadata = {
  title: "Insight & Blog",
  description:
    "Insight logistik, tips cargo udara, dan studi kasus operasional dari tim Garda Cargo.",
};

const CATEGORIES = [
  "Air Freight",
  "Packaging",
  "Logistics Insight",
  "Tips Cargo",
  "Business Logistics",
];

export default function InsightIndexPage() {
  const featured = ARTICLES[0];
  const rest = ARTICLES.slice(1);
  return (
    <>
      <PageHero
        eyebrow="Insight & blog"
        title={
          <>
            Ide & insight untuk
            <br />
            <span className="italic font-normal text-[var(--color-signal)]">
              tim logistik modern.
            </span>
          </>
        }
        description="Tips packing, studi kasus, dan analisis tren air freight, dirangkum oleh tim operasional dan analytic Garda Cargo."
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Insight" },
        ]}
      />

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <span
                key={c}
                className="inline-flex items-center rounded-full border border-black/15 bg-white px-3.5 py-1.5 text-[12px] font-medium"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <Link
            href={`/insight/${featured.slug}`}
            className="group grid grid-cols-1 items-end gap-8 rounded-[var(--radius-stadium)] bg-[var(--color-canvas-lifted)] p-6 md:grid-cols-12 md:p-10"
          >
            <div className="md:col-span-7">
              <Eyebrow>{featured.category} · Featured</Eyebrow>
              <h2 className="font-display mt-5 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.05] tracking-[-0.02em]">
                {featured.title}
              </h2>
              <p className="mt-5 max-w-xl text-[15px] leading-[1.6] text-[var(--color-granite)]">
                {featured.excerpt}
              </p>
              <div className="mt-6 inline-flex items-center gap-2 text-[13px] text-[var(--color-slate)]">
                <Clock className="size-3.5" />
                {featured.read} read · {featured.date}
              </div>
            </div>
            <div className="md:col-span-5">
              <div
                className={`relative aspect-square w-full overflow-hidden rounded-full`}
              >
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${featured.tone} mix-blend-multiply opacity-70`}
                />
                <span className="absolute right-5 bottom-5 grid size-14 place-items-center rounded-full bg-white text-[var(--color-ink)] shadow group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-canvas)]">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {rest.map((a, i) => (
              <Link key={a.slug} href={`/insight/${a.slug}`} className="group">
                <div
                  className={`relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-pill)] transition-transform duration-500 group-hover:-translate-y-1`}
                >
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${a.tone} mix-blend-multiply opacity-75`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/60 to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em]">
                    {a.category}
                  </div>
                  <div className="absolute right-5 bottom-5 grid size-14 place-items-center rounded-full bg-white text-[var(--color-ink)] shadow group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-canvas)]">
                    <ArrowUpRight className="size-5" />
                  </div>
                  <div className="absolute inset-0 grid place-items-end p-6 text-white/95">
                    <span className="font-display text-[80px] leading-none opacity-30">
                      0{i + 2}
                    </span>
                  </div>
                </div>
                <h3 className="font-display mt-6 text-[22px] leading-[1.2] tracking-[-0.01em] transition-colors group-hover:text-[var(--color-signal)]">
                  {a.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[var(--color-granite)]">
                  {a.excerpt}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 text-[13px] text-[var(--color-slate)]">
                  <Clock className="size-3.5" />
                  {a.read} read · {a.date}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
