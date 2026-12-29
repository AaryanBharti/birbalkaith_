import { useState } from 'react';
import { Calculator, Phone, MessageCircle, Info } from 'lucide-react';
import { JEEVAN_LAKSHYA_TABLE, RECKONER_16_25 } from '../data/plans';
import { ADVISOR, buildWhatsAppLink } from '../data/advisor';
import { Lang } from '../types';

interface InteractiveReckonerProps {
  lang: Lang;
  onOpenPlanById: (id: string) => void;
}

export function InteractiveReckoner({ lang, onOpenPlanById }: InteractiveReckonerProps) {
  const [selectedIdx, setSelectedIdx] = useState(3);
  const [lakshyaIdx, setLakshyaIdx] = useState(5);

  const item = RECKONER_16_25[selectedIdx];
  const totalPaid = item.monthly * 12 * 16;
  const gain = item.maturity - totalPaid;
  const lakshya = JEEVAN_LAKSHYA_TABLE[lakshyaIdx];

  const waQuote = buildWhatsAppLink(
    lang === 'en'
      ? `Namaste Birbal ji, I checked the 16-Pay / 25-Yr calculator for ₹${item.monthly.toLocaleString('en-IN')}/month (Est. ₹${item.maturity.toLocaleString('en-IN')}). Please share the exact official LIC Benefit Illustration for my age.`
      : `नमस्ते बीरबल जी, मैंने 16 वर्ष भुगतान / 25 वर्ष मैच्योरिटी चार्ट में ₹${item.monthly.toLocaleString('en-IN')}/माह (अनुमानित ₹${item.maturity.toLocaleString('en-IN')}) देखा। कृपया मेरी आयु अनुसार आधिकारिक LIC कोटेशन भेजें।`
  );

  return (
    <section id="calculator" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-lic-goldLight px-3 py-1 text-xs font-extrabold text-lic-goldDark">
            <Calculator className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Interactive Ready Reckoners' : 'इंटरएक्टिव रेडी रेकनर'}</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-lic-navy sm:text-3xl">
            {lang === 'en' ? 'Instant Maturity & Premium Explorer' : 'तुरंत प्रीमियम और मैच्योरिटी तुलना'}
          </h2>
        </div>
        <p className="max-w-md text-xs text-lic-slate sm:text-sm">
          {lang === 'en'
            ? 'Built directly from Poster #30 (Jeevan Labh 736 style) and Poster #17 (Jeevan Lakshya 733).'
            : 'पोस्टर #30 (जीवन लाभ 736 चार्ट) और पोस्टर #17 (जीवन लक्ष्य 733 रेडी रेकनर) पर सीधे आधारित।'}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-lic-navy/10 bg-white p-5 shadow-card sm:p-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-lic-blue">
                {lang === 'en' ? 'Poster #30 • Jeevan Labh 736 (25/16)' : 'पोस्टर #30 • जीवन लाभ 736 (25/16)'}
              </span>
              <h3 className="mt-1 text-lg font-extrabold text-lic-navy">
                {lang === 'en' ? 'Pay 16 Years → Maturity at 25th Year' : '16 वर्ष जमा करें → 25वें वर्ष मैच्योरिटी पाएं'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenPlanById('jeevan-labh-16-25-reckoner')}
              className="shrink-0 rounded-lg bg-lic-sky px-2.5 py-1.5 text-[11px] font-bold text-lic-blue hover:bg-lic-blue/15"
            >
              {lang === 'en' ? 'Full Table' : 'पूरा चार्ट'}
            </button>
          </div>

          <div className="mt-5 rounded-2xl bg-lic-sky/70 p-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold text-lic-slate">
                {lang === 'en' ? 'Monthly Saving' : 'मासिक बचत'}
              </span>
              <span className="text-3xl font-extrabold text-lic-navy">
                ₹{item.monthly.toLocaleString('en-IN')}
                <span className="text-xs font-semibold text-lic-slate">/{lang === 'en' ? 'mo' : 'माह'}</span>
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={RECKONER_16_25.length - 1}
              value={selectedIdx}
              onChange={(e) => setSelectedIdx(Number(e.target.value))}
              className="mt-4 h-2 w-full cursor-pointer appearance-none rounded-lg bg-lic-navy/15 accent-lic-blue"
              aria-label="Select monthly saving amount"
            />
            <div className="mt-2 flex justify-between text-[11px] font-semibold text-lic-slate">
              <span>₹800/mo</span>
              <span>₹2,700/mo</span>
              <span>₹7,500/mo</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] font-semibold text-lic-slate">
                {lang === 'en' ? 'Total Paid (16 Yr)' : 'कुल जमा (16 वर्ष)'}
              </div>
              <div className="mt-1 text-sm font-extrabold text-lic-ink sm:text-base">
                ₹{totalPaid.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <div className="text-[11px] font-semibold text-emerald-700">
                {lang === 'en' ? 'Est. Maturity' : 'अनुमानित मैच्योरिटी'}
              </div>
              <div className="mt-1 text-sm font-extrabold text-emerald-800 sm:text-base">
                ₹{item.maturity.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-lic-goldLight p-3">
              <div className="text-[11px] font-semibold text-lic-goldDark">
                {lang === 'en' ? 'Est. Gain' : 'अनुमानित लाभ'}
              </div>
              <div className="mt-1 text-sm font-extrabold text-lic-navy sm:text-base">
                +₹{gain.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-lic-slate">
              <span className="w-20">{lang === 'en' ? 'You Pay' : 'आपका जमा'}</span>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-lic-navy transition-all duration-300"
                  style={{ width: `${Math.round((totalPaid / item.maturity) * 100)}%` }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-semibold text-emerald-700">
              <span className="w-20">{lang === 'en' ? 'You Get*' : 'कुल लाभ*'}</span>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-full rounded-full bg-emerald-500 transition-all duration-300" />
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={waQuote}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{lang === 'en' ? 'Get Exact Quote' : 'सटीक कोटेशन लें'}</span>
            </a>
            <a
              href={ADVISOR.telHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-lic-navy px-4 py-2.5 text-xs font-bold text-white transition hover:bg-lic-blue sm:text-sm"
            >
              <Phone className="h-4 w-4 text-lic-gold" />
              <span>{lang === 'en' ? 'Call' : 'कॉल'}</span>
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-lic-navy/10 bg-white p-5 shadow-card sm:p-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-lic-blue">
                {lang === 'en' ? 'Poster #17 • Jeevan Lakshya (Plan 733)' : 'पोस्टर #17 • जीवन लक्ष्य (प्लान 733)'}
              </span>
              <h3 className="mt-1 text-lg font-extrabold text-lic-navy">
                {lang === 'en' ? 'Select Term & Check Every Premium Mode' : 'अवधि चुनें और सभी किस्त विकल्प देखें'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onOpenPlanById('jeevan-lakshya-733')}
              className="shrink-0 rounded-lg bg-lic-sky px-2.5 py-1.5 text-[11px] font-bold text-lic-blue hover:bg-lic-blue/15"
            >
              {lang === 'en' ? 'Details' : 'विवरण'}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {JEEVAN_LAKSHYA_TABLE.map((row, idx) => (
              <button
                key={row.term}
                type="button"
                onClick={() => setLakshyaIdx(idx)}
                className={`rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                  lakshyaIdx === idx
                    ? 'bg-lic-navy text-lic-gold shadow'
                    : 'border border-slate-200 bg-slate-50 text-lic-slate hover:border-lic-navy/30'
                }`}
              >
                {row.term} / {row.ppt} {lang === 'en' ? 'Yrs' : 'वर्ष'}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl bg-gradient-to-br from-lic-navy to-lic-blue p-4 text-white">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-blue-100">
                  {lang === 'en'
                    ? `Term ${lakshya.term} Yrs • Pay Only ${lakshya.ppt} Yrs`
                    : `अवधि ${lakshya.term} वर्ष • भुगतान केवल ${lakshya.ppt} वर्ष`}
                </div>
                <div className="mt-1 text-2xl font-extrabold text-lic-gold sm:text-3xl">
                  {lakshya.maturity}
                </div>
                <div className="text-[11px] text-blue-100">
                  {lang === 'en' ? 'Illustrative Est. Maturity*' : 'अनुमानित मैच्योरिटी राशि*'}
                </div>
              </div>
              <div className="hidden rounded-xl bg-white/10 px-3 py-2 text-right text-xs sm:block">
                <div className="font-bold text-lic-gold">10% SA/yr</div>
                <div className="text-blue-100">
                  {lang === 'en' ? 'Death Income' : 'मृत्यु आय लाभ'}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[10px] font-bold uppercase text-lic-slate">
                {lang === 'en' ? 'Yearly' : 'वार्षिक'}
              </div>
              <div className="mt-1 text-sm font-extrabold text-lic-navy">{lakshya.yearly}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[10px] font-bold uppercase text-lic-slate">
                {lang === 'en' ? 'Half-Yearly' : 'छमाही'}
              </div>
              <div className="mt-1 text-sm font-extrabold text-lic-navy">{lakshya.halfYearly}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[10px] font-bold uppercase text-lic-slate">
                {lang === 'en' ? 'Quarterly' : 'तिमाही'}
              </div>
              <div className="mt-1 text-sm font-extrabold text-lic-navy">{lakshya.quarterly}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[10px] font-bold uppercase text-lic-slate">
                {lang === 'en' ? 'Monthly' : 'मासिक'}
              </div>
              <div className="mt-1 text-sm font-extrabold text-lic-navy">{lakshya.monthly}</div>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-900">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lic-goldDark" />
            <span>
              {lang === 'en'
                ? 'Maturity amounts include illustrative bonuses. Call Birbal Kaith for your exact age-based LIC Benefit Illustration.'
                : 'मैच्योरिटी राशियों में अनुमानित बोनस शामिल है। अपनी सही आयु अनुसार आधिकारिक गणना हेतु बीरबल कैथ जी से संपर्क करें।'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
