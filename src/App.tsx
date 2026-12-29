import { useEffect, useMemo, useState } from 'react';
import { Search, X, Phone, MessageCircle, Filter } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractiveReckoner } from './components/InteractiveReckoner';
import { PolicyBudgetCalculator } from './components/PolicyBudgetCalculator';
import { PlanCard } from './components/PlanCard';
import { PlanDetailModal } from './components/PlanDetailModal';
import { PosterIndexTable } from './components/PosterIndexTable';
import { Footer } from './components/Footer';
import { ALL_PLANS } from './data/plans';
import { ADVISOR, CATEGORIES, buildWhatsAppLink } from './data/advisor';
import { Lang, PlanCategory, PlanEntry } from './types';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<PlanCategory | 'all'>('all');
  const [activeBudget, setActiveBudget] = useState<'all' | 'low' | 'mid' | 'high' | 'single'>('all');
  const [selectedPlan, setSelectedPlan] = useState<PlanEntry | null>(null);
  const [copiedSite, setCopiedSite] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const planId = params.get('plan');
    if (planId) {
      const found = ALL_PLANS.find((p) => p.id === planId);
      if (found) setSelectedPlan(found);
    }
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (selectedPlan) {
      url.searchParams.set('plan', selectedPlan.id);
    } else {
      url.searchParams.delete('plan');
    }
    window.history.replaceState({}, '', url.toString());
  }, [selectedPlan]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ALL_PLANS.length };
    for (const p of ALL_PLANS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredPlans = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_PLANS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (activeBudget !== 'all' && p.budgetTier !== activeBudget && p.budgetTier !== 'any') return false;
      if (!q) return true;
      const haystack = [
        p.title.en,
        p.title.hi,
        p.subtitle.en,
        p.subtitle.hi,
        p.summary.en,
        p.officialPlanBadge || '',
        p.posterNumbers.map((n) => `#${n} poster ${n}`).join(' '),
        p.keywords.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [search, activeCategory, activeBudget]);

  const handleOpenPlanById = (id: string) => {
    const found = ALL_PLANS.find((p) => p.id === id);
    if (found) setSelectedPlan(found);
  };

  const handleShareSite = async () => {
    const url = window.location.origin + window.location.pathname;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSite(true);
      setTimeout(() => setCopiedSite(false), 2500);
    } catch {
      window.prompt('Copy website link:', url);
    }
  };

  const clearFilters = () => {
    setSearch('');
    setActiveCategory('all');
    setActiveBudget('all');
  };

  const stickyWa = buildWhatsAppLink(
    lang === 'en'
      ? 'Namaste Birbal ji, I need help choosing the right LIC policy.'
      : 'नमस्ते बीरबल जी, मुझे सही LIC पॉलिसी चुनने में मदद चाहिए।'
  );

  return (
    <div className="min-h-screen bg-lic-mist text-lic-ink">
      <Navbar lang={lang} onToggleLang={() => setLang((l) => (l === 'en' ? 'hi' : 'en'))} />

      <Hero
        lang={lang}
        activeBudget={activeBudget}
        onSelectBudget={(b) => setActiveBudget(b)}
        onShareSite={handleShareSite}
        copiedSite={copiedSite}
      />

      <section className="people-first-section mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-14 lg:px-8 lg:py-16">
        <div className="people-photo-grid">
          <div className="people-photo people-photo-main">
            <img src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1100&q=85" alt={lang === 'en' ? 'Parents spending time with their children' : 'माता-पिता अपने बच्चों के साथ समय बिताते हुए'} loading="lazy" />
            <span>{lang === 'en' ? 'For the moments that matter' : 'उन पलों के लिए जो मायने रखते हैं'}</span>
          </div>
          <div className="people-photo people-photo-side">
            <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85" alt={lang === 'en' ? 'A family discussing their future plans' : 'परिवार अपने भविष्य की योजना पर चर्चा करते हुए'} loading="lazy" />
          </div>
          <div className="people-photo people-photo-small">
            <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=700&q=85" alt={lang === 'en' ? 'A happy family together' : 'एक खुशहाल परिवार'} loading="lazy" />
          </div>
        </div>
        <div className="people-first-copy">
          <span className="people-eyebrow">{lang === 'en' ? 'PEOPLE FIRST, ALWAYS' : 'लोग सबसे पहले'}</span>
          <h2>{lang === 'en' ? <>Every family's story is <em>different.</em></> : <>हर परिवार की कहानी <em>अलग होती है।</em></>}</h2>
          <p>{lang === 'en' ? 'A child’s education, a home, long-term savings or a comfortable retirement — the right conversation starts with what matters to you. Explore the plans, understand the terms and ask questions before making a decision.' : 'बच्चों की शिक्षा, अपना घर, लंबी अवधि की बचत या आरामदायक रिटायरमेंट — सही बातचीत आपकी जरूरतों से शुरू होती है। प्लान समझें, शर्तें पढ़ें और फैसला लेने से पहले सवाल पूछें।'}</p>
          <div className="people-steps">
            <div><span>01</span><b>{lang === 'en' ? 'Understand your goal' : 'अपना लक्ष्य समझें'}</b></div>
            <div><span>02</span><b>{lang === 'en' ? 'Compare policy details' : 'पॉलिसी की तुलना करें'}</b></div>
            <div><span>03</span><b>{lang === 'en' ? 'Decide with clarity' : 'समझदारी से निर्णय लें'}</b></div>
          </div>
          <a href={stickyWa} target="_blank" rel="noopener noreferrer" className="people-cta">{lang === 'en' ? "Talk about your family's needs" : 'अपने परिवार की जरूरतों पर बात करें'} <span>↗</span></a>
        </div>
      </section>

      <main id="plans" className="mx-auto max-w-7xl px-4 pb-6 pt-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-lic-navy sm:text-3xl">
              {lang === 'en' ? 'Explore All LIC Plans & Poster Details' : 'सभी LIC प्लान और पोस्टरों का पूरा विवरण'}
            </h2>
            <p className="mt-1 text-xs text-lic-slate sm:text-sm">
              {lang === 'en'
                ? 'Tap any card for payout timelines, premium tables, official licindia.in details & honest clarifications.'
                : 'भुगतान समय-रेखा, प्रीमियम तालिका, आधिकारिक licindia.in विवरण और स्पष्टीकरण देखने के लिए किसी भी कार्ड पर टैप करें।'}
            </p>
          </div>

          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Search plan 714, kanyadan, #15, child...'
                  : 'खोजें: 714, कन्यादान, पेंशन, #15...'
              }
              className="w-full rounded-xl border border-lic-navy/15 bg-white py-2.5 pl-10 pr-9 text-sm text-lic-ink shadow-sm outline-none transition placeholder:text-slate-400 focus:border-lic-blue focus:ring-2 focus:ring-lic-blue/15"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-lic-navy"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-lic-navy text-lic-gold shadow-sm'
                    : 'border border-slate-200 bg-white text-lic-slate hover:border-lic-blue/35 hover:text-lic-navy'
                }`}
              >
                <span>{cat.label[lang]}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                    active ? 'bg-lic-gold/20 text-lic-gold' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {categoryCounts[cat.id] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {(activeCategory !== 'all' || activeBudget !== 'all' || search) && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-lic-sky/70 px-4 py-2 text-xs font-semibold text-lic-navy">
            <div className="flex items-center gap-2">
              <Filter className="h-3.5 w-3.5 text-lic-blue" />
              <span>
                {lang === 'en'
                  ? `Showing ${filteredPlans.length} of ${ALL_PLANS.length} plan cards`
                  : `${ALL_PLANS.length} में से ${filteredPlans.length} योजना कार्ड दिखाए जा रहे हैं`}
              </span>
            </div>
            <button
              type="button"
              onClick={clearFilters}
              className="font-extrabold text-lic-blue underline underline-offset-2 hover:text-lic-navy"
            >
              {lang === 'en' ? 'Reset All Filters' : 'फ़िल्टर हटाएं'}
            </button>
          </div>
        )}

        {filteredPlans.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPlans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                lang={lang}
                onOpenDetail={(p) => setSelectedPlan(p)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-base font-bold text-lic-navy">
              {lang === 'en' ? 'No matching plans found' : 'कोई मिलती-जुलती योजना नहीं मिली'}
            </p>
            <p className="mt-1 text-xs text-lic-slate">
              {lang === 'en'
                ? 'Try clearing your search or budget filter to view all 33 poster plans.'
                : 'सभी 33 पोस्टरों के प्लान देखने के लिए खोज या फ़िल्टर हटाएं।'}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-xl bg-lic-navy px-5 py-2.5 text-xs font-bold text-white hover:bg-lic-blue"
            >
              {lang === 'en' ? 'Show All Plans' : 'सभी प्लान दिखाएं'}
            </button>
          </div>
        )}
      </main>

      <InteractiveReckoner lang={lang} onOpenPlanById={handleOpenPlanById} />

      <PolicyBudgetCalculator lang={lang} />

      <PosterIndexTable lang={lang} onOpenPlanById={handleOpenPlanById} />

      <Footer lang={lang} />

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-lic-navy/10 bg-white/95 px-3 py-2.5 shadow-[0_-4px_20px_rgba(11,37,89,0.08)] backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2 gap-2">
          <a
            href={ADVISOR.telHref}
            className="flex items-center justify-center gap-2 rounded-xl bg-lic-navy px-3 py-2.5 text-sm font-extrabold text-white"
          >
            <Phone className="h-4 w-4 text-lic-gold" />
            <span>{lang === 'en' ? 'Call Now' : 'अभी कॉल करें'}</span>
          </a>
          <a
            href={stickyWa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2.5 text-sm font-extrabold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      <PlanDetailModal plan={selectedPlan} lang={lang} onClose={() => setSelectedPlan(null)} />
    </div>
  );
}
