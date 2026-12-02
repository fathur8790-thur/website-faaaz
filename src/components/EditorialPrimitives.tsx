import Link from "next/link";

export function StarOrnament({
  size = 13,
  variant = "light",
  className = "",
}: {
  size?: number;
  variant?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={`inline-block shrink-0 star-four-point ${
        variant === "dark" ? "bg-terracotta-lit" : "bg-terracotta"
      } ${className}`}
    />
  );
}

export function ArrowRightLine({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.5 10h13M11 4.5l5.5 5.5-5.5 5.5" />
    </svg>
  );
}

export function ArrowUpRightLine({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5.5 14.5l9-9M7.5 5.5h7v7" />
    </svg>
  );
}

export function CheckLine({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

/**
 * 4-column hairline grid backdrop anchored inside max-w-[1440px] container.
 * Collapses to 2 columns below lg (1024px) for balanced mobile/tablet rhythm.
 */
export function HairlineGridBackdrop({ dark = false }: { dark?: boolean }) {
  const borderClass = dark ? "border-hairline-dark" : "border-hairline";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 inset-x-5 sm:inset-x-8 lg:inset-x-12 grid grid-cols-2 lg:grid-cols-4"
    >
      <div className={`border-l ${borderClass}`} />
      <div className={`border-l border-r lg:border-r-0 ${borderClass}`} />
      <div className={`hidden lg:block border-l ${borderClass}`} />
      <div className={`hidden lg:block border-l border-r ${borderClass}`} />
    </div>
  );
}

interface SectionHeadProps {
  number: string;
  label: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  dark?: boolean;
  rightSlot?: React.ReactNode;
}

/**
 * Adapted Editorial Section Head Pattern:
 * Col 1: Star + Number + Label
 * Col 2-3: Gloock Headline
 * Col 4: Soft-ink side note + Arrow link (or custom filter slot)
 */
export function SectionHead({
  number,
  label,
  title,
  description,
  actionLabel,
  actionHref,
  dark = false,
  rightSlot,
}: SectionHeadProps) {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-4 border-b ${
        dark ? "border-hairline-dark" : "border-hairline"
      }`}
    >
      {/* Col 1: Numbered Label */}
      <div className="py-5 lg:py-8 lg:px-6 flex items-start">
        <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em]">
          <StarOrnament size={13} variant={dark ? "dark" : "light"} />
          <span className={dark ? "text-terracotta-lit" : "text-terracotta"}>
            {number}
          </span>
          <span className={dark ? "text-cream" : "text-ink"}>{label}</span>
        </div>
      </div>

      {/* Col 2-3: Editorial Headline */}
      <div className="pb-5 lg:py-8 lg:px-6 lg:col-span-2">
        <h2
          className={`font-editorial text-3xl sm:text-5xl lg:text-[54px] leading-[0.98] tracking-[-0.02em] ${
            dark ? "text-cream" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </div>

      {/* Col 4: Side note + Arrow Link or Custom Slot */}
      <div className="pb-8 lg:py-8 lg:px-6 flex flex-col justify-end items-start gap-4">
        {description && (
          <p
            className={`text-sm sm:text-[15px] leading-relaxed max-w-[36ch] ${
              dark ? "text-night-muted" : "text-muted"
            }`}
          >
            {description}
          </p>
        )}
        {actionLabel && actionHref && (
          <Link
            href={actionHref}
            className={`group inline-flex items-center gap-2 text-sm font-semibold pb-0.5 border-b transition-all duration-200 focus-editorial ${
              dark
                ? "text-cream border-cream/60 hover:border-cream"
                : "text-ink border-ink/70 hover:border-ink"
            }`}
          >
            <span>{actionLabel}</span>
            <ArrowRightLine className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        )}
        {rightSlot}
      </div>
    </div>
  );
}
