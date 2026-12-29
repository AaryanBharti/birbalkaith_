import { useState } from 'react';
import { FileCheck2, ChevronDown, ChevronUp, ArrowUpRight } from 'lucide-react';
import { POSTER_INDEX } from '../data/plans';
import { Lang } from '../types';

interface PosterIndexTableProps {
  lang: Lang;
  onOpenPlanById: (id: string) => void;
}

export function PosterIndexTable({ lang, onOpenPlanById }: PosterIndexTableProps) {
  const [expanded, setExpanded] = useState(false);
  const visibleRows = expanded ? POSTER_INDEX : POSTER_INDEX.slice(0, 10);

  return (
    <section id="all-posters" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-lic-navy/10 bg-white p-5 shadow-card sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-lic-sky px-3 py-1 text-xs font-extrabold text-lic-blue">
              <FileCheck2 className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? '100% Complete Transparency' : '100% पूर्ण पारदर्शिता'}</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-lic-navy sm:text-3xl">
              {lang === 'en' ? 'Complete 33-Poster Reference Index' : 'सभी 33 पोस्टरों की पूरी सूची'}
            </h2>
            <p className="mt-1 text-xs text-lic-slate sm:text-sm">
              {lang === 'en'
                ? 'Every single poster from page 1 to page 33 is mapped to its official LIC plan & full explanation. Click any row to open details.'
                : 'पेज 1 से पेज 33 तक हर एक पोस्टर को उसके आधिकारिक LIC प्लान और पूरे विवरण से जोड़ा गया है। विवरण देखने हेतु किसी भी पंक्ति पर क्लिक करें।'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-lic-navy px-4 py-2.5 text-xs font-bold text-white transition hover:bg-lic-blue"
          >
            <span>
              {expanded
                ? lang === 'en' ? 'Show Compact List' : 'छोटी सूची दिखाएं'
                : lang === 'en' ? 'View All 33 Posters' : 'सभी 33 पोस्टर देखें'}
            </span>
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
            <thead className="bg-lic-navy text-white">
              <tr>
                <th className="px-4 py-3 font-bold">#</th>
                <th className="px-4 py-3 font-bold">{lang === 'en' ? 'Poster Title' : 'पोस्टर का नाम'}</th>
                <th className="px-4 py-3 font-bold">{lang === 'en' ? 'Mapped LIC Plan' : 'संबद्ध LIC प्लान'}</th>
                <th className="px-4 py-3 font-bold">{lang === 'en' ? 'Key Highlight' : 'मुख्य बिंदु'}</th>
                <th className="px-4 py-3 text-right font-bold">{lang === 'en' ? 'Details' : 'विवरण'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {visibleRows.map((row) => (
                <tr
                  key={row.posterNumber}
                  onClick={() => onOpenPlanById(row.planId)}
                  className="cursor-pointer transition hover:bg-lic-sky/60"
                >
                  <td className="px-4 py-3 font-extrabold text-lic-blue">#{row.posterNumber}</td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-lic-navy">{row.posterTitle[lang]}</div>
                    {row.note && (
                      <div className="mt-0.5 text-[11px] font-medium text-amber-700">{row.note[lang]}</div>
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium text-lic-slate">{row.mappedLicPlan}</td>
                  <td className="px-4 py-3 font-bold text-emerald-700">{row.keyHighlight}</td>
                  <td className="px-4 py-3 text-right">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-lic-sky px-2.5 py-1 text-xs font-bold text-lic-blue">
                      {lang === 'en' ? 'Open' : 'देखें'}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!expanded && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="text-xs font-extrabold text-lic-blue underline-offset-4 hover:underline sm:text-sm"
            >
              {lang === 'en'
                ? `+ Show remaining ${POSTER_INDEX.length - 10} posters (Posters #11–#33)`
                : `+ बाकी ${POSTER_INDEX.length - 10} पोस्टर देखें (पोस्टर #11 से #33)`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
