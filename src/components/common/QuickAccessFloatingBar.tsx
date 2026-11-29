'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUp, BookOpen, FileText, Volume2, Sparkles, Compass } from 'lucide-react';
import { useStore } from '@/store/useStore';

export const QuickAccessFloatingBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const { currentAudio } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsOpenMenu(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!isVisible) return null;

  // Bottom offset dynamically adjusts if audio bar is actively displayed
  const bottomOffsetClass = currentAudio 
    ? 'bottom-24 sm:bottom-28' 
    : 'bottom-6 sm:bottom-8';

  return (
    <div 
      className={`fixed ${bottomOffsetClass} left-4 sm:left-7 z-[9990] flex flex-col items-start gap-2 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4`}
    >
      {/* Quick Access Popup Menu */}
      {isOpenMenu && (
        <div className="bg-[var(--card-bg)] border-2 border-[#1B889A] rounded-2xl p-3 shadow-2xl backdrop-blur-xl mb-1 min-w-[200px] space-y-2 animate-in zoom-in-95 fade-in duration-150 modern-card">
          <div className="text-[11px] font-extrabold text-[#1B889A] pb-1.5 border-b border-[var(--card-border)] flex items-center justify-between font-serif-persian">
            <span>دسترسی سریع به بخش‌ها:</span>
          </div>

          <div className="flex flex-col gap-1 text-xs">
            <Link
              href="/magazine"
              onClick={() => setIsOpenMenu(false)}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-[#1B889A]/15 text-[var(--text-primary)] hover:text-[#1B889A] transition-colors font-bold"
            >
              <BookOpen className="w-4 h-4 text-[#1B889A]" />
              <span>آرشیو مجله مهدویت</span>
            </Link>

            <Link
              href="/content"
              onClick={() => setIsOpenMenu(false)}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-[#1B889A]/15 text-[var(--text-primary)] hover:text-[#1B889A] transition-colors font-bold"
            >
              <FileText className="w-4 h-4 text-[#1B889A]" />
              <span>نوشته‌ها و مقالات</span>
            </Link>

            <Link
              href="/media"
              onClick={() => setIsOpenMenu(false)}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-[#1B889A]/15 text-[var(--text-primary)] hover:text-[#1B889A] transition-colors font-bold"
            >
              <Volume2 className="w-4 h-4 text-[#1B889A]" />
              <span>مرکز چندرسانه‌ای</span>
            </Link>
          </div>
        </div>
      )}

      {/* Main Floating Quick Access Buttons Bar */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-[var(--card-bg)]/90 backdrop-blur-md border-2 border-[#1B889A] shadow-2xl modern-card">
        {/* Quick Menu Toggle Button */}
        <button
          onClick={() => setIsOpenMenu(!isOpenMenu)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
            isOpenMenu
              ? 'bg-[#1B889A] text-white shadow-md'
              : 'text-[var(--text-primary)] hover:bg-[#1B889A]/15 hover:text-[#1B889A]'
          }`}
          title="دسترسی سریع به بخش‌های اصلی سایت"
        >
          <Compass className="w-4 h-4 text-[#1B889A] group-hover:rotate-45 transition-transform" />
          <span className="hidden sm:inline font-serif-persian">دسترسی سریع</span>
        </button>

        <div className="w-px h-5 bg-[var(--card-border)]" />

        {/* Scroll To Top Button */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1B889A] hover:bg-[#156d7b] text-white text-xs font-bold transition-all shadow-md active:scale-95 group"
          title="بازگشت به ابتدای صفحه"
          aria-label="بازگشت به بالا"
        >
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          <span className="font-serif-persian">بالا</span>
        </button>
      </div>
    </div>
  );
};
