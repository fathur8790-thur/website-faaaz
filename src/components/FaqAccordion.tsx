"use client";

import { useState } from "react";
import { FAQS } from "@/data/site";

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="border-t border-hairline">
      {FAQS.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.question} className="border-b border-hairline">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 py-5 sm:py-6 text-left cursor-pointer focus-editorial group"
              >
                <span className="text-lg sm:text-[20px] font-medium text-ink leading-[1.3]">
                  {faq.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`w-11 h-11 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    isOpen
                      ? "bg-ink text-cream border-ink"
                      : "border-hairline text-ink group-hover:border-ink"
                  }`}
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    className="w-4 h-4"
                  >
                    {isOpen ? (
                      <path d="M4 10h12" />
                    ) : (
                      <path d="M10 4v12M4 10h12" />
                    )}
                  </svg>
                </span>
              </button>
            </h3>

            <div
              className={`grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-6 text-base text-muted leading-relaxed max-w-[60ch]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
