import { ArrowRight, Phone, MessageCircle, ShieldCheck, AlertCircle, Sparkles } from 'lucide-react';
import { ADVISOR, buildWhatsAppLink } from '../data/advisor';
import { Lang, PlanEntry } from '../types';

interface PlanCardProps {
  plan: PlanEntry;
  lang: Lang;
  onOpenDetail: (plan: PlanEntry) => void;
}

const ACCENT_MAP = {
  navy: 'bg-lic-sky text-lic-navy',
  gold: 'bg-lic-goldLight text-lic-goldDark',
  green: 'bg-emerald-50 text-emerald-700',
  blue: 'bg-sky-50 text-sky-700',
};

export function PlanCard({ plan, lang, onOpenDetail }: PlanCardProps) {
  const posterLabel =
    plan.posterNumbers.length > 1
      ? `${lang === 'en' ? 'Posters' : 'पोस्टर'} #${plan.posterNumbers.join(' & #')}`
      : `${lang === 'en' ? 'Poster' : 'पोस्टर'} #${plan.posterNumbers[0]}`;

  const waMessage = buildWhatsAppLink(
    lang === 'en'
      ? `Namaste Birbal ji, please share complete official details & illustration for: ${plan.title.en} (${posterLabel}).`
      : `नमस्ते बीरबल जी, कृपया इस योजना की पूरी आधिकारिक जानकारी और कोटेशन भेजें: ${plan.title.hi} (${posterLabel})।`
  );

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-lic-navy/10 bg-white p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-lic-blue/30 hover:shadow-cardHover">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center rounded-full bg-lic-navy px-2.5 py-0.5 text-[11px] font-bold text-lic-gold">
            {posterLabel}
          </span>
          {plan.officialPlanBadge && (
            <span className="inline-flex items-center gap-1 rounded-full bg-lic-sky px-2.5 py-0.5 text-[11px] font-bold text-lic-blue">
              <ShieldCheck className="h-3 w-3" />
              {plan.officialPlanBadge}
            </span>
          )}
        </div>
        {plan.isIllustrativeConcept ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 ring-1 ring-amber-200">
            <AlertCircle className="h-2.5 w-2.5" />
            {lang === 'en' ? 'Concept' : 'कॉन्सेप्ट'}
          </span>
        ) : plan.featured ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-200">
            <Sparkles className="h-2.5 w-2.5" />
            {lang === 'en' ? 'Popular' : 'लोकप्रिय'}
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 text-base font-extrabold leading-snug text-lic-navy transition group-hover:text-lic-blue sm:text-lg">
        <button type="button" onClick={() => onOpenDetail(plan)} className="text-left">
          {plan.title[lang]}
        </button>
      </h3>
      <p className="mt-1 text-xs font-semibold text-lic-blue/90">{plan.subtitle[lang]}</p>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {plan.keyMetrics.map((m, idx) => (
          <div
            key={idx}
            className={`rounded-xl px-2.5 py-2 ${ACCENT_MAP[m.accent || 'navy']}`}
          >
            <div className="truncate text-[10px] font-semibold opacity-85">{m.label[lang]}</div>
            <div className="mt-0.5 truncate text-xs font-extrabold sm:text-[13px]">{m.value}</div>
          </div>
        ))}
      </div>

      <p className="mt-3.5 line-clamp-3 text-xs leading-relaxed text-lic-slate sm:text-[13px]">
        {plan.summary[lang]}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {plan.tags.slice(0, 3).map((tag, idx) => (
          <span
            key={idx}
            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
          >
            {tag[lang]}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-2 pt-5">
        <button
          type="button"
          onClick={() => onOpenDetail(plan)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-lic-navy px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-lic-blue sm:text-sm"
        >
          <span>{lang === 'en' ? 'Full Details' : 'पूरी जानकारी'}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>

        <a
          href={waMessage}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 transition hover:bg-emerald-600 hover:text-white"
          title={lang === 'en' ? 'Ask on WhatsApp' : 'व्हाट्सऐप पर पूछें'}
          aria-label={lang === 'en' ? `Ask about ${plan.title.en} on WhatsApp` : 'व्हाट्सऐप पर पूछें'}
        >
          <MessageCircle className="h-4 w-4" />
        </a>

        <a
          href={ADVISOR.telHref}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lic-goldLight text-lic-goldDark ring-1 ring-amber-200 transition hover:bg-lic-gold hover:text-lic-navy"
          title={lang === 'en' ? `Call ${ADVISOR.phoneDisplay}` : `कॉल करें ${ADVISOR.phoneDisplay}`}
          aria-label={lang === 'en' ? 'Call Birbal Kaith' : 'बीरबल कैथ को कॉल करें'}
        >
          <Phone className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
