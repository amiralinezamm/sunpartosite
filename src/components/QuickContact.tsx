import React from 'react';
import { Calculator, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/solarData';
import { scrollToSection } from '../utils/scroll';

// Phones and tablets: a fixed bar at the bottom; App reserves its height so it never covers content.
// Desktop: two buttons in the empty page margin, only on screens wide enough to have one
// (the fixed header already carries the WhatsApp button at every desktop width).
export const QuickContact: React.FC = () => (
  <>
    <nav
      aria-label="تماس سریع"
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-[#0C1730] border-t border-white/10 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-lg mx-auto h-16 px-3 grid grid-cols-[1fr_1.4fr_1fr] items-center gap-2 text-sm font-bold">
        <a
          href={`tel:${COMPANY_INFO.phone}`}
          id="bar-call-btn"
          className="h-12 rounded-xl bg-white/10 text-white inline-flex items-center justify-center gap-2"
        >
          <Phone className="w-5 h-5 text-[#F2B134]" aria-hidden="true" />
          تماس
        </a>
        <a
          href={COMPANY_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="bar-whatsapp-btn"
          className="h-12 rounded-xl bg-[#F2B134] text-[#0C1730] inline-flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          واتساپ
        </a>
        <a
          href="#calculator"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#calculator');
          }}
          id="bar-calculator-btn"
          className="h-12 rounded-xl bg-white/10 text-white inline-flex items-center justify-center gap-2"
        >
          <Calculator className="w-5 h-5 text-[#F2B134]" aria-hidden="true" />
          محاسبه
        </a>
      </div>
    </nav>

    <div className="hidden min-[1440px]:flex fixed bottom-6 left-4 z-40 flex-col gap-2.5">
      <a
        href={`tel:${COMPANY_INFO.phone}`}
        className="w-12 h-12 rounded-full bg-[#0C1730] text-[#F2B134] hover:bg-[#152449] flex items-center justify-center shadow-lg transition-colors"
        aria-label="تماس تلفنی مستقیم"
        title="تماس تلفنی مستقیم"
        id="floating-call-btn"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={COMPANY_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-emerald-700 text-white hover:bg-emerald-800 flex items-center justify-center shadow-lg transition-colors"
        aria-label="گفتگو در واتساپ"
        title="گفتگو در واتساپ"
        id="floating-whatsapp-btn"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  </>
);
