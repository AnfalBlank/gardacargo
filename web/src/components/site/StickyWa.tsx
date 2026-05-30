"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export function StickyWa() {
  return (
    <motion.a
      href="https://wa.me/6281190007777"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat WhatsApp Garda Cargo"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="pulse-ring fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[var(--color-signal)] text-white shadow-[0_18px_40px_rgba(207,69,0,0.4)] transition hover:scale-105"
    >
      <MessageCircle className="size-6" strokeWidth={2} />
    </motion.a>
  );
}
