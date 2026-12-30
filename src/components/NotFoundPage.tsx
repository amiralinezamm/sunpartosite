import React from 'react';
import faqImg from '../assets/mascot/faq.webp?w=400&format=webp';
import { COMPANY_INFO } from '../data/solarData';
import { BrandLogo } from './BrandLogo';

// Prerendered to dist/404.html as plain HTML (no client script), served with status 404
export const NotFoundPage: React.FC = () => (
  <div className="min-h-screen flex flex-col bg-[#0C1730] text-white">
    <header className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-5">
      <a href="/" aria-label={`صفحه اصلی ${COMPANY_INFO.name}`} className="inline-flex min-h-11 items-center">
        <BrandLogo variant="horizontal" />
      </a>
    </header>
    <main className="flex-1 flex flex-col-reverse sm:flex-row items-center justify-center gap-8 sm:gap-14 max-w-5xl w-full mx-auto px-4 sm:px-6 pb-16">
      <div className="text-center sm:text-right space-y-5 max-w-md">
        <p className="text-5xl font-black text-[#F2B134]">۴۰۴</p>
        <h1 className="text-2xl sm:text-3xl font-black">این صفحه پیدا نشد</h1>
        <p className="text-base text-slate-300 leading-relaxed">
          شاید آدرس اشتباه نوشته شده یا صفحه جابه‌جا شده باشد. از اینجا ادامه بدهید:
        </p>
        <div className="flex flex-wrap justify-center sm:justify-start gap-3">
          <a href="/" className="inline-flex min-h-12 items-center px-6 rounded-xl bg-[#F2B134] text-slate-950 font-bold">
            صفحه اصلی
          </a>
          <a href="/#calculator" className="inline-flex min-h-12 items-center px-6 rounded-xl border border-white/25 font-bold">
            محاسبه‌گر سیستم
          </a>
          <a href={`tel:${COMPANY_INFO.phone}`} className="inline-flex min-h-12 items-center px-6 rounded-xl border border-white/25 font-bold">
            تماس تلفنی
          </a>
        </div>
      </div>
      <img src={faqImg} alt="" width={400} height={874} className="h-56 sm:h-96 w-auto" />
    </main>
  </div>
);
