"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  useLayoutEffect,
  useMemo,
} from "react";
import { createPortal } from "react-dom";
import { Calendar, ChevronLeft, ChevronRight, ChevronDown, X } from "lucide-react";

const MONTHS_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
] as const;

const MONTHS_SHORT_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

const WEEKDAYS_ID = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"] as const;

interface ParsedDate {
  year: number;
  month: number; // 0-indexed
  day: number;
}

export function parseIsoDate(iso: string): ParsedDate | null {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]) - 1;
  const day = Number(m[3]);
  if (month < 0 || month > 11 || day < 1 || day > 31) return null;
  return { year, month, day };
}

export function toIsoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(
    2,
    "0"
  )}`;
}

export function formatEditorialDate(
  iso: string,
  style: "short" | "long" = "short"
): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return iso;
  const monthName =
    style === "long" ? MONTHS_ID[parsed.month] : MONTHS_SHORT_ID[parsed.month];
  return `${parsed.day} ${monthName} ${parsed.year}`;
}

function getLocalTodayIso(): string {
  const now = new Date();
  return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

interface PopoverCoords {
  top: number;
  left: number;
  width: number;
  placement: "bottom" | "top";
}

export interface EditorialDatePickerProps {
  id: string;
  value: string;
  onChange: (isoDate: string) => void;
  placeholder?: string;
  minDate?: string;
  rangeStart?: string;
  rangeEnd?: string;
  disabled?: boolean;
  ariaLabel?: string;
  ariaLabelledBy?: string;
}

interface CalendarCell {
  iso: string;
  day: number;
  inCurrentMonth: boolean;
}

function buildMonthGrid(year: number, month: number): CalendarCell[] {
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 = Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDate = new Date(year, month, 0);
  const prevYear = prevMonthDate.getFullYear();
  const prevMonth = prevMonthDate.getMonth();
  const daysInPrevMonth = prevMonthDate.getDate();

  const nextMonthDate = new Date(year, month + 1, 1);
  const nextYear = nextMonthDate.getFullYear();
  const nextMonth = nextMonthDate.getMonth();

  const cells: CalendarCell[] = [];

  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    cells.push({
      iso: toIsoDate(prevYear, prevMonth, day),
      day,
      inCurrentMonth: false,
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
      iso: toIsoDate(year, month, day),
      day,
      inCurrentMonth: true,
    });
  }

  const totalCells = cells.length <= 35 ? 35 : 42;
  let nextDay = 1;
  while (cells.length < totalCells) {
    cells.push({
      iso: toIsoDate(nextYear, nextMonth, nextDay),
      day: nextDay,
      inCurrentMonth: false,
    });
    nextDay++;
  }

  return cells;
}

export default function EditorialDatePicker({
  id,
  value,
  onChange,
  placeholder = "Pilih tanggal",
  minDate,
  rangeStart,
  rangeEnd,
  disabled = false,
  ariaLabel,
  ariaLabelledBy,
}: EditorialDatePickerProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [todayIso, setTodayIso] = useState("");
  const [coords, setCoords] = useState<PopoverCoords | null>(null);
  const [viewMode, setViewMode] = useState<"days" | "months">("days");
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(0);
  const [slideDir, setSlideDir] = useState<-1 | 0 | 1>(0);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const dialogId = `${id}-calendar`;

  useEffect(() => {
    setMounted(true);
    const localToday = getLocalTodayIso();
    setTodayIso(localToday);
    const seed = parseIsoDate(value || minDate || localToday);
    if (seed) {
      setViewYear(seed.year);
      setViewMonth(seed.month);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const effectiveMin = minDate || todayIso || "";

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const margin = 12;
    const gap = 8;
    const estimatedHeight = 368;

    const spaceBelow = viewportHeight - rect.bottom - margin - gap;
    const spaceAbove = rect.top - margin - gap;
    const shouldFlipUp = spaceBelow < estimatedHeight && spaceAbove > spaceBelow;
    const placement: "bottom" | "top" = shouldFlipUp ? "top" : "bottom";

    const width = Math.min(316, viewportWidth - margin * 2);
    let left = rect.left;
    if (left + width > viewportWidth - margin) {
      left = Math.max(margin, viewportWidth - margin - width);
    }
    if (left < margin) {
      left = margin;
    }

    const top = placement === "bottom" ? rect.bottom + gap : rect.top - gap;
    setCoords({ top, left, width, placement });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;

    const handleReposition = () => updatePosition();
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        dialogRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    const handleKeyDownWindow = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("scroll", handleReposition, true);
    window.addEventListener("resize", handleReposition);
    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDownWindow);

    return () => {
      window.removeEventListener("scroll", handleReposition, true);
      window.removeEventListener("resize", handleReposition);
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDownWindow);
    };
  }, [open, updatePosition]);

  function openCalendar() {
    if (disabled) return;
    const seedIso = value || minDate || todayIso || getLocalTodayIso();
    const seed = parseIsoDate(seedIso);
    if (seed) {
      setViewYear(seed.year);
      setViewMonth(seed.month);
    }
    setSlideDir(0);
    setViewMode("days");
    setOpen(true);
  }

  function stepMonth(dir: -1 | 1) {
    setSlideDir(dir);
    let nextMonth = viewMonth + dir;
    let nextYear = viewYear;
    if (nextMonth < 0) {
      nextMonth = 11;
      nextYear -= 1;
    } else if (nextMonth > 11) {
      nextMonth = 0;
      nextYear += 1;
    }
    setViewYear(nextYear);
    setViewMonth(nextMonth);
  }

  function selectDate(iso: string) {
    if (effectiveMin && iso < effectiveMin) return;
    onChange(iso);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function clearDate() {
    onChange("");
    setOpen(false);
    triggerRef.current?.focus();
  }

  function jumpToday() {
    const target = todayIso || getLocalTodayIso();
    if (!target) return;
    if (effectiveMin && target < effectiveMin) {
      const parsedMin = parseIsoDate(effectiveMin);
      if (parsedMin) {
        setSlideDir(0);
        setViewYear(parsedMin.year);
        setViewMonth(parsedMin.month);
        setViewMode("days");
      }
      return;
    }
    selectDate(target);
  }

  const cells = useMemo(
    () => buildMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const slideAnimClass =
    slideDir === 1
      ? "animate-slide-from-right"
      : slideDir === -1
      ? "animate-slide-from-left"
      : "";

  const canSelectToday = !effectiveMin || !todayIso || todayIso >= effectiveMin;

  const popover =
    open && coords && mounted
      ? createPortal(
          <div
            ref={dialogRef}
            id={dialogId}
            role="dialog"
            aria-modal="false"
            aria-label={ariaLabel || "Pilih tanggal perjalanan"}
            style={{
              position: "fixed",
              top: coords.top,
              left: coords.left,
              width: coords.width,
              transform:
                coords.placement === "top" ? "translateY(-100%)" : undefined,
            }}
            className="z-[90]"
          >
            <div
              className={`rounded-[22px] bg-cream/98 backdrop-blur-xl border border-hairline shadow-[0_24px_60px_rgba(15,28,26,0.18),0_4px_16px_rgba(15,28,26,0.06)] p-4 ${
                coords.placement === "top"
                  ? "animate-dropdown-up origin-bottom"
                  : "animate-dropdown-down origin-top"
              }`}
            >
              {/* Calendar Header */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-hairline/80">
                <button
                  type="button"
                  onClick={() =>
                    setViewMode((m) => (m === "days" ? "months" : "days"))
                  }
                  aria-expanded={viewMode === "months"}
                  className="btn-press inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-ink hover:bg-paper transition-colors cursor-pointer focus-editorial"
                >
                  <span className="font-editorial text-[17px] leading-none">
                    {viewMode === "days"
                      ? `${MONTHS_ID[viewMonth]} ${viewYear}`
                      : `${viewYear}`}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-3.5 h-3.5 text-terracotta transition-transform duration-200 ${
                      viewMode === "months" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={
                      viewMode === "days" ? "Bulan sebelumnya" : "Tahun sebelumnya"
                    }
                    onClick={() =>
                      viewMode === "days"
                        ? stepMonth(-1)
                        : setViewYear((y) => y - 1)
                    }
                    className="btn-press w-8 h-8 rounded-full border border-hairline bg-paper/80 hover:bg-paper hover:border-ink/30 text-ink flex items-center justify-center transition-colors cursor-pointer focus-editorial"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={
                      viewMode === "days" ? "Bulan berikutnya" : "Tahun berikutnya"
                    }
                    onClick={() =>
                      viewMode === "days"
                        ? stepMonth(1)
                        : setViewYear((y) => y + 1)
                    }
                    className="btn-press w-8 h-8 rounded-full border border-hairline bg-paper/80 hover:bg-paper hover:border-ink/30 text-ink flex items-center justify-center transition-colors cursor-pointer focus-editorial"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {viewMode === "months" ? (
                /* Quick Month Picker Grid */
                <div className="pt-3.5 grid grid-cols-3 gap-1.5">
                  {MONTHS_SHORT_ID.map((label, idx) => {
                    const isActiveMonth = idx === viewMonth;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => {
                          setSlideDir(0);
                          setViewMonth(idx);
                          setViewMode("days");
                        }}
                        className={`btn-press h-10 rounded-[12px] text-xs font-semibold transition-colors cursor-pointer focus-editorial ${
                          isActiveMonth
                            ? "bg-ink text-cream shadow-sm"
                            : "bg-paper/75 text-ink hover:bg-brand-50"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* Day Calendar Grid */
                <div className="pt-3 overflow-hidden">
                  {/* Weekday Labels */}
                  <div className="grid grid-cols-7 mb-1.5">
                    {WEEKDAYS_ID.map((day, i) => (
                      <span
                        key={day}
                        className={`text-center text-[11px] font-bold uppercase tracking-[0.08em] py-1 ${
                          i === 0 ? "text-terracotta/85" : "text-muted"
                        }`}
                      >
                        {day}
                      </span>
                    ))}
                  </div>

                  {/* Animated Days Grid */}
                  <div
                    key={`${viewYear}-${viewMonth}`}
                    className={`grid grid-cols-7 gap-y-1 ${slideAnimClass}`}
                  >
                    {cells.map((cell) => {
                      const isDisabled =
                        Boolean(effectiveMin) && cell.iso < effectiveMin;
                      const isSelected = cell.iso === value;
                      const isToday = cell.iso === todayIso;
                      const isPairedBoundary =
                        !isSelected &&
                        ((Boolean(rangeStart) && cell.iso === rangeStart) ||
                          (Boolean(rangeEnd) && cell.iso === rangeEnd));
                      const isInRange =
                        Boolean(rangeStart && rangeEnd) &&
                        rangeStart! <= rangeEnd! &&
                        cell.iso > rangeStart! &&
                        cell.iso < rangeEnd!;

                      return (
                        <div
                          key={cell.iso}
                          className={`flex items-center justify-center ${
                            isInRange ? "bg-brand-50/90" : ""
                          }`}
                        >
                          <button
                            type="button"
                            disabled={isDisabled}
                            aria-label={formatEditorialDate(cell.iso, "long")}
                            aria-pressed={isSelected}
                            onClick={() => selectDate(cell.iso)}
                            className={`relative w-9 h-9 rounded-full text-[13.5px] tabular-nums-editorial flex items-center justify-center transition-colors focus-editorial ${
                              isDisabled
                                ? "text-muted/32 cursor-not-allowed"
                                : isSelected
                                ? "btn-press bg-ink text-cream font-semibold shadow-[0_6px_14px_rgba(15,41,39,0.22)] cursor-pointer"
                                : isPairedBoundary
                                ? "btn-press bg-terracotta/14 text-terracotta font-semibold ring-1 ring-terracotta/35 hover:bg-terracotta/22 cursor-pointer"
                                : !cell.inCurrentMonth
                                ? "btn-press text-muted/60 hover:bg-paper hover:text-ink cursor-pointer"
                                : isToday
                                ? "btn-press text-ink font-semibold ring-1 ring-ink/20 hover:bg-paper cursor-pointer"
                                : "btn-press text-ink hover:bg-paper cursor-pointer"
                            }`}
                          >
                            <span>{cell.day}</span>
                            {isToday && !isSelected && (
                              <span
                                aria-hidden="true"
                                className="absolute bottom-1 w-1 h-1 rounded-full bg-terracotta"
                              />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Footer Actions */}
              <div className="mt-3.5 pt-3 border-t border-hairline/80 flex items-center justify-between gap-2 text-xs">
                {value ? (
                  <button
                    type="button"
                    onClick={clearDate}
                    className="btn-press inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold text-muted hover:text-terracotta hover:bg-paper transition-colors cursor-pointer focus-editorial"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Hapus</span>
                  </button>
                ) : (
                  <span className="text-[11px] text-muted">
                    Format fleksibel
                  </span>
                )}

                <button
                  type="button"
                  onClick={jumpToday}
                  className="btn-press rounded-full px-3 py-1 font-semibold text-ink bg-paper hover:bg-brand-50 border border-hairline transition-colors cursor-pointer focus-editorial"
                >
                  {canSelectToday ? "Hari ini" : "Ke tanggal awal"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? dialogId : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        onClick={() => (open ? setOpen(false) : openCalendar())}
        className={`btn-press group w-full h-12 flex items-center justify-between gap-2.5 rounded-full border px-4 text-left text-[15px] font-medium transition-all duration-200 cursor-pointer focus:outline-none focus-editorial ${
          open
            ? "border-ink/40 bg-cream shadow-[0_6px_20px_rgba(15,41,39,0.07)]"
            : "border-hairline bg-paper hover:border-ink/30"
        } ${disabled ? "opacity-55 cursor-not-allowed" : "text-ink"}`}
      >
        <span
          className={`truncate tabular-nums-editorial ${
            value ? "text-ink" : "text-muted"
          }`}
        >
          {value ? formatEditorialDate(value, "short") : placeholder}
        </span>
        <Calendar
          aria-hidden="true"
          className={`w-4 h-4 shrink-0 transition-colors duration-200 ${
            open
              ? "text-terracotta"
              : value
              ? "text-ink/75 group-hover:text-ink"
              : "text-muted group-hover:text-ink"
          }`}
        />
      </button>
      {popover}
    </>
  );
}
