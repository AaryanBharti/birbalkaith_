import { BilingualText, PlanCategory } from '../types';

export const ADVISOR = {
  name: 'Birbal Kaith',
  nameHi: 'बीरबल कैथ',
  role: {
    en: 'LIC Insurance Advisor',
    hi: 'एलआईसी बीमा सलाहकार',
  },
  phoneDisplay: '97369 66800',
  phoneRaw: '9736966800',
  telHref: 'tel:+919736966800',
  email: 'sbkaith005@gmail.com',
  mailtoHref: 'mailto:sbkaith005@gmail.com',
  photoUrl: '/images/birbal-kaith.jpg',
  licOfficialUrl: 'https://licindia.in/',
  whatsappBase: 'https://wa.me/919736966800',
};

export function buildWhatsAppLink(message: string): string {
  return `${ADVISOR.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES: {
  id: PlanCategory | 'all';
  label: BilingualText;
  shortLabel: BilingualText;
}[] = [
  {
    id: 'all',
    label: { en: 'All Plans & Posters', hi: 'सभी प्लान और पोस्टर' },
    shortLabel: { en: 'All', hi: 'सभी' },
  },
  {
    id: 'endowment',
    label: { en: 'Endowment & Savings', hi: 'एंडोमेंट और बचत' },
    shortLabel: { en: 'Savings', hi: 'बचत' },
  },
  {
    id: 'child',
    label: { en: 'Children & Marriage', hi: 'बच्चे और कन्यादान' },
    shortLabel: { en: 'Children', hi: 'बच्चे' },
  },
  {
    id: 'moneyback',
    label: { en: 'Money Back Plans', hi: 'मनी बैक प्लान' },
    shortLabel: { en: 'Money Back', hi: 'मनी बैक' },
  },
  {
    id: 'wholelife',
    label: { en: 'Whole Life & Pension', hi: 'आजीवन व पेंशन' },
    shortLabel: { en: 'Pension', hi: 'पेंशन' },
  },
  {
    id: 'concept',
    label: { en: 'Special Concepts & Combos', hi: 'विशेष कॉम्बो कॉन्सेप्ट' },
    shortLabel: { en: 'Combos', hi: 'कॉम्बो' },
  },
  {
    id: 'health',
    label: { en: 'Health & Medical', hi: 'स्वास्थ्य बीमा' },
    shortLabel: { en: 'Health', hi: 'स्वास्थ्य' },
  },
  {
    id: 'awareness',
    label: { en: 'Awareness & Guides', hi: 'बीमा जागरूकता' },
    shortLabel: { en: 'Guides', hi: 'गाइड' },
  },
];

export const BUDGET_FILTERS: {
  id: 'all' | 'low' | 'mid' | 'high' | 'single';
  label: BilingualText;
  desc: BilingualText;
}[] = [
  {
    id: 'all',
    label: { en: 'Any Budget', hi: 'सभी बजट' },
    desc: { en: 'Show all plans', hi: 'सभी योजनाएं देखें' },
  },
  {
    id: 'low',
    label: { en: '₹40 – ₹100 / day', hi: '₹40 – ₹100 / दिन' },
    desc: { en: 'Small daily savings', hi: 'छोटी रोज़ाना बचत' },
  },
  {
    id: 'mid',
    label: { en: '₹1,500 – ₹4,000 / mo', hi: '₹1,500 – ₹4,000 / माह' },
    desc: { en: 'Family & child plans', hi: 'परिवार और बच्चों हेतु' },
  },
  {
    id: 'high',
    label: { en: '₹5,000+ / mo', hi: '₹5,000+ / माह' },
    desc: { en: 'Big corpus & lifelong income', hi: 'बड़ा फंड व आजीवन आय' },
  },
  {
    id: 'single',
    label: { en: 'One-Time / Lump Sum', hi: 'एकमुश्त निवेश' },
    desc: { en: 'Annuity & pension', hi: 'पेंशन व एन्युटी' },
  },
];
