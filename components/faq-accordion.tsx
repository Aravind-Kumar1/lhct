"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    question: "How can I donate to Loving Hands Charitable Trust?",
    answer:
      "You can scan our official UPI QR code on the Donate page or transfer directly to our State Bank of India account (A/C: 40209767666, IFSC: SBIN0016524) or Google Pay (9491218787).",
  },
  {
    question: "Can I sponsor a meal or donate groceries in person?",
    answer:
      "Yes. Families and well-wishers frequently sponsor special meals for children at the LHCT Orphanage or drop off rice, dry groceries, clothes, and school supplies at our Babu Naidu Nagar, Film Nagar centre.",
  },
  {
    question: "Can I visit the children's home or volunteer?",
    answer:
      "Visitors and volunteers are warmly welcomed. Please call us ahead at 040-20010087 or +91 97043 14487 so our team can coordinate a suitable time for your visit.",
  },
  {
    question: "When are Sunday Fellowship & Prayer Meetings held?",
    answer:
      "We gather every Sunday for Christian worship, scripture encouragement, and prayer at our centre in Babu Naidu Nagar, Film Nagar, Shaikpet. Everyone is welcome to join.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition ${
              isOpen
                ? "border-emerald-brand/30 bg-white shadow-sm"
                : "border-border-pure bg-white/75 hover:bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-serif-display text-base font-bold text-emerald-deep">
                {item.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-emerald-brand transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-border-pure/70 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
