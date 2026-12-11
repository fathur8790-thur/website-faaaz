"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { ArrowUpRightLine } from "./EditorialPrimitives";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobilePanelRef = useRef<HTMLDivElement | null>(null);

  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        mobilePanelRef.current?.contains(target) ||
        menuButtonRef.current?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  const isOverHero = isHome && !scrolled && !isOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isOverHero
          ? "bg-gradient-to-b from-[#0f2927]/70 via-[#0f2927]/30 to-transparent py-5"
          : "bg-cream/95 backdrop-blur-md border-b border-hairline py-3"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 shrink-0 group focus-editorial rounded-full pr-1 sm:pr-2"
          >
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full bg-cream p-1 ring-1 ring-ink/10 transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/images/logo.png"
                alt={`Logo ${SITE_CONFIG.name}`}
                fill
                sizes="40px"
                className="object-contain p-0.5"
                priority
              />
            </div>
            <span
              className={`font-editorial text-lg sm:text-2xl tracking-[-0.02em] leading-none whitespace-nowrap transition-colors ${
                isOverHero
                  ? "text-cream drop-shadow-[0_2px_16px_rgba(15,28,26,0.45)]"
                  : "text-ink"
              }`}
            >
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Desktop Center Navigation */}
          <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-[15px] font-medium transition-colors duration-200 underline-offset-[6px] decoration-[1.5px] focus-editorial ${
                    isOverHero
                      ? isActive
                        ? "text-cream underline drop-shadow-[0_2px_12px_rgba(15,28,26,0.45)]"
                        : "text-cream/88 hover:text-cream hover:underline drop-shadow-[0_2px_12px_rgba(15,28,26,0.45)]"
                      : isActive
                      ? "text-ink underline decoration-terracotta"
                      : "text-ink/75 hover:text-ink hover:underline"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Tools: Mobile Menu Trigger + Primary Pill */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={isOpen}
              className={`btn-press lg:hidden inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full transition-colors cursor-pointer focus-editorial ${
                isOverHero
                  ? "bg-cream/20 text-cream border border-cream/40 backdrop-blur-md hover:bg-cream/30"
                  : "bg-paper text-ink border border-hairline hover:bg-brand-50"
              }`}
            >
              <span
                aria-hidden="true"
                className="relative w-[17px] h-[14px] inline-block"
              >
                <span
                  className={`absolute left-0 top-1/2 -mt-[0.9px] w-full h-[1.8px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isOpen ? "translate-y-0 rotate-45" : "-translate-y-[3.5px] rotate-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1/2 -mt-[0.9px] w-full h-[1.8px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isOpen ? "translate-y-0 -rotate-45" : "translate-y-[3.5px] rotate-0"
                  }`}
                />
              </span>
            </button>

            <Link
              href="/daftar"
              className={`btn-press inline-flex items-center justify-center gap-1.5 sm:gap-2 h-10 sm:h-11 px-3.5 sm:px-5 rounded-full text-xs sm:text-[15px] font-semibold whitespace-nowrap transition-all duration-200 hover:-translate-y-px focus-editorial ${
                isOverHero
                  ? "bg-cream text-ink hover:bg-white shadow-[0_12px_30px_rgba(15,28,26,0.22)]"
                  : "bg-ink text-cream hover:bg-ink-strong"
              }`}
            >
              <span>Rencanakan Trip</span>
              <ArrowUpRightLine className="w-4 h-4 hidden sm:block" />
            </Link>
          </div>
        </div>

        {/* Mobile Cream Menu Panel (Wayfarer spec: cream 22px radius, 12px link rows) */}
        {isOpen && (
          <div
            ref={mobilePanelRef}
            className="lg:hidden mt-3 ml-auto w-full sm:w-[280px] rounded-[22px] bg-cream border border-hairline p-2.5 shadow-[0_22px_60px_rgba(15,28,26,0.22)] animate-dropdown-down origin-top"
          >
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
                    aria-current={isActive ? "page" : undefined}
                    className={`px-4 py-3 rounded-[12px] text-[17px] font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-ink/[0.06] text-ink font-semibold"
                        : "text-ink/85 hover:bg-ink/[0.05] hover:text-ink"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 star-four-point bg-terracotta inline-block" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
