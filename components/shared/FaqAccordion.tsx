"use client";
import { useState } from "react";

export type FaqItem = { question: string; answer: string };

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.question} className="bg-white rounded-sm border border-cream-dark overflow-hidden">
            <button
              onClick={() => setOpenIndex(open ? null : i)}
              className="w-full flex items-center gap-3 text-left px-6 py-5"
              aria-expanded={open}
            >
              <span className={`text-navy/50 text-xs transition-transform duration-200 shrink-0 ${open ? "rotate-0" : "-rotate-90"}`}>
                ▼
              </span>
              <span className="font-semibold text-navy text-base">{item.question}</span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-200 ${open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}
            >
              <p className="px-6 pb-5 pl-[42px] text-navy/60 text-sm leading-relaxed">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
