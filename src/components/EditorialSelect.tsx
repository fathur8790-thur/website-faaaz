"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  useLayoutEffect,
} from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";
import { CheckLine } from "./EditorialPrimitives";

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

export interface EditorialSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  variant?: "inline" | "field";
  disabled?: boolean;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  minPopoverWidth?: number;
}

interface PopoverCoords {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  placement: "bottom" | "top";
}

export default function EditorialSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Pilih opsi",
  variant = "field",
  disabled = false,
  ariaLabel,
  ariaLabelledBy,
  minPopoverWidth = 240,
}: EditorialSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const [coords, setCoords] = useState<PopoverCoords | null>(null);
  const [mounted, setMounted] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const typeaheadRef = useRef<{ buffer: string; timer: number | null }>({
    buffer: "",
    timer: null,
  });

  const selectedIndex = options.findIndex((opt) => opt.value === value);
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : null;
  const listboxId = `${id}-listbox`;

  useEffect(() => {
    setMounted(true);
    return () => {
      if (typeaheadRef.current.timer) {
        window.clearTimeout(typeaheadRef.current.timer);
      }
    };
  }, []);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const margin = 12;
    const gap = 8;

    const preferredMaxHeight = Math.min(320, Math.floor(viewportHeight * 0.48));
    const spaceBelow = viewportHeight - rect.bottom - margin - gap;
    const spaceAbove = rect.top - margin - gap;

    const shouldFlipUp = spaceBelow < 200 && spaceAbove > spaceBelow;
    const placement: "bottom" | "top" = shouldFlipUp ? "top" : "bottom";
    const availableSpace = placement === "bottom" ? spaceBelow : spaceAbove;
    const maxHeight = Math.max(140, Math.min(preferredMaxHeight, availableSpace));

    const maxViewportWidth = viewportWidth - margin * 2;
    const width = Math.min(
      Math.max(rect.width, minPopoverWidth),
      maxViewportWidth
    );

    let left = rect.left;
    if (left + width > viewportWidth - margin) {
      left = Math.max(margin, viewportWidth - margin - width);
    }
    if (left < margin) {
      left = margin;
    }

    const top =
      placement === "bottom" ? rect.bottom + gap : rect.top - gap;

    setCoords({ top, left, width, maxHeight, placement });
  }, [minPopoverWidth]);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition]);

  // Reposition on scroll / resize and close on outside pointer down
  useEffect(() => {
    if (!open) return;

    const handleReposition = () => updatePosition();
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        listRef.current?.contains(target)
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

  // Scroll highlighted option into view cleanly when navigating by keyboard
  useEffect(() => {
    if (!open || highlightedIndex < 0) return;
    const el = optionRefs.current[highlightedIndex];
    el?.scrollIntoView({ block: "nearest" });
  }, [open, highlightedIndex]);

  function openMenu(initialIndex?: number) {
    if (disabled) return;
    const nextIndex =
      initialIndex !== undefined
        ? initialIndex
        : selectedIndex >= 0
        ? selectedIndex
        : 0;
    setHighlightedIndex(nextIndex);
    setOpen(true);
  }

  function selectOption(opt: SelectOption) {
    onChange(opt.value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleTriggerKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        openMenu(selectedIndex >= 0 ? selectedIndex : 0);
      } else {
        setHighlightedIndex((prev) =>
          prev < options.length - 1 ? prev + 1 : 0
        );
      }
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        openMenu(selectedIndex >= 0 ? selectedIndex : options.length - 1);
      } else {
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : options.length - 1
        );
      }
      return;
    }

    if (e.key === "Home" && open) {
      e.preventDefault();
      setHighlightedIndex(0);
      return;
    }

    if (e.key === "End" && open) {
      e.preventDefault();
      setHighlightedIndex(options.length - 1);
      return;
    }

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) {
        openMenu();
      } else if (highlightedIndex >= 0 && options[highlightedIndex]) {
        selectOption(options[highlightedIndex]);
      }
      return;
    }

    if (e.key === "Tab" && open) {
      setOpen(false);
      return;
    }

    // Typeahead quick jump by first letters
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const nextBuffer = (typeaheadRef.current.buffer + e.key).toLowerCase();
      typeaheadRef.current.buffer = nextBuffer;
      if (typeaheadRef.current.timer) {
        window.clearTimeout(typeaheadRef.current.timer);
      }
      typeaheadRef.current.timer = window.setTimeout(() => {
        typeaheadRef.current.buffer = "";
      }, 600);

      const matchIdx = options.findIndex((opt) =>
        opt.label.toLowerCase().startsWith(nextBuffer)
      );
      if (matchIdx >= 0) {
        if (!open) {
          onChange(options[matchIdx].value);
        } else {
          setHighlightedIndex(matchIdx);
        }
      }
    }
  }

  const triggerClasses =
    variant === "inline"
      ? `group w-full flex items-center justify-between gap-2 bg-transparent py-1 text-left text-[15px] font-medium transition-colors duration-200 cursor-pointer focus:outline-none rounded-lg focus-editorial ${
          disabled ? "opacity-55 cursor-not-allowed" : "text-ink hover:text-ink-strong"
        }`
      : `group w-full h-12 flex items-center justify-between gap-3 rounded-full border px-4 text-left text-[15px] font-medium transition-all duration-200 cursor-pointer focus:outline-none focus-editorial ${
          open
            ? "border-ink/40 bg-cream shadow-[0_6px_20px_rgba(15,41,39,0.07)]"
            : "border-hairline bg-paper hover:border-ink/30"
        } ${disabled ? "opacity-55 cursor-not-allowed" : "text-ink"}`;

  const displayLabel = selectedOption ? selectedOption.label : placeholder;
  const isPlaceholder = !selectedOption;

  const popover =
    open && coords && mounted
      ? createPortal(
          <div
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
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
              className={`rounded-[20px] bg-cream/98 backdrop-blur-xl border border-hairline shadow-[0_24px_60px_rgba(15,28,26,0.18),0_4px_16px_rgba(15,28,26,0.06)] p-1.5 ${
                coords.placement === "top"
                  ? "animate-dropdown-up origin-bottom"
                  : "animate-dropdown-down origin-top"
              }`}
            >
              <div
                style={{ maxHeight: coords.maxHeight }}
                className="overflow-y-auto editorial-scrollbar space-y-0.5 pr-0.5"
              >
                {options.map((opt, idx) => {
                  const isSelected = opt.value === value;
                  const isHighlighted = idx === highlightedIndex;

                  return (
                    <button
                      key={`${opt.value}-${idx}`}
                      ref={(el) => {
                        optionRefs.current[idx] = el;
                      }}
                      id={`${id}-option-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      onClick={() => selectOption(opt)}
                      className={`w-full flex items-center justify-between gap-3 rounded-[14px] px-3.5 py-2.5 text-left transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? "bg-brand-50 text-ink"
                          : isHighlighted
                          ? "bg-paper text-ink"
                          : "text-ink/90 hover:bg-paper/80"
                      }`}
                    >
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-[14.5px] leading-snug truncate ${
                            isSelected ? "font-semibold text-ink" : "font-medium"
                          }`}
                        >
                          {opt.label}
                        </span>
                        {opt.description && (
                          <span className="block text-[12px] text-muted leading-snug truncate mt-0.5">
                            {opt.description}
                          </span>
                        )}
                      </span>
                      {isSelected && (
                        <span className="w-6 h-6 rounded-full bg-cream border border-hairline flex items-center justify-center shrink-0">
                          <CheckLine className="w-3.5 h-3.5 text-terracotta" />
                        </span>
                      )}
                    </button>
                  );
                })}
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
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={
          open && highlightedIndex >= 0
            ? `${id}-option-${highlightedIndex}`
            : undefined
        }
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={triggerClasses}
      >
        <span
          className={`truncate ${
            isPlaceholder ? "text-muted" : "text-ink"
          }`}
        >
          {displayLabel}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 shrink-0 text-muted transition-transform duration-200 group-hover:text-ink ${
            open ? "rotate-180 text-terracotta" : ""
          }`}
        />
      </button>
      {popover}
    </>
  );
}
