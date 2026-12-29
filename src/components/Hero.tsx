import { Phone, Mail, MessageCircle, ExternalLink, CheckCircle2, ArrowDown, Share2 } from 'lucide-react';
import { ADVISOR, BUDGET_FILTERS, buildWhatsAppLink } from '../data/advisor';
import { Lang } from '../types';

interface HeroProps {
  lang: Lang;
  activeBudget: 'all' | 'low' | 'mid' | 'high' | 'single';
  onSelectBudget: (b: 'all' | 'low' | 'mid' | 'high' | 'single') => void;
  onShareSite: () => void;
  copiedSite: boolean;
}

export function Hero({ lang, activeBudget, onSelectBudget, onShareSite, copiedSite }: HeroProps) {
  const waHello = buildWhatsAppLink(
    lang === 'en'
      ? 'Namaste Birbal ji, I saw your LIC policy plans website and would like guidance on the best plan for my family.'
      : 'नमस्ते बीरबल जी, मैंने आपकी LIC पॉलिसी वेबसाइट देखी। मुझे अपने परिवार के लिए सही प्लान की जानकारी चाहिए।'
  );

  return (
    <section id="top" className="hero-grid-pattern relative overflow-hidden text-white">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-lic-gold/15" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-lic-gold/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-lic-gold/40 bg-lic-gold/15 px-3.5 py-1 text-xs font-bold text-lic-gold">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? 'All 33 Posters + Official licindia.in Details'
                  : 'सभी 33 पोस्टर + आधिकारिक licindia.in जानकारी'}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {lang === 'en' ? (
                <>
                  Simple, Honest <span className="text-lic-gold">LIC Policy Guide</span> for Your Family
                </>
              ) : (
                <>
                  आपके परिवार के लिए सरल और भरोसेमंद <span className="text-lic-gold">LIC पॉलिसी गाइड</span>
                </>
              )}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-blue-100 sm:text-base">
              {lang === 'en'
                ? 'No login, no hassle. Understand every plan from Endowment, Jeevan Anand, Jeevan Lakshya, Kanyadan, Jeevan Tarun, Jeevan Utsav, Bima Lakshmi, Money Back, Pension & Health — complete with payout timelines, ready reckoners, and honest official clarifications.'
                : 'बिना किसी लॉगिन या झंझट के सभी योजनाएं आसानी से समझें — एंडोमेंट, जीवन आनंद, जीवन लक्ष्य, कन्यादान, जीवन तरुण, जीवन उत्सव, बीमा लक्ष्मी, मनी बैक, पेंशन और स्वास्थ्य बीमा — पूरा चार्ट और आधिकारिक स्पष्टीकरण सहित।'}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={ADVISOR.telHref}
                className="inline-flex items-center gap-2 rounded-xl bg-lic-gold px-5 py-3 text-sm font-extrabold text-lic-navy shadow-gold transition hover:-translate-y-0.5 hover:bg-amber-400"
              >
                <Phone className="h-4 w-4" />
                <span>{lang === 'en' ? `Call ${ADVISOR.phoneDisplay}` : `कॉल करें ${ADVISOR.phoneDisplay}`}</span>
              </a>

              <a
                href={waHello}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-600"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{lang === 'en' ? 'WhatsApp Advisor' : 'व्हाट्सऐप पर पूछें'}</span>
              </a>

              <a
                href={ADVISOR.mailtoHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                <Mail className="h-4 w-4 text-lic-gold" />
                <span className="truncate">{ADVISOR.email}</span>
              </a>

              <button
                type="button"
                onClick={onShareSite}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3.5 py-3 text-xs font-bold text-blue-100 transition hover:bg-white/15"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>
                  {copiedSite
                    ? lang === 'en' ? 'Link Copied!' : 'लिंक कॉपी हुआ!'
                    : lang === 'en' ? 'Copy Link' : 'लिंक कॉपी'}
                </span>
              </button>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3 max-w-lg border-t border-white/15 pt-5">
              <div>
                <div className="text-xl font-extrabold text-lic-gold sm:text-2xl">33</div>
                <div className="text-[11px] font-medium text-blue-100 sm:text-xs">
                  {lang === 'en' ? 'Posters Covered' : 'पोस्टर शामिल'}
                </div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-white sm:text-2xl">10+</div>
                <div className="text-[11px] font-medium text-blue-100 sm:text-xs">
                  {lang === 'en' ? 'Official LIC Plans' : 'आधिकारिक प्लान'}
                </div>
              </div>
              <div>
                <a
                  href={ADVISOR.licOfficialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-xl font-extrabold text-sky-200 hover:text-white sm:text-2xl"
                >
                  <span>LIC</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-75 group-hover:opacity-100" />
                </a>
                <div className="text-[11px] font-medium text-blue-100 sm:text-xs">
                  {lang === 'en' ? 'Verified Source' : 'आधिकारिक स्रोत'}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-3xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-md">
              <div className="overflow-hidden rounded-2xl bg-lic-navy ring-2 ring-lic-gold/50">
                <img
                  src={ADVISOR.photoUrl}
                  alt={ADVISOR.name}
                  className="aspect-[4/4.6] w-full object-cover object-top"
                />
              </div>
              <div className="mt-4 text-center">
                <div className="text-xl font-extrabold tracking-tight text-white">
                  {lang === 'en' ? ADVISOR.name : ADVISOR.nameHi}
                </div>
                <div className="mt-0.5 text-xs font-bold uppercase tracking-wider text-lic-gold">
                  {ADVISOR.role[lang]}
                </div>
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href={ADVISOR.telHref}
                    className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-lic-navy shadow transition hover:bg-lic-goldLight"
                  >
                    <Phone className="h-4 w-4 text-lic-blue" />
                    <span>+91 {ADVISOR.phoneDisplay}</span>
                  </a>
                  <a
                    href={ADVISOR.mailtoHref}
                    className="flex items-center justify-center gap-2 rounded-xl bg-lic-navy/70 px-4 py-2 text-xs font-semibold text-blue-100 transition hover:bg-lic-navy"
                  >
                    <Mail className="h-3.5 w-3.5 text-lic-gold" />
                    <span>{ADVISOR.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-lic-gold">
              {lang === 'en' ? 'Quick Finder — Filter Plans by Your Budget' : 'बजट के अनुसार तुरंत प्लान खोजें'}
            </span>
            <a
              href="#plans"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-100 hover:text-white"
            >
              <span>{lang === 'en' ? 'Jump to Plans' : 'प्लान देखें'}</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {BUDGET_FILTERS.map((b) => {
              const active = activeBudget === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    onSelectBudget(b.id);
                    document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`rounded-xl px-3 py-2.5 text-left transition ${
                    active
                      ? 'bg-lic-gold text-lic-navy shadow-gold'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <div className="text-xs font-extrabold sm:text-[13px]">{b.label[lang]}</div>
                  <div className={`text-[10px] sm:text-[11px] ${active ? 'text-lic-navy/80' : 'text-blue-100/80'}`}>
                    {b.desc[lang]}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
