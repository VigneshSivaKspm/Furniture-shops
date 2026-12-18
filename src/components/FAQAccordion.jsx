import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/faqs';

export default function FAQAccordion() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-[#D9D1C4] border-y border-[#D9D1C4]">
      {FAQS.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="w-full py-4 sm:py-5 text-left flex items-center justify-between gap-4 group focus-visible:outline-2 focus-visible:outline-[#B76D51] rounded-[4px]"
              >
                <span className="flex items-baseline gap-3.5">
                  <span className="font-mono-spec text-xs text-[#737B63] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-lg sm:text-xl font-medium text-[#292A25] group-hover:text-[#594437] transition-colors">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#594437] shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pl-8 sm:pl-9 pr-4 text-sm sm:text-base text-[#706F66] leading-relaxed"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
