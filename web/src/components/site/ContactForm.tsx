"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PillButton } from "@/components/ui/PillButton";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-[28px] border border-black/5 bg-[var(--color-canvas)] p-6 md:p-8"
    >
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid place-items-center gap-4 py-12 text-center"
        >
          <span className="grid size-16 place-items-center rounded-full bg-[var(--color-signal-light)] text-white">
            <CheckCircle2 className="size-7" />
          </span>
          <h3 className="font-display text-[26px]">Pesan terkirim</h3>
          <p className="max-w-sm text-[14px] text-[var(--color-granite)]">
            Tim Garda Cargo akan menghubungi Anda dalam 5 menit pada jam kerja.
          </p>
        </motion.div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Nama" placeholder="Nama lengkap" />
            <Field label="Perusahaan" placeholder="Opsional" />
            <Field label="Email" placeholder="anda@perusahaan.com" type="email" />
            <Field label="WhatsApp" placeholder="08xxxxxxxxx" />
          </div>
          <Field
            label="Pesan"
            placeholder="Apa yang ingin Anda diskusikan?"
            textarea
            className="mt-4"
          />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[12px] text-[var(--color-slate)]">
              Data Anda aman, tidak dibagikan ke pihak ketiga.
            </span>
            <PillButton type="submit" variant="ink" arrow>
              Kirim pesan
            </PillButton>
          </div>
        </>
      )}
    </form>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  textarea,
  className,
}: {
  label: string;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--color-slate)]">
        {label}
      </span>
      {textarea ? (
        <textarea
          placeholder={placeholder}
          rows={4}
          className="mt-2 w-full resize-none rounded-2xl border border-black/10 bg-white px-4 py-3 text-[14px] focus:border-[var(--color-ink)] focus:outline-none"
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="mt-2 w-full rounded-full border border-black/10 bg-white px-4 py-3 text-[14px] focus:border-[var(--color-ink)] focus:outline-none"
        />
      )}
    </label>
  );
}
