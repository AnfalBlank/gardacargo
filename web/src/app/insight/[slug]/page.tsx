import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillLink } from "@/components/ui/PillButton";
import { ARTICLES, getArticle } from "@/data/articles";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Artikel tidak ditemukan" };
  return {
    title: a.title,
    description: a.excerpt,
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return notFound();

  const others = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Insight · ${article.category}`}
        title={<>{article.title}</>}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Insight", href: "/insight" },
          { label: article.title },
        ]}
      >
        <div
          className={`relative mx-auto aspect-square w-full max-w-[260px] overflow-hidden rounded-full`}
        >
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="260px"
            className="object-cover"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-br ${article.tone} mix-blend-multiply opacity-70`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/40 to-transparent" />
          <div className="absolute inset-0 grid place-items-end p-5 text-white">
            <span className="font-display text-[80px] leading-none opacity-40">
              {article.category[0]}
            </span>
          </div>
        </div>
      </PageHero>

      <section className="pb-12">
        <div className="mx-auto max-w-3xl px-6 md:px-12">
          <div className="flex items-center gap-3 text-[13px] text-[var(--color-slate)]">
            <Clock className="size-3.5" />
            {article.read} · {article.date} · {article.category}
          </div>
          <article className="mt-8 space-y-6 text-[17px] leading-[1.7] text-[var(--color-charcoal)]">
            {article.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </article>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-[var(--color-canvas-lifted)] p-6">
            <div>
              <div className="text-[12px] uppercase tracking-[0.18em] text-[var(--color-slate)]">
                Butuh konsultasi?
              </div>
              <h3 className="font-display mt-1 text-[22px] tracking-tight">
                Kami bantu pilih layanan terbaik.
              </h3>
            </div>
            <PillLink href="/quote" variant="ink" arrow>
              Cek tarif
            </PillLink>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-canvas-lifted)] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <Eyebrow>Baca juga</Eyebrow>
              <h2 className="font-display mt-4 text-[clamp(1.6rem,3vw,2.4rem)]">
                Artikel pilihan lain.
              </h2>
            </div>
            <PillLink href="/insight" variant="outline" arrow>
              Semua artikel
            </PillLink>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {others.map((a) => (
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
                </div>
                <h3 className="font-display mt-5 text-[20px] leading-[1.2] tracking-tight">
                  {a.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
