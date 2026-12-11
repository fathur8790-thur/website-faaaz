"use client";

import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
  type ReactNode,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

/**
 * #03 Number Counter: Rolls numeric stat values (e.g. "12+", "8", "100%")
 * smoothly once when entering the viewport. Leaves composite values like "24/7"
 * static and respects prefers-reduced-motion.
 */
export function AnimatedCounter({
  value,
  duration = 850,
  className = "",
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const match = value.trim().match(/^(\d+)([+%]?(?:\s+[A-Za-z]+)?)$/);
  const target = match ? Number.parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";

  const [display, setDisplay] = useState(value);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (target === null || hasAnimatedRef.current) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      hasAnimatedRef.current = true;
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    let rafId = 0;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        const current = Math.round(eased * target);
        setDisplay(`${current}${suffix}`);
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setDisplay(value);
        }
      };

      setDisplay(`0${suffix}`);
      rafId = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          runAnimation();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [duration, suffix, target, value]);

  return (
    <span ref={ref} aria-label={value} className={className}>
      {display}
    </span>
  );
}

/**
 * #07 Icon Morphing (Copy -> Checkmark) + #12 Interruptible:
 * Compact copy button for WhatsApp number and official email.
 */
export function CopyActionButton({
  text,
  label,
  variant = "dark",
  className = "",
}: {
  text: string;
  label: string;
  variant?: "dark" | "light";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 1800);
    }
  }

  const toneClasses =
    variant === "dark"
      ? copied
        ? "bg-terracotta-lit/20 text-terracotta-lit border-terracotta-lit/45"
        : "bg-cream/10 text-cream/85 border-hairline-dark hover:bg-cream/18 hover:text-cream"
      : copied
      ? "bg-ink text-cream border-ink"
      : "bg-paper text-ink border-hairline hover:border-ink/40";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} tersalin` : `Salin ${label}`}
      title={copied ? "Tersalin" : `Salin ${label}`}
      className={`btn-press inline-flex items-center gap-1.5 h-8 px-3 rounded-full border text-xs font-semibold tracking-[0.02em] cursor-pointer focus-editorial shrink-0 ${toneClasses} ${className}`}
    >
      <span className="relative w-3.5 h-3.5 inline-flex items-center justify-center">
        {/* Copy icon */}
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`w-3.5 h-3.5 absolute inset-0 transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
            copied ? "opacity-0 scale-50 -rotate-45" : "opacity-100 scale-100 rotate-0"
          }`}
        >
          <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
          <path d="M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5" />
        </svg>

        {/* Checkmark icon */}
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`w-3.5 h-3.5 absolute inset-0 transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
            copied ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 rotate-45"
          }`}
        >
          <path d="M3 8.5l3.2 3.2L13 4.5" />
        </svg>
      </span>
      <span>{copied ? "Tersalin" : "Salin"}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} berhasil disalin ke papan klip` : ""}
      </span>
    </button>
  );
}

/**
 * #02 Sliding Tab Indicator + #12 Interruptible Animations:
 * Smoothly glides the active pill background to the selected filter button,
 * supporting both horizontal scroll rows and wrapped multi-line chip groups.
 */
export function SlidingPillTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = "md",
  wrap = false,
  surface = "frosted",
  className = "",
}: {
  options: readonly T[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  size?: "md" | "sm";
  wrap?: boolean;
  surface?: "frosted" | "paper";
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const measure = useCallback(() => {
    const activeEl = tabRefs.current[value];
    if (!activeEl || activeEl.offsetWidth === 0) return;
    setIndicator({
      left: activeEl.offsetLeft,
      top: activeEl.offsetTop,
      width: activeEl.offsetWidth,
      height: activeEl.offsetHeight,
      ready: true,
    });
  }, [value]);

  useLayoutEffect(() => {
    measure();
  }, [measure, options]);

  useEffect(() => {
    const container = containerRef.current;
    let cancelled = false;
    let ro: ResizeObserver | null = null;

    if (container && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => measure());
      ro.observe(container);
    }

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    return () => {
      cancelled = true;
      ro?.disconnect();
    };
  }, [measure]);

  function selectTab(nextOption: T, focusTab = false) {
    onChange(nextOption);
    const el = tabRefs.current[nextOption];
    if (!el) return;
    if (focusTab) el.focus();
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      inline: "nearest",
      block: "nearest",
    });
  }

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % options.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + options.length) % options.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = options.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      selectTab(options[nextIdx], true);
    }
  }

  const sizeClasses =
    size === "sm"
      ? "h-9 px-3.5 text-xs"
      : "h-10 px-4 text-xs sm:text-sm";

  const railTone =
    surface === "paper"
      ? "bg-paper border-hairline"
      : "bg-cream/80 backdrop-blur-sm border-hairline shadow-[0_6px_22px_rgba(15,41,39,0.04)]";

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative border p-1 ${
        wrap
          ? "flex flex-wrap items-center gap-1 rounded-[20px]"
          : "inline-flex w-max shrink-0 items-center gap-1 rounded-full"
      } ${railTone} ${className}`}
    >
      {/* Sliding active pill indicator behind transparent buttons */}
      {indicator.ready && (
        <span
          aria-hidden="true"
          style={{
            width: `${indicator.width}px`,
            height: `${indicator.height}px`,
            transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
          }}
          className="pointer-events-none absolute left-0 top-0 z-[1] rounded-full bg-ink shadow-[0_6px_16px_rgba(15,41,39,0.18)] transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        />
      )}

      {options.map((option, idx) => {
        const isActive = option === value;
        return (
          <button
            key={option}
            ref={(el) => {
              tabRefs.current[option] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => selectTab(option)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`btn-press relative z-[2] shrink-0 whitespace-nowrap rounded-full font-semibold cursor-pointer focus-editorial transition-colors duration-200 ${sizeClasses} ${
              isActive
                ? indicator.ready
                  ? "bg-transparent text-cream"
                  : "bg-ink text-cream shadow-sm"
                : "bg-transparent text-ink/80 hover:text-ink"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

/**
 * #06 Mouse Spotlight (Subtle Editorial Edition):
 * Tracks desktop mouse cursor via CSS variables without React re-renders.
 * Warm terracotta/cream glow appears only on desktop hover pointers.
 */
export function SpotlightCard({
  children,
  tone = "light",
  as = "article",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  as?: "article" | "div";
  className?: string;
}) {
  const cardRef = useRef<HTMLElement | null>(null);

  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  const spotlightClass =
    tone === "dark" ? "editorial-spotlight-dark" : "editorial-spotlight";

  if (as === "div") {
    return (
      <div
        ref={(el) => {
          cardRef.current = el;
        }}
        onPointerMove={handlePointerMove}
        className={`${spotlightClass} ${className}`}
      >
        <div className="relative z-10 h-full flex flex-col">{children}</div>
      </div>
    );
  }

  return (
    <article
      ref={(el) => {
        cardRef.current = el;
      }}
      onPointerMove={handlePointerMove}
      className={`${spotlightClass} ${className}`}
    >
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </article>
  );
}

/**
 * Clean Back-to-Top button that smooth-scrolls without polluting the URL with "#"
 * and moves keyboard focus back to the main landmark.
 */
export function BackToTopButton({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  function handleClick() {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
    const main = document.getElementById("main-content");
    if (main) {
      main.focus({ preventScroll: true });
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`btn-press cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}
