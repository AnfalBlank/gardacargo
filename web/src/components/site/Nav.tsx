"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { PillLink } from "@/components/ui/PillButton";
import { Logo } from "@/components/site/Logo";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { label: "Layanan", href: "/services" },
  { label: "Coverage", href: "/coverage" },
  { label: "Tracking", href: "/tracking" },
  { label: "Insight", href: "/insight" },
  { label: "Tentang", href: "/about" },
  { label: "Kontak", href: "/contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6 md:top-6"
      >
        <nav
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between gap-6 rounded-full border border-black/5 bg-white/85 px-3 py-2 pl-5 backdrop-blur-xl transition-shadow",
            scrolled
              ? "shadow-[0_4px_24px_rgba(20,20,19,0.08)]"
              : "shadow-[0_2px_10px_rgba(20,20,19,0.04)]",
          )}
        >
          <Link href="/" aria-label="Garda Cargo home">
            <Logo size="sm" />
          </Link>

          <ul className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group relative text-[15px] font-medium tracking-tight text-[var(--color-ink)]"
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute -bottom-1 left-0 h-px bg-[var(--color-ink)] transition-all duration-500",
                        isActive ? "w-full" : "w-0 group-hover:w-full",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              aria-label="Search"
              className="hidden size-10 place-items-center rounded-full border border-black/10 text-[var(--color-ink)] transition hover:bg-[var(--color-ink)] hover:text-[var(--color-canvas)] sm:grid"
            >
              <Search className="size-4" strokeWidth={2} />
            </button>
            <PillLink
              href="/quote"
              variant="ink"
              size="sm"
              className="hidden md:inline-flex"
              arrow
            >
              Cek Tarif
            </PillLink>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="grid size-10 place-items-center rounded-full border border-black/10 text-[var(--color-ink)] md:hidden"
            >
              <Menu className="size-5" strokeWidth={2} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[var(--color-canvas)] md:hidden"
          >
            <div className="flex items-center justify-between p-5">
              <Logo size="sm" />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-10 place-items-center rounded-full border border-black/10"
              >
                <X className="size-5" />
              </button>
            </div>
            <ul className="flex flex-col gap-2 px-5 pt-8">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    className="block py-3 text-[40px] font-medium tracking-tight"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-6"
              >
                <PillLink href="/quote" variant="ink" size="lg" arrow>
                  Cek Tarif
                </PillLink>
              </motion.li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
