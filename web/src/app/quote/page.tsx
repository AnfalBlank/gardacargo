import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { QuoteCta } from "@/components/sections/QuoteCta";

export const metadata: Metadata = {
  title: "Cek Tarif & Quote",
  description:
    "Cek tarif kargo udara dan request quotation dari Garda Cargo. Tim sales akan merespon via WhatsApp dengan penawaran terbaik.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Quote request"
        title={
          <>
            Cek tarif kargo Anda
            <br />
            <span className="italic font-normal text-[var(--color-signal)]">
              dalam 5 menit.
            </span>
          </>
        }
        description="Isi detail kargo, tim Garda akan merespon via WhatsApp. Untuk volume corporate, kami sediakan kontrak khusus dan dedicated account manager."
        breadcrumbs={[{ label: "Beranda", href: "/" }, { label: "Cek Tarif" }]}
      />
      <QuoteCta />
    </>
  );
}
