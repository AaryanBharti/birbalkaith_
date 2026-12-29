import { Phone, Globe, ShieldCheck } from 'lucide-react';
import { ADVISOR } from '../data/advisor';
import { Lang } from '../types';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-lic-navy/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 min-w-0">
          <div className="lic-brand-emblem flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lic-navy text-lic-gold shadow-lg ring-2 ring-lic-gold/40">
            <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
              <path d="M24 3 42 10v12c0 11-7.5 18.5-18 23C13.5 40.5 6 33 6 22V10L24 3Z" fill="none" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 25c4-5 8-5 12-1 4-4 8-4 12 1M14 30c6 4 14 4 20 0M19 17h10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-sm font-extrabold tracking-tight text-lic-navy sm:text-base">
                {lang === 'en' ? ADVISOR.name : ADVISOR.nameHi}
              </span>
              <span className="rounded-md bg-lic-gold/20 px-1.5 py-0.5 text-[9px] font-black tracking-widest text-lic-navy">LIC</span>
            </div>
            <div className="truncate text-[10px] font-bold uppercase tracking-[0.12em] text-lic-slate">
              {ADVISOR.role[lang]}
            </div>
          </div>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-lic-slate md:flex">
          <a href="#plans" className="transition hover:text-lic-navy">
            {lang === 'en' ? 'Plans' : 'प्लान'}
          </a>
          <a href="#calculator" className="transition hover:text-lic-navy">
            {lang === 'en' ? 'Ready Reckoner' : 'रेडी रेकनर'}
          </a>
          <a href="#all-posters" className="transition hover:text-lic-navy">
            {lang === 'en' ? '33-Poster Index' : '33 पोस्टर सूची'}
          </a>
          <a href="#contact" className="transition hover:text-lic-navy">
            {lang === 'en' ? 'Contact' : 'संपर्क'}
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-full border border-lic-navy/15 bg-lic-sky px-3 py-1.5 text-xs font-bold text-lic-navy transition hover:border-lic-blue/40 hover:bg-lic-blue/10"
            aria-label="Toggle language between English and Hindi"
          >
            <Globe className="h-3.5 w-3.5 text-lic-blue" />
            <span>{lang === 'en' ? 'हिंदी' : 'English'}</span>
          </button>

          <a
            href={ADVISOR.telHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-lic-navy px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-lic-blue sm:px-4 sm:py-2 sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 text-lic-gold" />
            <span className="hidden sm:inline">{ADVISOR.phoneDisplay}</span>
            <span className="sm:hidden">{lang === 'en' ? 'Call' : 'कॉल'}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
