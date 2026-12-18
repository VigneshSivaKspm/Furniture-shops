import React from 'react';
import { Lock } from 'lucide-react';

const DEMO_FIELDS = [
  { id: 'demo-name', label: 'Full Name', placeholder: 'Demonstration placeholder — static field', type: 'text' },
  { id: 'demo-phone', label: 'Contact Number', placeholder: '+91 XXXXX XXXXX (Demo only)', type: 'tel' },
  { id: 'demo-email', label: 'Email Address', placeholder: 'visitor@example.com (Demo only)', type: 'email' },
  {
    id: 'demo-category',
    label: 'Furniture Category',
    placeholder: 'e.g. Sofas & Sectionals, Dining Furniture',
    type: 'text',
  },
  { id: 'demo-room', label: 'Room Type', placeholder: 'e.g. Living Room, Bedroom, Home Office', type: 'text' },
  {
    id: 'demo-space',
    label: 'Approximate Space Requirements',
    placeholder: 'e.g. 16 ft × 12 ft living area (Illustrative)',
    type: 'text',
  },
  {
    id: 'demo-material',
    label: 'Preferred Material',
    placeholder: 'e.g. Walnut-inspired finish, Oat linen weave',
    type: 'text',
  },
  {
    id: 'demo-style',
    label: 'Preferred Furniture Style',
    placeholder: 'e.g. Modern Minimalist, Warm Natural Living',
    type: 'text',
  },
];

export default function DemoEnquiry() {
  return (
    <div
      aria-labelledby="demo-enquiry-heading"
      className="bg-[#F8F6F0] border border-[#D9D1C4] rounded-[10px] p-6 sm:p-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#D9D1C4]">
        <div>
          <span className="font-mono-spec text-[11px] uppercase tracking-wider text-[#737B63]">
            Static Interface Preview
          </span>
          <h3 id="demo-enquiry-heading" className="font-display text-2xl font-medium text-[#292A25]">
            Furniture Enquiry Interface — Demo
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-[#EDE7DC] border border-[#D9D1C4] text-xs font-medium text-[#594437] shrink-0">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          Read-Only Demo Controls
        </span>
      </div>

      <div
        role="note"
        className="mt-5 p-3.5 rounded-[6px] bg-[#E4E8DD]/80 border border-[#D9D1C4] text-xs sm:text-sm text-[#292A25] font-medium"
      >
        This is a demonstration enquiry interface. No information is collected or submitted.
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        aria-disabled="true"
        className="mt-6 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DEMO_FIELDS.map((field) => (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="block text-xs font-semibold uppercase tracking-wider text-[#706F66] mb-1.5"
              >
                {field.label}
              </label>
              <input
                id={field.id}
                type={field.type}
                disabled
                readOnly
                placeholder={field.placeholder}
                className="w-full px-3.5 py-2.5 text-sm rounded-[6px] border border-[#D9D1C4] bg-[#EDE7DC]/55 text-[#706F66] placeholder:text-[#706F66]/80 cursor-not-allowed"
              />
            </div>
          ))}
        </div>

        <div>
          <label
            htmlFor="demo-customisation"
            className="block text-xs font-semibold uppercase tracking-wider text-[#706F66] mb-1.5"
          >
            Customisation Requirements
          </label>
          <input
            id="demo-customisation"
            type="text"
            disabled
            readOnly
            placeholder="e.g. Custom sofa configuration or wardrobe dimensions (Demo only)"
            className="w-full px-3.5 py-2.5 text-sm rounded-[6px] border border-[#D9D1C4] bg-[#EDE7DC]/55 text-[#706F66] placeholder:text-[#706F66]/80 cursor-not-allowed"
          />
        </div>

        <div>
          <label
            htmlFor="demo-message"
            className="block text-xs font-semibold uppercase tracking-wider text-[#706F66] mb-1.5"
          >
            Additional Message
          </label>
          <textarea
            id="demo-message"
            rows={3}
            disabled
            readOnly
            placeholder="Static demonstration message box — disabled to ensure zero data collection."
            className="w-full px-3.5 py-2.5 text-sm rounded-[6px] border border-[#D9D1C4] bg-[#EDE7DC]/55 text-[#706F66] placeholder:text-[#706F66]/80 cursor-not-allowed resize-none"
          />
        </div>

        <div className="pt-2">
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="w-full sm:w-auto px-6 py-3 text-sm font-semibold rounded-[6px] bg-[#B76D51]/75 text-[#F8F6F0] cursor-not-allowed"
          >
            Request Furniture Enquiry — Demo
          </button>
        </div>
      </form>
    </div>
  );
}
