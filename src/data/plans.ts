import { PlanEntry, PosterIndexRow } from '../types';
import { PLANS_CORE, JEEVAN_LAKSHYA_TABLE, RECKONER_16_25 } from './plansCore';
import { PLANS_CONCEPTS } from './plansConcepts';

export { JEEVAN_LAKSHYA_TABLE, RECKONER_16_25 };

export const ALL_PLANS: PlanEntry[] = [
  ...PLANS_CORE,
  ...PLANS_CONCEPTS,
];

export const POSTER_INDEX: PosterIndexRow[] = [
  { posterNumber: 1, planId: 'new-endowment-714', posterTitle: { en: 'New Endowment Plan – 714 (₹51/day)', hi: 'न्यू एंडोमेंट प्लान – 714 (₹51/दिन)' }, mappedLicPlan: 'Plan 714 (UIN 512N277V03)', keyHighlight: '₹31,68,750 Est. Maturity' },
  { posterNumber: 2, planId: 'money-back-25-bachat-suraksha', posterTitle: { en: 'Bachat evam Suraksha (₹2,500/mo)', hi: 'बचत एवं सुरक्षा प्लान (₹2,500/माह)' }, mappedLicPlan: 'Money Back 25 Yr (Plan 721)', keyHighlight: '₹75K × 4 + ₹8.50L' },
  { posterNumber: 3, planId: 'special-plan-may-offer', posterTitle: { en: 'Special Plan — May Offer (₹100/day × 10)', hi: 'स्पेशल प्लान — मई ऑफर (₹100/दिन)' }, mappedLicPlan: '10-PPT Combo Concept', keyHighlight: '₹1.50L × 5 (Yrs 16–20)' },
  { posterNumber: 4, planId: 'awareness-agle-mahine', posterTitle: { en: '"Agle Mahine Karaunga..." Overview', hi: '"अगले महीने कराऊंगा..." ओवरव्यू' }, mappedLicPlan: 'Portfolio Overview', keyHighlight: '9 Categories & 5 Benefits' },
  { posterNumber: 5, planId: 'new-year-2027-saving', posterTitle: { en: 'New Year 2027 Saving Plan (₹42/day)', hi: 'न्यू ईयर 2027 सेविंग प्लान (₹42/दिन)' }, mappedLicPlan: '16-Yr Endowment Variant', keyHighlight: '₹5,41,400 at Yr 16' },
  { posterNumber: 6, planId: 'labh-hi-labh-yearly-monthly', posterTitle: { en: 'Labh Hi Labh — Birbal #9 (₹60K/yr)', hi: 'लाभ ही लाभ — बीरबल #9 (₹60K/वर्ष)' }, mappedLicPlan: 'Jeevan Labh Style (21/15)', keyHighlight: '₹20,00,000 at Yr 21' },
  { posterNumber: 7, planId: 'swasthya-bima-health-2', posterTitle: { en: 'Swasthya Bima — Birbal #2', hi: 'स्वास्थ्य बीमा — बीरबल #2' }, mappedLicPlan: 'Health / Rider Guidance', keyHighlight: 'Hospital Bill Protection' },
  { posterNumber: 8, planId: '15-saal-bachao-30-saal-pao', posterTitle: { en: '15 Saal Bachao, 30 Saal Pao — Birbal #12', hi: '15 साल बचाओ, 30 साल पाओ — #12' }, mappedLicPlan: 'Long-Term Savings Concept', keyHighlight: '₹45 Lakh Maturity Goal' },
  { posterNumber: 9, planId: 'labh-hi-labh-yearly-monthly', posterTitle: { en: 'Labh Hi Labh — Birbal #15 (₹5,000/mo)', hi: 'लाभ ही लाभ — बीरबल #15 (₹5,000/माह)' }, mappedLicPlan: 'Jeevan Labh Style (21/15)', keyHighlight: '₹20,00,000 at Yr 21' },
  { posterNumber: 10, planId: 'short-term-5yr-50l', posterTitle: { en: 'Short-Term Plan — Birbal #8 (5-Yr)', hi: 'शॉर्ट टर्म प्लान — बीरबल #8 (5 वर्ष)' }, mappedLicPlan: 'Custom High-Budget Inquiry', keyHighlight: '₹50L + ₹15L FD Concept' },
  { posterNumber: 11, planId: 'pandrah-pandrah-15-15', posterTitle: { en: 'Pandrah-Pandrah (15-15) — Birbal #14', hi: 'पंद्रह-पंद्रह (15-15) — बीरबल #14' }, mappedLicPlan: 'Multi-Policy Ladder Concept', keyHighlight: '₹50K×15 → ₹1.70L×15' },
  { posterNumber: 12, planId: 'khush-haal-retirement', posterTitle: { en: 'Khush-haal Retirement — Birbal #3', hi: 'खुश-हाल रिटायरमेंट — बीरबल #3' }, mappedLicPlan: 'Plans 771 / 857 / 758 Guide', keyHighlight: '5 Retirement Pillars' },
  { posterNumber: 13, planId: 'medical-insurance-1', posterTitle: { en: 'Medical Insurance — Birbal #1', hi: 'मेडिकल इंश्योरेंस — बीरबल #1' }, mappedLicPlan: 'Health / Rider Guidance', keyHighlight: '24/7 Hospitalization Cover' },
  { posterNumber: 14, planId: 'awareness-stepney', posterTitle: { en: 'LIC ki Stepney = Jeevan Bima', hi: 'LIC की स्टेपनी = जीवन बीमा' }, mappedLicPlan: 'Awareness Guide', keyHighlight: 'Spare-Tyre Analogy' },
  { posterNumber: 15, planId: 'single-premium-annuity-20l', posterTitle: { en: 'One-Time ₹20L Lifelong Pension*', hi: 'एकमुश्त ₹20 लाख आजीवन पेंशन*' }, mappedLicPlan: 'Jeevan Akshay VII (857)', keyHighlight: '₹1,24,600/yr + ₹20L ROP', note: { en: '3rd-party phone removed', hi: 'अन्य फोन नंबर हटाया गया' } },
  { posterNumber: 16, planId: 'jeevan-tarun-734', posterTitle: { en: 'Jeevan Tarun Policy (Plan 734)', hi: 'जीवन तरुण पॉलिसी (प्लान 734)' }, mappedLicPlan: 'Plan 734 (UIN 512N299V03)', keyHighlight: '₹75K×5 + ₹9.37L (Age 25)' },
  { posterNumber: 17, planId: 'jeevan-lakshya-733', posterTitle: { en: 'Jeevan Lakshya 733 Ready Reckoner', hi: 'जीवन लक्ष्य 733 रेडी रेकनर' }, mappedLicPlan: 'Plan 733 (UIN 512N297V03)', keyHighlight: '₹38.60L – ₹52.50L Table' },
  { posterNumber: 18, planId: 'jeevan-sathi-joint-life', posterTitle: { en: 'Jeevan Sathi — Ek Premium Do Bima', hi: 'जीवन साथी — एक प्रीमियम दो बीमा' }, mappedLicPlan: 'Joint-Life Concept (Dual Policy)', keyHighlight: '₹3L+₹3L Cover, ₹6.97L Mat.' },
  { posterNumber: 19, planId: 'jeevan-utsav-8yr-400', posterTitle: { en: 'Jeevan Utsav 8-Yr Pay (₹400/day)', hi: 'जीवन उत्सव 8 वर्ष भुगतान (₹400/दिन)' }, mappedLicPlan: 'Plan 771 (UIN 512N363V02)', keyHighlight: '₹1L/yr Lifelong + ₹13.36L' },
  { posterNumber: 20, planId: 'awareness-paisa-vs-waqt', posterTitle: { en: 'Paisa Wapas Aa Sakta Hai, Waqt Nahi', hi: 'पैसा वापस आ सकता है, वक्त नहीं' }, mappedLicPlan: 'Awareness Guide', keyHighlight: 'Start Early Advantage' },
  { posterNumber: 21, planId: 'family-suraksha-3200', posterTitle: { en: 'Family Suraksha & Bachat (₹3,200/mo)', hi: 'परिवार सुरक्षा व बचत (₹3,200/माह)' }, mappedLicPlan: 'Birbal Combo Illustration', keyHighlight: '₹50K + ₹4.5L + ₹3L' },
  { posterNumber: 22, planId: 'jeevan-utsav-771', posterTitle: { en: 'Jeevan Utsav Plan (₹11,000/mo × 5)', hi: 'जीवन उत्सव प्लान (₹11,000/माह × 5)' }, mappedLicPlan: 'Plan 771 (UIN 512N363V02)', keyHighlight: '₹2L/yr Lifelong + ₹34L' },
  { posterNumber: 23, planId: '2-5-guna-plan-50l', posterTitle: { en: '2.5 Guna Plan (₹1.65L/yr × 12)', hi: '2.5 गुना प्लान (₹1.65L/वर्ष × 12)' }, mappedLicPlan: 'High-Savings Concept', keyHighlight: '₹50L Target + ₹16L Cover' },
  { posterNumber: 24, planId: 'nav-jeevan-shree-912', posterTitle: { en: '9.5% Guaranteed Addition Schedule*', hi: '9.5% गारंटीड एडिशन तालिका*' }, mappedLicPlan: 'Nav Jeevan Shree (Plan 912)', keyHighlight: '₹26,30,776 at Yr 20', note: { en: 'Row 13 typo corrected & social UI stripped', hi: 'पंक्ति 13 त्रुटि सुधारी गई' } },
  { posterNumber: 25, planId: 'e-flat-yojana-concept', posterTitle: { en: 'LIC E-Flat Yojana — Birbal #6', hi: 'LIC ई-फ्लैट योजना — बीरबल #6' }, mappedLicPlan: 'Whole-Life Income Analogy', keyHighlight: '₹1L/yr "Aajeevan Kiraya"' },
  { posterNumber: 26, planId: 'jeevan-anand-715', posterTitle: { en: 'New Jeevan Anand (Plan 715)', hi: 'न्यू जीवन आनंद (प्लान 715)' }, mappedLicPlan: 'Plan 715 (UIN 512N279V03)', keyHighlight: '₹28.65L + ₹10L Lifelong' },
  { posterNumber: 27, planId: 'kanyadan-policy-733', posterTitle: { en: 'Kanyadan Policy (₹96/day)', hi: 'कन्यादान पॉलिसी (₹96/दिन)' }, mappedLicPlan: 'Based on Jeevan Lakshya 733', keyHighlight: '₹21,06,000 at Yr 25' },
  { posterNumber: 28, planId: 'ghar-ghar-utsav-5200', posterTitle: { en: 'Ghar-Ghar Utsav — Birbal #16', hi: 'घर-घर उत्सव — बीरबल #16' }, mappedLicPlan: 'Jeevan Utsav 771 (10% SA)', keyHighlight: '₹1L/yr Lifelong Income' },
  { posterNumber: 29, planId: 'children-best-plan-29', posterTitle: { en: 'Best Children Plan (0–12 Yrs)', hi: 'बच्चों के लिए बेस्ट प्लान (0–12 वर्ष)' }, mappedLicPlan: 'Similar to Jeevan Tarun 734', keyHighlight: '₹75K×5 + ₹9,12,500' },
  { posterNumber: 30, planId: 'jeevan-labh-16-25-reckoner', posterTitle: { en: '70 Years Trust — 16/25 Reckoner', hi: '70 वर्ष विश्वास — 16/25 रेडी रेकनर' }, mappedLicPlan: 'Jeevan Labh 736 (25/16)', keyHighlight: '₹800–₹7.5K → ₹5.25L–₹50L' },
  { posterNumber: 31, planId: 'bima-lakshmi-881', posterTitle: { en: 'LIC Bima Lakshmi (Plan 881)', hi: 'LIC बीमा लक्ष्मी (प्लान 881)' }, mappedLicPlan: 'Plan 881 (UIN 512N389V01)', keyHighlight: '₹10,89,216 Total Return' },
  { posterNumber: 32, planId: 'money-back-720', posterTitle: { en: 'LIC Money Back 20 Yrs (Plan 720)', hi: 'LIC मनी बैक 20 वर्ष (प्लान 720)' }, mappedLicPlan: 'Plan 720 (UIN 512N280V03)', keyHighlight: '20% Every 5 Yrs + ~₹6L' },
  { posterNumber: 33, planId: 'money-back-25-bachat-suraksha', posterTitle: { en: 'Bachat evam Suraksha (Duplicate of #2)', hi: 'बचत एवं सुरक्षा (#2 की प्रतिलिपि)' }, mappedLicPlan: 'Money Back 25 Yr (Plan 721)', keyHighlight: '₹75K × 4 + ₹8.50L', note: { en: 'Duplicate of Poster #2', hi: 'पोस्टर #2 के समान' } },
];
