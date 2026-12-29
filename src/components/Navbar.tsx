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
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lic-navy text-lic-gold shadow-sm ring-2 ring-lic-gold/30">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-extrabold tracking-tight text-lic-navy sm:text-base">
              {lang === 'en' ? ADVISOR.name : ADVISOR.nameHi}
            </div>
            <div className="truncate text-[11px] font-semibold text-lic-slate">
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
