import { useMemo, useState } from 'react';
import { Calculator, Info, MessageCircle } from 'lucide-react';
import { ALL_PLANS } from '../data/plans';
import { buildWhatsAppLink } from '../data/advisor';
import { Lang } from '../types';

interface Props { lang: Lang; }
const money = (n: number) => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export function PolicyBudgetCalculator({lang}: Props) {
  const [planId,setPlanId]=useState(ALL_PLANS[0]?.id ?? '');
  const [age,setAge]=useState(30);
  const [sumAssured,setSumAssured]=useState(500000);
  const [term,setTerm]=useState(20);
  const [payTerm,setPayTerm]=useState(15);
  const [budget,setBudget]=useState(3000);
  const [frequency,setFrequency]=useState<'monthly'|'quarterly'|'half-yearly'|'yearly'>('monthly');
  const selected=ALL_PLANS.find(p=>p.id===planId) ?? ALL_PLANS[0];
  const periods={monthly:12,quarterly:4,'half-yearly':2,yearly:1};
  const yearlyBudget=budget*periods[frequency];
  const totalPaid=yearlyBudget*Math.min(payTerm,term);
  const whatsapp=buildWhatsAppLink(lang==='en'
    ? `Hello Birbal ji, please prepare an official LIC illustration. Plan: ${selected?.title.en}; age: ${age}; sum assured target: ₹${sumAssured}; policy term: ${term} years; premium paying term: ${payTerm} years; budget: ₹${budget} ${frequency}.`
    : `नमस्ते बीरबल जी, कृपया आधिकारिक LIC illustration दें। प्लान: ${selected?.title.hi}; आयु: ${age}; बीमा राशि लक्ष्य: ₹${sumAssured}; पॉलिसी अवधि: ${term} वर्ष; प्रीमियम अवधि: ${payTerm} वर्ष; बजट: ₹${budget} (${frequency})।`);
  const labels=lang==='en'
    ? {title:'Personal policy budget calculator',sub:'Choose a plan and enter your details to estimate how much you would contribute.',plan:'Select a plan',age:'Your age (years)',sa:'Desired sum assured (₹)',term:'Policy term (years)',ppt:'Premium paying term (years)',budget:'Your premium budget',freq:'Payment frequency',total:'Estimated total contribution',annual:'Annual budget',note:'This is a budget-planning estimate only. It does not calculate LIC premium, bonus, maturity value or eligibility. Actual premiums and benefits depend on the official product rules, age, underwriting, riders, taxes and LIC benefit illustration.',ask:'Request official LIC quotation',years:'years'}
    : {title:'आपका पॉलिसी बजट कैलकुलेटर',sub:'प्लान चुनें और अपनी जानकारी भरकर कुल जमा बजट का अनुमान देखें।',plan:'प्लान चुनें',age:'आपकी आयु (वर्ष)',sa:'लक्षित बीमा राशि (₹)',term:'पॉलिसी अवधि (वर्ष)',ppt:'प्रीमियम भुगतान अवधि (वर्ष)',budget:'आपका प्रीमियम बजट',freq:'भुगतान की अवधि',total:'अनुमानित कुल जमा',annual:'वार्षिक बजट',note:'यह केवल बजट योजना का अनुमान है। यह LIC प्रीमियम, बोनस, मैच्योरिटी या पात्रता की गणना नहीं करता। वास्तविक प्रीमियम और लाभ आयु, उत्पाद नियम, अंडरराइटिंग, राइडर, टैक्स और LIC की आधिकारिक illustration पर निर्भर हैं।',ask:'आधिकारिक LIC कोटेशन मांगें',years:'वर्ष'};
  return <section id="budget-calculator" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <div className="mb-5"><span className="inline-flex items-center gap-2 rounded-full bg-lic-goldLight px-3 py-1 text-xs font-extrabold text-lic-goldDark"><Calculator className="h-4 w-4"/>{lang==='en'?'PLAN YOUR BUDGET':'अपना बजट तय करें'}</span><h2 className="mt-2 text-2xl font-extrabold text-lic-navy sm:text-3xl">{labels.title}</h2><p className="mt-1 text-sm text-lic-slate">{labels.sub}</p></div>
    <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
      <div className="grid gap-4 rounded-3xl border border-lic-navy/10 bg-white p-5 shadow-card sm:grid-cols-2 sm:p-6">
        <label className="sm:col-span-2 text-xs font-bold text-lic-slate">{labels.plan}<select value={planId} onChange={e=>setPlanId(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-lic-navy">{ALL_PLANS.map(p=><option key={p.id} value={p.id}>{p.title[lang]}</option>)}</select></label>
        <label className="text-xs font-bold text-lic-slate">{labels.age}<input type="number" min="18" max="70" value={age} onChange={e=>setAge(Math.max(18,Math.min(70,Number(e.target.value)||18)))} className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm text-lic-navy"/></label>
        <label className="text-xs font-bold text-lic-slate">{labels.sa}<input type="number" min="50000" step="50000" value={sumAssured} onChange={e=>setSumAssured(Math.max(50000,Number(e.target.value)||50000))} className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm text-lic-navy"/></label>
        <label className="text-xs font-bold text-lic-slate">{labels.term}<input type="number" min="5" max="40" value={term} onChange={e=>setTerm(Math.max(5,Math.min(40,Number(e.target.value)||5)))} className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm text-lic-navy"/></label>
        <label className="text-xs font-bold text-lic-slate">{labels.ppt}<input type="number" min="1" max={term} value={payTerm} onChange={e=>setPayTerm(Math.max(1,Math.min(term,Number(e.target.value)||1)))} className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm text-lic-navy"/></label>
        <label className="text-xs font-bold text-lic-slate">{labels.budget}<input type="number" min="100" step="100" value={budget} onChange={e=>setBudget(Math.max(100,Number(e.target.value)||100))} className="mt-1.5 w-full rounded-xl border border-slate-200 p-3 text-sm text-lic-navy"/></label>
        <label className="text-xs font-bold text-lic-slate">{labels.freq}<select value={frequency} onChange={e=>setFrequency(e.target.value as typeof frequency)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-lic-navy"><option value="monthly">{lang==='en'?'Monthly':'मासिक'}</option><option value="quarterly">{lang==='en'?'Quarterly':'तिमाही'}</option><option value="half-yearly">{lang==='en'?'Half-yearly':'छमाही'}</option><option value="yearly">{lang==='en'?'Yearly':'वार्षिक'}</option></select></label>
      </div>
      <div className="rounded-3xl bg-lic-navy p-5 text-white shadow-card sm:p-6">
        <div className="text-xs font-bold uppercase tracking-wider text-blue-100">{selected?.title[lang]}</div>
        <div className="mt-5 text-xs text-blue-100">{labels.annual}</div><div className="text-2xl font-extrabold text-lic-gold">{money(yearlyBudget)}</div>
        <div className="mt-5 border-t border-white/15 pt-4"><div className="text-xs text-blue-100">{labels.total}</div><div className="mt-1 text-3xl font-extrabold">{money(totalPaid)}</div><p className="mt-1 text-xs text-blue-100">{payTerm} {labels.years} × {money(yearlyBudget)} / year</p></div>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-extrabold text-white hover:bg-emerald-700"><MessageCircle className="h-4 w-4"/>{labels.ask}</a>
      </div>
    </div>
    <div className="mt-4 flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950"><Info className="mt-0.5 h-4 w-4 shrink-0"/>{labels.note}</div>
  </section>;
}
