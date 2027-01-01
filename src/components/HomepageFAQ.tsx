"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

const DEFAULT_FAQS: FAQItem[] = [
  {
    question: "What orthopaedic specialities are available at Nalvin Hospital?",
    answer:
      "Nalvin Hospital focuses on five core orthopaedic specialities: Orthopaedic Trauma Surgery, Knee Arthroscopic Surgery, Shoulder Arthroscopic Surgery, Hip Replacement Surgery, and Knee Replacement Surgery.",
  },
  {
    question: "Does Nalvin Hospital provide knee arthroscopic surgery?",
    answer:
      "Yes. Nalvin Hospital provides minimally invasive knee arthroscopic evaluation and surgical procedures for knee joint, meniscus, and ligament conditions.",
  },
  {
    question: "Does Nalvin Hospital provide shoulder arthroscopic surgery?",
    answer:
      "Yes. Shoulder arthroscopic evaluation and surgical care for shoulder joint mobility and stability are among our confirmed orthopaedic specialities.",
  },
  {
    question: "Does Nalvin Hospital provide hip and knee replacement surgery?",
    answer:
      "Yes. Nalvin Hospital offers both Hip Replacement Surgery and Knee Replacement Surgery with structured clinical evaluation and post-operative follow-up.",
  },
  {
    question: "How can I contact Nalvin Hospital?",
    answer:
      "You can reach Nalvin Hospital through our Contact page (/contact) for general hospital enquiries, directions, and consultation information.",
  },
  {
    question: "Where can I find information about the doctor?",
    answer:
      "Full details about Dr. M. Venkatesh (MS Ortho), Founder of Nalvin Hospital, and his confirmed orthopaedic specialities are available in the Meet Our Doctor section on this page and on the About Hospital page (/about#meet-our-doctor).",
  },
];

export default function HomepageFAQ({ items = DEFAULT_FAQS }: { items?: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div key={item.question} className="transition-colors">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 py-4 sm:py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087F83] group"
              >
                <span className="text-sm sm:text-base font-bold text-[#102344] group-hover:text-[#087F83] transition-colors">
                  {item.question}
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-[#087F83] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-8 text-sm text-[#475569] leading-relaxed"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
