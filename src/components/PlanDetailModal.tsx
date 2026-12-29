import { useEffect, useState } from 'react';
import {
  X,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Share2,
  Check,
  ShieldCheck,
  CalendarClock,
  Table2,
} from 'lucide-react';
import { ADVISOR, buildWhatsAppLink } from '../data/advisor';
import { Lang, PlanEntry } from '../types';

interface PlanDetailModalProps {
  plan: PlanEntry | null;
  lang: Lang;
  onClose: () => void;
}

const TIMELINE_STYLES = {
  pay: { dot: 'bg-lic-navy ring-lic-navy/20', badge: 'bg-lic-sky text-lic-navy' },
  receive: { dot: 'bg-emerald-500 ring-emerald-500/20', badge: 'bg-emerald-50 text-emerald-700' },
  maturity: { dot: 'bg-lic-gold ring-lic-gold/30', badge: 'bg-lic-goldLight text-lic-goldDark' },
  cover: { dot: 'bg-blue-600 ring-blue-600/20', badge: 'bg-sky-50 text-sky-700' },
  info: { dot: 'bg-slate-400 ring-slate-400/20', badge: 'bg-slate-100 text-slate-700' },
};

export function PlanDetailModal({ plan, lang, onClose }: PlanDetailModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!plan) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [plan, onClose]);

  useEffect(() => {
    setCopied(false);
  }, [plan?.id]);

  if (!plan) return null;

  const posterLabel =
    plan.posterNumbers.length > 1
      ? `${lang === 'en' ? 'Posters' : 'पोस्टर'} #${plan.posterNumbers.join(' & #')}`
      : `${lang === 'en' ? 'Poster' : 'पोस्टर'} #${plan.posterNumbers[0]}`;

  const shareUrl = `${window.location.origin}${window.location.pathname}?plan=${plan.id}`;
  const waMessage = buildWhatsAppLink(
    lang === 'en'
      ? `Namaste Birbal ji, I reviewed "${plan.title.en}" (${posterLabel}) on your website. Please share the exact official LIC Benefit Illustration for my age.\n${shareUrl}`
      : `नमस्ते बीरबल जी, मैंने आपकी वेबसाइट पर "${plan.title.hi}" (${posterLabel}) देखा। कृपया मेरी आयु के अनुसार आधिकारिक LIC कोटेशन भेजें।\n${shareUrl}`
  );

  const mailHref = `mailto:${ADVISOR.email}?subject=${encodeURIComponent(
    `LIC Plan Inquiry: ${plan.title.en} (${posterLabel})`
  )}&body=${encodeURIComponent(
    `Namaste Birbal ji,\n\nI would like official details and a personalized premium illustration for:\n${plan.title.en} (${posterLabel})\n\nMy Age: \nPreferred Monthly Budget: \nMy Phone: `
  )}`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt('Copy this plan link:', shareUrl);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-lic-navy/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plan-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="hero-grid-pattern relative shrink-0 px-5 pb-5 pt-5 text-white sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2 pr-10">
            <span className="rounded-full bg-lic-gold px-2.5 py-0.5 text-[11px] font-extrabold text-lic-navy">
              {posterLabel}
            </span>
            {plan.officialPlanBadge && (
              <span className="rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-white">
                {plan.officialPlanBadge}
              </span>
            )}
            {plan.posterBadge && (
              <span className="rounded-full bg-sky-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-sky-100">
                {plan.posterBadge}
              </span>
            )}
          </div>

          <h2 id="plan-modal-title" className="mt-3 pr-8 text-xl font-extrabold leading-snug sm:text-2xl">
            {plan.title[lang]}
          </h2>
          <p className="mt-1 text-xs font-medium text-blue-100 sm:text-sm">{plan.subtitle[lang]}</p>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {plan.keyMetrics.map((m, idx) => (
              <div key={idx} className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 backdrop-blur">
                <div className="text-[10px] font-semibold text-blue-100">{m.label[lang]}</div>
                <div className="mt-0.5 text-sm font-extrabold text-lic-gold sm:text-base">{m.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <section aria-label={lang === 'en' ? 'Original poster' : 'मूल पोस्टर'}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-lic-blue">
                {lang === 'en' ? 'Original Poster' : 'मूल पोस्टर'}
              </h3>
              <span className="text-[11px] font-semibold text-lic-slate">
                {lang === 'en' ? 'From the 33-page poster collection' : '33-पेज पोस्टर संग्रह से'}
              </span>
            </div>
            <div className={plan.posterNumbers.length > 1 ? 'grid gap-3 sm:grid-cols-2' : 'grid gap-3'}>
              {plan.posterNumbers.map((posterNumber) => (
                <figure key={posterNumber} className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  <img
                    src={'/posters/poster-page-' + String(posterNumber).padStart(2, '0') + '.jpg'}
                    alt={'LIC poster ' + posterNumber + ': ' + plan.title.en}
                    loading="lazy"
                    className="mx-auto block h-auto max-h-[680px] w-full object-contain"
                  />
                  <figcaption className="border-t border-slate-200 px-3 py-2 text-center text-[11px] font-semibold text-lic-slate">
                    {lang === 'en' ? 'Poster #' + posterNumber : 'पोस्टर #' + posterNumber}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-lic-blue">
              {lang === 'en' ? 'Plan Overview' : 'योजना का सरल विवरण'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-lic-ink">{plan.summary[lang]}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-lic-navy">
              {lang === 'en' ? 'All Key Points From Poster' : 'पोस्टर के सभी मुख्य लाभ और बिंदु'}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {plan.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-lic-ink">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{h[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          {plan.timeline && plan.timeline.length > 0 && (
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-lic-navy">
                <CalendarClock className="h-4 w-4 text-lic-blue" />
                <span>{lang === 'en' ? 'How Money Flows (Timeline)' : 'कब जमा करें और कब लाभ पाएं'}</span>
              </h3>
              <div className="mt-3 space-y-2.5 border-l-2 border-lic-navy/15 pl-4">
                {plan.timeline.map((step, i) => {
                  const st = TIMELINE_STYLES[step.type];
                  return (
                    <div key={i} className="relative flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
                      <span
                        className={`absolute -left-[23px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full ring-4 ${st.dot}`}
                      />
                      <div>
                        <div className="text-[11px] font-extrabold text-lic-blue">{step.period}</div>
                        <div className="text-xs font-semibold text-lic-ink sm:text-sm">{step.label[lang]}</div>
                      </div>
                      {step.amount && (
                        <span className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${st.badge}`}>
                          {step.amount}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {plan.tables &&
            plan.tables.map((tbl, tIdx) => (
              <div key={tIdx}>
                <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-lic-navy">
                  <Table2 className="h-4 w-4 text-lic-blue" />
                  <span>{tbl.title[lang]}</span>
                </h3>
                <div className="mt-2.5 overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full min-w-[420px] text-left text-xs sm:text-sm">
                    <thead className="bg-lic-navy text-white">
                      <tr>
                        {tbl.columns.map((c, cIdx) => (
                          <th key={cIdx} className="px-3.5 py-2.5 font-bold whitespace-nowrap">
                            {c[lang]}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-lic-sky/50">
                          {row.map((cell, cellIdx) => (
                            <td
                              key={cellIdx}
                              className={`px-3.5 py-2.5 whitespace-nowrap ${
                                cellIdx === 0 || cellIdx === row.length - 1
                                  ? 'font-bold text-lic-navy'
                                  : 'text-lic-slate'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {tbl.footnote && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">{tbl.footnote[lang]}</p>
                )}
              </div>
            ))}

          {plan.officialDetails && (
            <div className="rounded-2xl border border-lic-blue/25 bg-lic-sky/55 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-lic-blue" />
                  <div>
                    <h3 className="text-sm font-extrabold text-lic-navy">
                      {lang === 'en' ? 'Official LIC India Reference' : 'आधिकारिक LIC India जानकारी'}
                    </h3>
                    <div className="text-[11px] font-semibold text-lic-blue">
                      {plan.officialDetails.officialName} • Plan {plan.officialDetails.planNumber}
                      {plan.officialDetails.uin ? ` • UIN: ${plan.officialDetails.uin}` : ''}
                    </div>
                  </div>
                </div>
                <a
                  href={plan.officialDetails.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-bold text-lic-blue shadow-sm ring-1 ring-lic-blue/20 hover:bg-lic-blue hover:text-white"
                >
                  <span>licindia.in</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <dl className="mt-4 grid gap-3 text-xs sm:grid-cols-2 sm:text-[13px]">
                <div className="rounded-xl bg-white p-3">
                  <dt className="font-bold text-lic-slate">{lang === 'en' ? 'Plan Type' : 'प्लान का प्रकार'}</dt>
                  <dd className="mt-0.5 font-semibold text-lic-ink">{plan.officialDetails.planType[lang]}</dd>
                </div>
                <div className="rounded-xl bg-white p-3">
                  <dt className="font-bold text-lic-slate">{lang === 'en' ? 'Entry Age' : 'प्रवेश आयु'}</dt>
                  <dd className="mt-0.5 font-semibold text-lic-ink">{plan.officialDetails.entryAge[lang]}</dd>
                </div>
                <div className="rounded-xl bg-white p-3">
                  <dt className="font-bold text-lic-slate">{lang === 'en' ? 'Policy Term' : 'पॉलिसी अवधि'}</dt>
                  <dd className="mt-0.5 font-semibold text-lic-ink">{plan.officialDetails.policyTerm[lang]}</dd>
                </div>
                <div className="rounded-xl bg-white p-3">
                  <dt className="font-bold text-lic-slate">{lang === 'en' ? 'Premium Paying Term' : 'प्रीमियम भुगतान अवधि'}</dt>
                  <dd className="mt-0.5 font-semibold text-lic-ink">{plan.officialDetails.ppt[lang]}</dd>
                </div>
                <div className="rounded-xl bg-white p-3 sm:col-span-2">
                  <dt className="font-bold text-lic-slate">{lang === 'en' ? 'Min. Sum Assured' : 'न्यूनतम बीमा राशि'}</dt>
                  <dd className="mt-0.5 font-semibold text-lic-ink">{plan.officialDetails.minSumAssured}</dd>
                </div>
                <div className="rounded-xl bg-white p-3 sm:col-span-2">
                  <dt className="font-bold text-lic-slate">{lang === 'en' ? 'Death Benefit' : 'मृत्यु लाभ (Death Benefit)'}</dt>
                  <dd className="mt-0.5 text-lic-ink">{plan.officialDetails.deathBenefit[lang]}</dd>
                </div>
                <div className="rounded-xl bg-white p-3 sm:col-span-2">
                  <dt className="font-bold text-lic-slate">{lang === 'en' ? 'Maturity / Survival Benefit' : 'मैच्योरिटी / सर्वाइवल लाभ'}</dt>
                  <dd className="mt-0.5 text-lic-ink">{plan.officialDetails.maturityBenefit[lang]}</dd>
                </div>
                {plan.officialDetails.riders && (
                  <div className="rounded-xl bg-white p-3 sm:col-span-2">
                    <dt className="font-bold text-lic-slate">{lang === 'en' ? 'Available Riders' : 'उपलब्ध राइडर'}</dt>
                    <dd className="mt-0.5 text-lic-ink">{plan.officialDetails.riders[lang]}</dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <div className="text-xs leading-relaxed text-amber-950 sm:text-[13px]">
              <div className="font-extrabold">
                {lang === 'en' ? 'Important Clarification & Accuracy Note' : 'महत्वपूर्ण स्पष्टीकरण व सलाह'}
              </div>
              <p className="mt-1">{plan.advisorNote[lang]}</p>
            </div>
          </div>
        </div>

        <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-3 sm:px-7 sm:py-4">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={ADVISOR.telHref}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-lic-navy px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-lic-blue sm:text-sm"
            >
              <Phone className="h-4 w-4 text-lic-gold" />
              <span>{lang === 'en' ? `Call ${ADVISOR.phoneDisplay}` : `कॉल ${ADVISOR.phoneDisplay}`}</span>
            </a>

            <a
              href={waMessage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-emerald-700 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{lang === 'en' ? 'WhatsApp' : 'व्हाट्सऐप'}</span>
            </a>

            <a
              href={mailHref}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-lic-navy transition hover:bg-lic-sky"
              title={ADVISOR.email}
              aria-label="Send email inquiry"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-lic-navy transition hover:bg-lic-sky"
              title={lang === 'en' ? 'Copy direct link to this plan' : 'इस प्लान का सीधा लिंक कॉपी करें'}
            >
              {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
              <span className="hidden sm:inline">
                {copied ? (lang === 'en' ? 'Copied' : 'कॉपी हुआ') : lang === 'en' ? 'Share' : 'शेयर'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
