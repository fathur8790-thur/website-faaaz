"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Compass, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isTransparent = isHome && !scrolled && !isOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-gradient-to-b from-black/55 via-black/25 to-transparent py-4"
          : "bg-white/92 backdrop-blur-md border-b border-brand-900/10 shadow-[0_4px_24px_rgba(14,77,74,0.06)] py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative h-11 w-11 rounded-full bg-white/95 p-1 shadow-sm ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/logo.png"
                alt={`Logo ${SITE_CONFIG.name}`}
                fill
                sizes="44px"
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`text-lg font-extrabold tracking-tight leading-none transition-colors ${
                  isTransparent ? "text-white" : "text-brand-800"
                }`}
              >
                {SITE_CONFIG.name}
              </span>
              <span
                className={`text-[11px] font-medium tracking-wider uppercase mt-0.5 transition-colors ${
                  isTransparent ? "text-white/80" : "text-muted"
                }`}
              >
                Tour &amp; Travel
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? isTransparent
                        ? "bg-white/20 text-white backdrop-blur-sm"
                        : "bg-brand-50 text-brand-700"
                      : isTransparent
                      ? "text-white/90 hover:text-white hover:bg-white/15"
                      : "text-ink/80 hover:text-brand-700 hover:bg-brand-50/70"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/daftar"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 shadow-sm ${
                isTransparent
                  ? "bg-gold-500 text-white hover:bg-gold-400 shadow-black/20"
                  : "bg-brand-700 text-white hover:bg-brand-800 shadow-brand-900/15"
              }`}
            >
              <Compass className="w-4 h-4" />
              Rencanakan Trip
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={isOpen}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
              isTransparent
                ? "text-white bg-white/15 hover:bg-white/25"
                : "text-brand-800 bg-brand-50 hover:bg-brand-100"
            }`}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {isOpen && (
          <div className="md:hidden mt-3 pb-4 pt-3 border-t border-brand-900/10 animate-in fade-in slide-in-from-top-2 duration-200">
            <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-brand-50 text-brand-700"
                        : "text-ink/85 hover:bg-brand-50/60 hover:text-brand-700"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 pt-3 border-t border-brand-900/10 flex flex-col gap-2.5">
              <Link
                href="/daftar"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-700 text-white font-semibold text-sm hover:bg-brand-800 transition-colors"
              >
                <Compass className="w-4 h-4" />
                Rencanakan Trip Sekarang
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
