'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Compass, 
  History, 
  Globe2, 
  Sunrise, 
  Brain, 
  HeartHandshake, 
  Scale, 
  ArrowLeft,
  Sparkles,
  Layers,
  CheckCircle2
} from 'lucide-react';

export const EpistemologicalFrameworkSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'time' | 'epistemology'>('time');

  const timeDimensions = [
    {
      id: 'historical',
      title: '۱. زمان تاریخی (ریشه‌ها و سرچشمه‌ها)',
      subtitle: 'کاوش در مبانی، اساس و ریشه‌های معرفتی',
      icon: History,
      color: 'from-amber-500/20 to-amber-700/10 border-amber-500/40 text-amber-500',
      tagColor: 'bg-amber-500/15 text-amber-500 border-amber-500/30',
      searchTag: 'تاریخی',
      description: 'بررسی ریشه‌های تاریخی رویدادها، تبارشناسی اندیشه‌ها، نقد مکاتب بشری و استخراج عبرت‌ها و تجربیات زیسته بشر در طول تاریخ.',
      keywords: ['ریشه‌ها و مبانی', 'تجربه تاریخی', 'قوانین و سنن', 'تأمل و عبرت']
    },
    {
      id: 'contemporary',
      title: '۲. زمان معاصر (جهت‌گیری‌ها و موقعیت کنونی)',
      subtitle: 'تحلیل جهان امروز و جنگ‌های شناختی',
      icon: Globe2,
      color: 'from-[#1B889A]/20 to-[#156d7b]/10 border-[#1B889A]/40 text-[#1B889A]',
      tagColor: 'bg-[#1B889A]/15 text-[#1B889A] border-[#1B889A]/30',
      searchTag: 'معاصر',
      description: 'شناخت بحران‌های جهان مدرن، مواجهه با ماده‌گرایی، جهت‌گیری‌های فکری نسل نو، رسانه و ایستادگی در برابر جنگ‌های شناختی و ادراکی.',
      keywords: ['جهان معاصر', 'جنگ شناختی', 'تک‌گرایی و جمع‌گرایی', 'زیست مؤمنانه']
    },
    {
      id: 'future',
      title: '۳. زمان آینده (افق‌ها و چشم‌انداز مهدوی)',
      subtitle: 'هدف‌گذاری، نتایج و فردای روشن',
      icon: Sunrise,
      color: 'from-emerald-500/20 to-teal-700/10 border-emerald-500/40 text-emerald-500',
      tagColor: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
      searchTag: 'آینده',
      description: 'ترسیم جامعه آرمانی مهدوی، امیدبخشی عقلانی، تمدن‌سازی نوین، عدالت جهانی و تحقق اهداف غایی آفرینش انسان.',
      keywords: ['افق آینده', 'تمدن مهدوی', 'عدالت جهانی', 'سرنوشت انسان']
    }
  ];

  const epistemologicalPillars = [
    {
      id: 'awareness',
      title: '۱. آگاهی و شناخت',
      subtitle: 'شناخت خویشتن، جهان و مبدأ هستی',
      icon: Brain,
      badge: 'اساس اندیشه',
      searchTag: 'آگاهی',
      description: 'معرفت‌شناسی عمیق پیرامون خودشناسی، خداشناسی و جامعه‌شناسی به هدف بیداری وجدان فردی و جمعی و دستیابی به حقیقت.',
      focalPoints: ['شناخت خویشتن', 'راه و روش تفکر', 'نقد ماده‌گرایی', 'عین حقیقت']
    },
    {
      id: 'truthfulness',
      title: '۲. راست‌گویی انسان در قبال انسان',
      subtitle: 'صداقت، شفافیت و ابزارهای ارتباطی سالم',
      icon: HeartHandshake,
      badge: 'اخلاق و ارتباط',
      searchTag: 'راستگویی',
      description: 'بررسی ابزارهای پیوند سالم میان انسان‌ها، مقابله با فریب رسانه‌ای، استواری بر حق و پاسداری از کرامت انسانی در تعاملات اجتماعی.',
      focalPoints: ['راست‌گویی و صدق', 'ابزارهای ارتباطی', 'اخلاق اجتماعی', 'پیوند انسانی']
    },
    {
      id: 'responsibility',
      title: '۳. مسئولیت‌پذیری انسان در قبال انسان',
      subtitle: 'آزادی، انتخاب آگاهانه و دگرگونی سرنوشت',
      icon: Scale,
      badge: 'عمل و سرنوشت',
      searchTag: 'مسئولیت',
      description: 'باور به آزادی اصیل انسان، مسئولیت در قبال جامعه و محرومان، اهمیت تغییر و دگرگونی از درون، و شکل‌دهی آگاهانه به عادات و سرنوشت.',
      focalPoints: ['آزادی و اختیار', 'اهمیت تغییر', 'مسئولیت‌پذیری', 'سرنوشت جمعی']
    }
  ];

  return (
    <section className="bg-[var(--card-bg)] border-2 border-[#1B889A]/30 hover:border-[#1B889A] rounded-3xl p-6 sm:p-10 shadow-xl space-y-8 modern-card transition-all">
      
      {/* Header & Section Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--card-border)] pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full teal-badge text-xs font-bold shadow-xs">
            <Compass className="w-3.5 h-3.5 text-[#1B889A]" />
            <span>چارچوب معرفتی و مطالعاتی مجله</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-primary)] font-serif-persian">
            ابعاد سه‌گانه زمانی و مسئولیت‌های شناختی انسان
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-serif-persian max-w-2xl leading-relaxed">
            مبانی فکری پژوهش‌های نشریه؛ از ریشه‌های تاریخی تا افق آینده و تعهد انسان در قبال خویشتن و همنوعان.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 bg-[var(--bg-color)] p-1.5 rounded-2xl border border-[var(--card-border)] self-start sm:self-center shrink-0">
          <button
            onClick={() => setActiveTab('time')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'time'
                ? 'bg-[#1B889A] text-white shadow-md'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>ابعاد زمانی پژوهش</span>
          </button>

          <button
            onClick={() => setActiveTab('epistemology')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'epistemology'
                ? 'bg-[#1B889A] text-white shadow-md'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>انسان و شناخت</span>
          </button>
        </div>
      </div>

      {/* Content View 1: 3 Time Dimensions */}
      {activeTab === 'time' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-300">
          {timeDimensions.map((dim) => {
            const Icon = dim.icon;
            return (
              <div
                key={dim.id}
                className="bg-[var(--bg-color)] border border-[var(--card-border)] hover:border-[#1B889A] rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-sm transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${dim.color} border flex items-center justify-center shrink-0 shadow-xs group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${dim.tagColor}`}>
                      بعد زمانی
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[var(--text-primary)] font-serif-persian leading-snug">
                    {dim.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#1B889A]">
                    {dim.subtitle}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-serif-persian">
                    {dim.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[var(--card-border)]">
                  <div className="flex flex-wrap gap-1.5">
                    {dim.keywords.map((kw, kIdx) => (
                      <span key={kIdx} className="px-2 py-0.5 rounded-md bg-[var(--card-bg)] text-[10px] text-[var(--text-secondary)] border border-[var(--card-border)]">
                        {kw}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/content?search=${encodeURIComponent(dim.searchTag)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B889A] hover:underline pt-1"
                  >
                    <span>مشاهده مقالات این بعد</span>
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Content View 2: 3 Epistemological Pillars */}
      {activeTab === 'epistemology' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-300">
          {epistemologicalPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="bg-[var(--bg-color)] border border-[var(--card-border)] hover:border-[#1B889A] rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-4 shadow-sm transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-[#1B889A]/15 border border-[#1B889A]/30 text-[#1B889A] flex items-center justify-center shrink-0 shadow-xs group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1B889A]/15 text-[#1B889A] border border-[#1B889A]/30">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[var(--text-primary)] font-serif-persian leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#1B889A]">
                    {pillar.subtitle}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed font-serif-persian">
                    {pillar.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[var(--card-border)]">
                  <div className="flex flex-wrap gap-1.5">
                    {pillar.focalPoints.map((fp, fIdx) => (
                      <span key={fIdx} className="px-2 py-0.5 rounded-md bg-[var(--card-bg)] text-[10px] text-[var(--text-secondary)] border border-[var(--card-border)]">
                        {fp}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/content?search=${encodeURIComponent(pillar.searchTag)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B889A] hover:underline pt-1"
                  >
                    <span>مطالعه مقالات این محور</span>
                    <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </section>
  );
};
