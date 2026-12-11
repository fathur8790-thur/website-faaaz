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

interface SectionHeadProps {
  number: string;
  label: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  dark?: boolean;
  as?: "h1" | "h2";
  rightSlot?: React.ReactNode;
}

/**
 * Clean Editorial Section Header without boxy grid lines:
 * Numbered star label + Gloock headline + side description & arrow link.
 */
export function SectionHead({
  number,
  label,
  title,
  description,
  actionLabel,
  actionHref,
  dark = false,
  as = "h2",
  rightSlot,
}: SectionHeadProps) {
  const HeadingTag = as;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end mb-10 sm:mb-12">
      {/* Left: Label + Headline */}
      <div className="lg:col-span-8">
        <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] mb-4">
          <StarOrnament size={13} variant={dark ? "dark" : "light"} />
          <span className={dark ? "text-terracotta-lit" : "text-terracotta"}>
            {number}
          </span>
          <span className={dark ? "text-cream/90" : "text-ink/85"}>{label}</span>
        </div>

        <HeadingTag
          className={`font-editorial text-3xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-[-0.02em] max-w-[20ch] ${
            dark ? "text-cream" : "text-ink"
          }`}
        >
          {title}
        </HeadingTag>
      </div>

      {/* Right: Side Note + Arrow Link or Custom Slot */}
      <div className="lg:col-span-4 flex flex-col items-start lg:items-end lg:text-right gap-4">
        {description && (
          <p
            className={`text-base leading-relaxed max-w-[40ch] text-pretty-editorial ${
              dark ? "text-night-muted" : "text-muted"
            }`}
          >
            {description}
          </p>
        )}
        {actionLabel && actionHref && (
          <Link
            href={actionHref}
            className={`group inline-flex items-center gap-2 text-[15px] font-semibold pb-0.5 border-b transition-all duration-200 focus-editorial ${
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
