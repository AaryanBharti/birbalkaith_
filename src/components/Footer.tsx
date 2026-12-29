import { Phone, Mail, MessageCircle, ExternalLink, ShieldAlert } from 'lucide-react';
import { ADVISOR, buildWhatsAppLink } from '../data/advisor';
import { Lang } from '../types';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const waMsg = buildWhatsAppLink(
    lang === 'en'
      ? 'Namaste Birbal ji, please contact me to discuss the best LIC policy for my family.'
      : 'नमस्ते बीरबल जी, कृपया मेरे परिवार के लिए सही LIC पॉलिसी पर चर्चा करने हेतु संपर्क करें।'
  );

  return (
    <footer id="contact" className="bg-lic-navy pb-24 pt-14 text-white md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col items-center gap-5 sm:flex-row lg:col-span-7">
            <img
              src={ADVISOR.photoUrl}
              alt={ADVISOR.name}
              className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top ring-2 ring-lic-gold"
            />
            <div className="text-center sm:text-left">
              <div className="text-xs font-bold uppercase tracking-wider text-lic-gold">
                {lang === 'en' ? 'Need Personalized Guidance?' : 'व्यक्तिगत सलाह चाहिए?'}
              </div>
              <h2 className="mt-1 text-2xl font-extrabold">
                {lang === 'en' ? ADVISOR.name : ADVISOR.nameHi}
              </h2>
              <p className="mt-1 text-sm text-blue-100">
                {lang === 'en'
                  ? 'Free policy review, custom premium illustration for your exact age, and lifelong claim support.'
                  : 'निःशुल्क पॉलिसी समीक्षा, आपकी सही आयु अनुसार कोटेशन और क्लेम में पूर्ण सहयोग।'}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-5">
            <a
              href={ADVISOR.telHref}
              className="flex items-center justify-center gap-2 rounded-xl bg-lic-gold px-5 py-3 text-sm font-extrabold text-lic-navy shadow-gold transition hover:bg-amber-400"
            >
              <Phone className="h-4 w-4" />
              <span>+91 {ADVISOR.phoneDisplay} ({lang === 'en' ? 'Tap to Call' : 'कॉल करें'})</span>
            </a>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={waMsg}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-600"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={ADVISOR.mailtoHref}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
              >
                <Mail className="h-4 w-4 text-lic-gold" />
                <span className="truncate">{ADVISOR.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-xs leading-relaxed text-blue-100">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-lic-gold" />
          <div>
            <strong className="text-white">
              {lang === 'en' ? 'Important Disclaimer: ' : 'महत्वपूर्ण सूचना: '}
            </strong>
            {lang === 'en'
              ? 'This is an independent informational portal maintained for clients of LIC Insurance Advisor Birbal Kaith — not the official website of Life Insurance Corporation of India (LIC). All maturity, bonus, and promotional poster figures are illustrative unless explicitly labeled as guaranteed under official LIC sales brochures. Final premiums, terms, riders, tax benefits (Sec 80C / 10(10D)), and policy conditions are governed strictly by official LIC India policy documents.'
              : 'यह वेबसाइट LIC बीमा सलाहकार बीरबल कैथ जी के ग्राहकों की सुविधा हेतु एक सूचनात्मक पोर्टल है — यह भारतीय जीवन बीमा निगम (LIC) की आधिकारिक वेबसाइट नहीं है। पोस्टर में दिए गए बोनस व मैच्योरिटी आंकड़े अनुमानित हैं। वास्तविक प्रीमियम, शर्तें, राइडर व कर लाभ आधिकारिक LIC पॉलिसी दस्तावेज अनुसार लागू होते हैं।'}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-blue-200 sm:flex-row">
          <div>
            © {new Date().getFullYear()} {ADVISOR.name} • {ADVISOR.phoneDisplay} • {ADVISOR.email}
          </div>
          <a
            href={ADVISOR.licOfficialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-lic-gold hover:underline"
          >
            <span>{lang === 'en' ? 'Visit Official LIC Website (licindia.in)' : 'आधिकारिक LIC वेबसाइट (licindia.in)'}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
