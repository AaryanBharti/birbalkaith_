import { PlanEntry } from '../types';

export const PLANS_CONCEPTS: PlanEntry[] = [
  {
    id: 'new-year-2027-saving',
    posterNumbers: [5],
    category: 'endowment',
    budgetTier: 'low',
    officialPlanBadge: '16-Yr Saving Plan',
    title: {
      en: 'New Year 2027 LIC Saving Plan',
      hi: 'हैप्पी न्यू ईयर 2027 — LIC सेविंग प्लान',
    },
    subtitle: {
      en: 'Save ₹42/day (₹1,327/mo) for 16 Yrs → Est. ₹5,41,400 Maturity + Cover',
      hi: '₹42 प्रतिदिन या ₹1,327/माह 16 वर्ष तक → 16वें वर्ष ₹5,41,400 + जीवन सुरक्षा',
    },
    summary: {
      en: 'An affordable starter endowment plan for ages 18–50. Put aside just ₹42/day (₹1,327/month) for 16 years to build an estimated ₹5,41,400 fund along with continuous life insurance cover.',
      hi: '18 से 50 वर्ष की आयु के लोगों के लिए सबसे आसान शुरुआती बचत योजना। रोज़ाना मात्र ₹42 या ₹1,327 प्रतिमाह 16 वर्षों तक बचाकर ₹5,41,400 का अनुमानित फंड और सुरक्षा प्राप्त करें।',
    },
    keyMetrics: [
      { label: { en: 'Daily Saving', hi: 'दैनिक बचत' }, value: '₹42/day', accent: 'gold' },
      { label: { en: 'Entry Age', hi: 'आयु सीमा' }, value: '18–50 Yrs', accent: 'navy' },
      { label: { en: '16th Yr Maturity', hi: '16वें वर्ष मैच्योरिटी' }, value: '₹5,41,400', accent: 'green' },
    ],
    tags: [
      { en: 'Starter Plan', hi: 'शुरुआती बचत' },
      { en: '16 Years Term', hi: '16 वर्ष अवधि' },
      { en: 'Illustrative', hi: 'उदाहरण' },
    ],
    highlights: [
      { en: 'Monthly option: ₹1,327/month (~₹42/day) for 16 years', hi: 'मासिक विकल्प: ₹1,327 प्रतिमाह (~₹42 प्रतिदिन) 16 वर्षों तक' },
      { en: 'Maturity at end of 16th year: ₹5,41,400 (estimated with bonuses)', hi: '16वें वर्ष के अंत में अनुमानित मैच्योरिटी: ₹5,41,400' },
      { en: 'Entry Age eligibility: 18 to 50 years with full risk cover throughout term', hi: 'पात्रता आयु: 18 से 50 वर्ष (पूरी अवधि के दौरान जीवन सुरक्षा)' },
    ],
    timeline: [
      { period: 'Yr 1 – 16', label: { en: 'Save ₹1,327/mo (~₹42/day)', hi: '₹1,327/माह जमा (~₹42/दिन)' }, amount: '~₹2.55 L Paid', type: 'pay' },
      { period: 'Yr 16', label: { en: 'Estimated Maturity Payout', hi: 'अनुमानित मैच्योरिटी लाभ' }, amount: '₹5,41,400', type: 'maturity' },
    ],
    advisorNote: {
      en: 'Ideal first LIC plan for young earners or homemakers (structured via LIC Endowment / Jeevan Labh 16-yr variants). Confirm exact premium & bonus projection for your age.',
      hi: 'युवाओं और गृहणियों के लिए यह पहली बचत योजना के रूप में बहुत उपयुक्त है (आधिकारिक एंडोमेंट/16-वर्षीय योजनाओं पर आधारित)।',
    },
    keywords: ['2027', 'new year', '42', '1327', '541400', '16 year', 'poster 5'],
  },
  {
    id: 'special-plan-may-offer',
    posterNumbers: [3],
    category: 'moneyback',
    budgetTier: 'low',
    isIllustrativeConcept: true,
    title: {
      en: 'LIC Special Plan — 10-Yr Pay Concept',
      hi: 'एलआईसी स्पेशल प्लान — 10 वर्ष बचत कॉन्सेप्ट',
    },
    subtitle: {
      en: 'Save ₹100/day for 10 Yrs → ₹1,50,000/yr from 16th to 20th Year',
      hi: '10 वर्ष तक मात्र ₹100/दिन जमा करें → 16वें से 20वें वर्ष हर साल ₹1,50,000',
    },
    summary: {
      en: 'A short-payment deferred payout concept: contribute ~₹100/day for 10 years, let the corpus grow for 5 years, then receive 5 consecutive annual payouts of ₹1,50,000 each (Total ₹7,50,000).',
      hi: 'कम अवधि में भुगतान का विशेष कॉन्सेप्ट: 10 वर्ष तक ₹100 प्रतिदिन बचाएं, 5 वर्ष प्रतीक्षा करें और फिर 16वें से 20वें वर्ष तक हर साल ₹1,50,000 (कुल ₹7,50,000) प्राप्त करें।',
    },
    keyMetrics: [
      { label: { en: 'Daily Saving', hi: 'दैनिक बचत' }, value: '₹100/day', accent: 'gold' },
      { label: { en: 'Pay Term', hi: 'भुगतान अवधि' }, value: '10 Yrs', accent: 'navy' },
      { label: { en: 'Total Returns', hi: 'कुल 5 भुगतान' }, value: '₹7,50,000', accent: 'green' },
    ],
    tags: [
      { en: 'Combo Concept', hi: 'कॉम्बो कॉन्सेप्ट' },
      { en: '10 Yr Limited Pay', hi: '10 वर्ष भुगतान' },
      { en: '5 Annual Payouts', hi: '5 वार्षिक लाभ' },
    ],
    highlights: [
      { en: 'Estimated 10-year deposit (~₹100/day): ~₹3,65,000 total', hi: '10 साल में कुल अनुमानित जमा (~₹100/दिन): ~₹3,65,000' },
      { en: '5 annual payouts: 16th, 17th, 18th, 19th & 20th year — ₹1,50,000 each', hi: '16वें, 17वें, 18वें, 19वें व 20वें साल हर बार ₹1,50,000' },
      { en: 'Achieved via staggered 10-PPT LIC plan combinations (like Jeevan Labh 16/10 + others)', hi: 'इसे सीमित भुगतान वाले LIC प्लान कॉम्बिनेशन (जैसे 16/10) द्वारा तैयार किया जाता है' },
    ],
    timeline: [
      { period: 'Yr 1 – 10', label: { en: 'Save ~₹100/day', hi: '~₹100 प्रतिदिन बचत' }, amount: '~₹3.65 L', type: 'pay' },
      { period: 'Yr 11 – 15', label: { en: 'Bonus accumulation period', hi: 'बोनस संचय अवधि' }, amount: 'Growing', type: 'info' },
      { period: 'Yr 16 – 20', label: { en: 'Annual payout × 5 years', hi: 'लगातार 5 साल भुगतान' }, amount: '₹1,50,000/yr', type: 'receive' },
    ],
    advisorNote: {
      en: 'This is a custom advisor combo concept — note the poster says "May Special Offer" which is promotional styling. Contact Birbal Kaith to design the exact 10-PPT LIC combination for your age.',
      hi: 'यह एक कस्टम कॉम्बो कॉन्सेप्ट है। पोस्टर में लिखा "May Special Offer" केवल प्रचार हेतु है। अपनी आयु अनुसार वास्तविक पॉलिसी कॉम्बिनेशन बीरबल जी से बनवाएं।',
    },
    keywords: ['special', 'may', '100', '10 year', '150000', '750000', 'poster 3'],
  },
  {
    id: 'labh-hi-labh-yearly-monthly',
    posterNumbers: [6, 9],
    posterBadge: 'Birbal Posters #9 & #15',
    category: 'concept',
    budgetTier: 'high',
    isIllustrativeConcept: true,
    title: {
      en: 'Labh Hi Labh Plan (Yearly ₹60K / Monthly ₹5K)',
      hi: 'लाभ ही लाभ प्लान (₹60,000 वार्षिक / ₹5,000 मासिक)',
    },
    subtitle: {
      en: 'Save ₹9,00,000 over 15 Yrs → Est. ₹20,00,000 Tax-Free Fund at 21st Year',
      hi: '15 वर्ष में कुल ₹9,00,000 जमा → 21वें वर्ष लगभग ₹20,00,000 बड़ा फंड',
    },
    summary: {
      en: 'Combines Birbal Kaith Posters #9 (Poster PDF p.6: ₹60,000/yr × 15) and #15 (PDF p.9: ₹5,000/mo × 15). Both illustrate saving ₹9 Lakh total over 15 years to target an estimated ₹20 Lakh fund in the 21st year, with income-replacement family protection.',
      hi: 'बीरबल कैथ जी के पोस्टर #9 (₹60,000 वार्षिक) और #15 (₹5,000 मासिक) का एकीकृत विवरण। दोनों में 15 वर्ष तक कुल ₹9,00,000 जमा करके 21वें वर्ष ₹20,00,000 का अनुमानित टैक्स-फ्री फंड और आय सुरक्षा दर्शाई गई है।',
    },
    keyMetrics: [
      { label: { en: 'Yearly / Monthly', hi: 'वार्षिक / मासिक' }, value: '₹60K / ₹5K', accent: 'gold' },
      { label: { en: 'Total Paid (15 Yr)', hi: 'कुल जमा (15 वर्ष)' }, value: '₹9,00,000', accent: 'navy' },
      { label: { en: '21st Yr Target', hi: '21वें वर्ष फंड' }, value: '₹20,00,000', accent: 'green' },
    ],
    tags: [
      { en: 'Posters #6 & #9', hi: 'पोस्टर #6 एवं #9' },
      { en: 'Income Replacement', hi: 'आय की सुरक्षा' },
      { en: '21/15 Term (Like 736)', hi: '21/15 अवधि (736 जैसा)' },
    ],
    highlights: [
      { en: 'Poster PDF #6 (Birbal #9): Pay ₹60,000/year × 15 times = ₹9,00,000 total', hi: 'पोस्टर #6 (बीरबल #9): ₹60,000 वार्षिक × 15 बार = कुल ₹9,00,000' },
      { en: 'Poster PDF #9 (Birbal #15): Pay ₹5,000/month × 15 years = ₹9,00,000 total', hi: 'पोस्टर #9 (बीरबल #15): ₹5,000 मासिक × 15 वर्ष = कुल ₹9,00,000' },
      { en: 'Core purpose: Replaces the breadwinner’s lost income for the family', hi: 'मुख्य उद्देश्य: परिवार के कमाने वाले सदस्य के न होने पर आय की भरपाई' },
      { en: 'Matches LIC Jeevan Labh (Plan 736) 21-yr term / 15-yr PPT structure', hi: 'यह संरचना LIC जीवन लाभ (प्लान 736 — 21/15) से सीधे मेल खाती है' },
    ],
    timeline: [
      { period: 'Yr 1 – 15', label: { en: 'Pay ₹5,000/mo or ₹60,000/yr', hi: '₹5,000/माह या ₹60,000/वर्ष जमा' }, amount: '₹9,00,000', type: 'pay' },
      { period: 'Yr 16 – 20', label: { en: 'Zero premium — risk cover & bonuses continue', hi: 'कोई किस्त नहीं — सुरक्षा व बोनस जारी' }, amount: '₹0 due', type: 'info' },
      { period: 'Yr 21', label: { en: 'Estimated Lump-Sum Fund', hi: 'अनुमानित एकमुश्त फंड' }, amount: '₹20,00,000', type: 'maturity' },
    ],
    advisorNote: {
      en: 'Tax-free maturity depends on meeting prevailing Income Tax Act Sec 10(10D) conditions (annual premium limits apply). Actual maturity includes non-guaranteed bonuses — verify with Birbal Kaith’s official LIC quote.',
      hi: 'टैक्स-फ्री रिटर्न आयकर धारा 10(10D) की शर्तों के अधीन है। अंतिम मैच्योरिटी राशि अनुमानित बोनस पर आधारित है।',
    },
    keywords: ['labh hi labh', '60000', '5000', '2000000', '15', '21', '736', 'poster 6', 'poster 9'],
  },
  {
    id: 'family-suraksha-3200',
    posterNumbers: [21],
    posterBadge: 'Birbal Kaith Poster',
    category: 'moneyback',
    budgetTier: 'mid',
    isIllustrativeConcept: true,
    title: {
      en: 'LIC Family Suraksha & Bachat (₹3,200/mo)',
      hi: 'एलआईसी परिवार सुरक्षा एवं बचत प्लान (₹3,200/माह)',
    },
    subtitle: {
      en: 'Pay ₹3,200/mo × 15 Yrs → ₹50K (Yr 5), ₹4.50L (Yr 18), ₹3L (Yr 20) + ₹5L Cover',
      hi: '₹3,200/माह 15 वर्ष → 5वें वर्ष ₹50K, 18वें वर्ष ₹4.50L, 20वें वर्ष ₹3L + ₹5L कवर',
    },
    summary: {
      en: 'A branded Birbal Kaith advisory illustration combining family protection, staggered milestone payouts across years 5, 18 & 20 (Total ₹8,00,000), Section 80C tax benefit, and special benefits for women.',
      hi: 'बीरबल कैथ जी द्वारा प्रस्तुत विशेष पारिवारिक बचत व सुरक्षा योजना। 15 वर्ष भुगतान के साथ 5वें, 18वें व 20वें वर्ष में कुल ₹8,00,000 का रिटर्न, ₹5,00,000 का जीवन कवर और 80C कर छूट।',
    },
    keyMetrics: [
      { label: { en: 'Monthly Saving', hi: 'मासिक बचत' }, value: '₹3,200/mo', accent: 'gold' },
      { label: { en: 'Risk Cover (20 Yr)', hi: 'सुरक्षा कवर (20 वर्ष)' }, value: '₹5,00,000', accent: 'navy' },
      { label: { en: 'Total Illustrated', hi: 'कुल दर्शाया रिटर्न' }, value: '₹8,00,000', accent: 'green' },
    ],
    tags: [
      { en: 'Birbal Poster #21', hi: 'बीरबल पोस्टर #21' },
      { en: 'Sec 80C Benefit', hi: 'धारा 80C छूट' },
      { en: 'Women Benefits', hi: 'महिलाओं हेतु विशेष' },
    ],
    highlights: [
      { en: 'Year 5 payout: ₹50,000 | Year 18 payout: ₹4,50,000 | Year 20 payout: ₹3,00,000', hi: '5वें वर्ष: ₹50,000 | 18वें वर्ष: ₹4,50,000 | 20वें वर्ष: ₹3,00,000' },
      { en: '₹5,00,000 life insurance cover for 20 full years', hi: 'पूरे 20 वर्षों तक ₹5,00,000 का परिवार सुरक्षा कवर' },
      { en: 'Highlights Section 80C tax deduction & special women-centric options', hi: 'धारा 80C के अंतर्गत कर छूट और महिलाओं के लिए विशेष लाभ' },
    ],
    timeline: [
      { period: 'Yr 1 – 15', label: { en: 'Monthly deposit ₹3,200', hi: 'मासिक बचत ₹3,200' }, amount: '₹5,76,000 Paid', type: 'pay' },
      { period: 'Yr 5', label: { en: 'Milestone payout 1', hi: 'प्रथम भुगतान' }, amount: '₹50,000', type: 'receive' },
      { period: 'Yr 18', label: { en: 'Milestone payout 2', hi: 'द्वितीय भुगतान' }, amount: '₹4,50,000', type: 'receive' },
      { period: 'Yr 20', label: { en: 'Final maturity payout', hi: 'अंतिम मैच्योरिटी' }, amount: '₹3,00,000', type: 'maturity' },
    ],
    advisorNote: {
      en: 'Custom multi-payout illustration. Note that actual guaranteed vs non-guaranteed payouts depend on the specific LIC policy combination selected for your age. Ask Birbal Kaith for a written plan mix.',
      hi: 'यह एक कस्टम मल्टी-पेआउट कॉम्बिनेशन है। वास्तविक लाभ और गारंटी चुनी गई आधिकारिक LIC पॉलिसियों पर निर्भर करेगी।',
    },
    keywords: ['3200', '50000', '450000', '300000', 'family', 'suraksha', '80c', 'poster 21'],
  },
  {
    id: '15-saal-bachao-30-saal-pao',
    posterNumbers: [8],
    posterBadge: 'Birbal Poster #12',
    category: 'concept',
    budgetTier: 'high',
    isIllustrativeConcept: true,
    title: {
      en: '15 Saal Bachao, 30 Saal Pao — ₹45 Lakh Concept',
      hi: '15 साल बचाओ, 30 साल पाओ — ₹45 लाख मैच्योरिटी कॉन्सेप्ट',
    },
    subtitle: {
      en: 'Long-Term Wealth & Protection Plan for Education, Marriage & Security',
      hi: 'सुरक्षा, बचत, बच्चों की शिक्षा और विवाह के लिए दीर्घकालिक बड़ा फंड',
    },
    summary: {
      en: 'A long-horizon wealth-building illustration where disciplined saving for 15 years compounds over 30 years to target a ₹45,00,000 corpus — covering life protection, education, and marriage milestones.',
      hi: 'लंबी अवधि का धन निर्माण कॉन्सेप्ट: 15 वर्ष तक नियमित बचत करें और 30वें वर्ष में ₹45 लाख की बड़ी मैच्योरिटी का लक्ष्य रखें — शिक्षा, शादी और परिवार सुरक्षा के लिए।',
    },
    keyMetrics: [
      { label: { en: 'Pay Period', hi: 'बचत अवधि' }, value: '15 Yrs', accent: 'gold' },
      { label: { en: 'Maturity Year', hi: 'मैच्योरिटी वर्ष' }, value: '30 Yrs', accent: 'navy' },
      { label: { en: 'Target Corpus', hi: 'लक्षित फंड' }, value: '₹45 Lakh', accent: 'green' },
    ],
    tags: [
      { en: 'Birbal Poster #12', hi: 'बीरबल पोस्टर #12' },
      { en: 'Education & Marriage', hi: 'शिक्षा व विवाह' },
      { en: 'Custom Quote', hi: 'कस्टम कोटेशन' },
    ],
    highlights: [
      { en: 'Pay only during the first 15 active earning years', hi: 'केवल शुरुआती 15 सक्रिय कमाई वाले वर्षों में भुगतान' },
      { en: 'Allows 15 extra years of compounding/bonus growth to reach ₹45 Lakh target', hi: 'अतिरिक्त 15 वर्षों तक फंड बढ़कर ₹45 लाख के लक्ष्य तक पहुंचने में मदद' },
      { en: 'Poster highlights 4 goals: Suraksha, Bachat, Shiksha, Vivah', hi: '4 मुख्य लाभ: सुरक्षा, बचत, शिक्षा और विवाह' },
    ],
    advisorNote: {
      en: 'The poster does not print a fixed monthly premium because the required contribution depends on your age and exact LIC plan combination. Call 9736966800 to get the exact monthly figure for a ₹45 Lakh goal.',
      hi: 'पोस्टर पर निश्चित मासिक प्रीमियम नहीं लिखा है क्योंकि यह आपकी आयु व प्लान कॉम्बिनेशन पर निर्भर करता है। ₹45 लाख लक्ष्य की सही किस्त जानने हेतु 9736966800 पर कॉल करें।',
    },
    keywords: ['15 saal', '30 saal', '45 lakh', 'poster 8', 'birbal 12'],
  },
  {
    id: 'short-term-5yr-50l',
    posterNumbers: [10],
    posterBadge: 'Birbal Poster #8',
    category: 'concept',
    budgetTier: 'high',
    isIllustrativeConcept: true,
    title: {
      en: 'Short-Term High-Corpus Concept (5-Yr Pay)',
      hi: 'शॉर्ट टर्म प्लान कॉन्सेप्ट (5 वर्ष भुगतान)',
    },
    subtitle: {
      en: 'Illustrative High-Budget Plan: 5 Yrs Save → ₹50L Target + ₹15L FD Concept',
      hi: 'उच्च-बजट उदाहरण: 5 वर्ष बचत → ₹50 लाख लक्ष्य + ₹15 लाख FD कॉन्सेप्ट',
    },
    summary: {
      en: 'A promotional inquiry poster showcasing a 5-year limited premium concept targeting ₹50 Lakh total wealth & ₹15 Lakh FD-style reserve for financial security, children’s future, and happy retirement.',
      hi: 'यह एक प्रचार पोस्टर है जो 5 वर्ष के सीमित भुगतान वाले बड़े बजट कॉन्सेप्ट को दर्शाता है। सटीक प्रीमियम, अवधि और गारंटीड लाभ व्यक्तिगत LIC इलस्ट्रेशन से तय होते हैं।',
    },
    keyMetrics: [
      { label: { en: 'Pay Term', hi: 'भुगतान अवधि' }, value: '5 Yrs', accent: 'gold' },
      { label: { en: 'Concept Headline', hi: 'पोस्टर हेडलाइन' }, value: '₹50 Lakh', accent: 'navy' },
      { label: { en: 'FD Concept', hi: 'FD रिजर्व कॉन्सेप्ट' }, value: '₹15 Lakh', accent: 'green' },
    ],
    tags: [
      { en: 'Inquiry Only', hi: 'केवल परामर्श हेतु' },
      { en: 'Custom High Budget', hi: 'बड़े बजट हेतु' },
      { en: 'Verify Illustration', hi: 'आधिकारिक गणना लें' },
    ],
    highlights: [
      { en: 'Goals highlighted: Financial security, family support, kids’ future & retirement', hi: 'उद्देश्य: आर्थिक सुरक्षा, परिवार का सहारा, बच्चों का भविष्य व सुखी रिटायरमेंट' },
      { en: 'LIC offers 5-year PPT under plans like Jeevan Utsav (771) — requires proportional Sum Assured', hi: 'LIC में जीवन उत्सव (771) जैसे प्लान में 5 वर्ष PPT विकल्प उपलब्ध है' },
    ],
    advisorNote: {
      en: 'Honest Advisory Clarification: There is NO LIC plan that turns a small 5-year saving into a guaranteed ₹50 Lakh + ₹15 Lakh FD. Achieving a ₹50 Lakh corpus requires a substantial premium and appropriate waiting term. Always insist on an official LIC Benefit Illustration PDF before investing.',
      hi: 'ईमानदार सलाह (महत्वपूर्ण): LIC का कोई भी प्लान छोटी 5-वर्षीय बचत को गारंटीड ₹50 लाख + ₹15 लाख FD में नहीं बदलता। इतना बड़ा फंड बनाने के लिए उसी अनुपात में बड़ा प्रीमियम और प्रतीक्षा अवधि जरूरी होती है। निवेश से पहले आधिकारिक LIC ब्रोशर अवश्य देखें।',
    },
    keywords: ['5 saal', '50 lakh', '15 lakh', 'fd', 'short term', 'poster 10', 'birbal 8'],
  },
  {
    id: 'pandrah-pandrah-15-15',
    posterNumbers: [11],
    posterBadge: 'Birbal Poster #14',
    category: 'concept',
    budgetTier: 'high',
    isIllustrativeConcept: true,
    title: {
      en: 'Pandrah-Pandrah (15–15) Concept',
      hi: 'पंद्रह-पंद्रह (15–15) कॉन्सेप्ट',
    },
    subtitle: {
      en: 'Give ₹50,000 × 15 Times → Receive ₹1,70,000 × 15 Times (Illustrative)',
      hi: '₹50,000 दीजिए 15 बार → ₹1,70,000 लीजिए 15 बार (उदाहरण कॉन्सेप्ट)',
    },
    summary: {
      en: 'A popular multi-policy laddering concept: invest ₹50,000/year for 15 years (Total ₹7,50,000), designed to target annual staggered payouts of ₹1,70,000 for 15 consecutive years (Total ₹25,50,000 illustrative).',
      hi: 'मल्टी-पॉलिसी लैडरिंग कॉन्सेप्ट: 15 बार ₹50,000/वर्ष (कुल ₹7,50,000) जमा करें और भविष्य में 15 बार ₹1,70,000/वर्ष (कुल ₹25,50,000 अनुमानित) प्राप्त करने का लक्ष्य रखें।',
    },
    keyMetrics: [
      { label: { en: 'Pay Yearly (×15)', hi: 'वार्षिक जमा (15 बार)' }, value: '₹50,000', accent: 'gold' },
      { label: { en: 'Total Paid', hi: 'कुल जमा' }, value: '₹7.50 L', accent: 'navy' },
      { label: { en: 'Target Return (×15)', hi: 'वार्षिक लाभ (15 बार)' }, value: '₹1.70L × 15', accent: 'green' },
    ],
    tags: [
      { en: 'Birbal Poster #14', hi: 'बीरबल पोस्टर #14' },
      { en: 'Multi-Policy Ladder', hi: 'मल्टी-पॉलिसी लैडर' },
      { en: 'Illustrative', hi: 'अनुमानित' },
    ],
    highlights: [
      { en: 'Total input illustrated: ₹50,000 × 15 = ₹7,50,000', hi: 'कुल जमा: ₹50,000 × 15 = ₹7,50,000' },
      { en: 'Total illustrated payouts: ₹1,70,000 × 15 = ₹25,50,000 (spread over 15 years)', hi: 'कुल अनुमानित भुगतान: ₹1,70,000 × 15 = ₹25,50,000 (15 वर्षों में)' },
      { en: 'Built using staggered LIC endowment / Jeevan Labh / Jeevan Utsav combinations', hi: 'यह अलग-अलग अवधि की LIC पॉलिसियों के कॉम्बिनेशन से बनता है' },
    ],
    advisorNote: {
      en: 'Wait time between the 15-year payment phase and the 15-year payout phase strongly determines whether ₹7.5L can compound to ₹25.5L. Ask Birbal Kaith for exact payout start year and official illustration.',
      hi: '₹7.5 लाख जमा से ₹25.5 लाख का कुल रिटर्न इस बात पर निर्भर करता है कि भुगतान खत्म होने और वापसी शुरू होने के बीच कितने वर्ष का प्रतीक्षा समय (deferment) है। सही वर्ष जानने हेतु कॉल करें।',
    },
    keywords: ['15-15', 'pandrah', '50000', '170000', 'poster 11', 'birbal 14'],
  },
  {
    id: 'jeevan-sathi-joint-life',
    posterNumbers: [18],
    category: 'concept',
    budgetTier: 'low',
    isIllustrativeConcept: true,
    title: {
      en: 'Jeevan Sathi — "Ek Premium Do Bima" Concept',
      hi: 'जीवन साथी — "एक प्रीमियम दो बीमा" (पति-पत्नी सुरक्षा)',
    },
    subtitle: {
      en: 'Save ₹58/day × 15 Yrs → ₹3L Husband + ₹3L Wife Cover + ₹6,97,467 Maturity',
      hi: '₹58 रोज़ × 15 वर्ष → पति ₹3L + पत्नी ₹3L = ₹6 लाख कवर + ₹6,97,467 मैच्योरिटी',
    },
    summary: {
      en: 'A joint-life couple protection concept: for ~₹58/day over 15 years, both husband and wife carry ₹3,00,000 cover each (Total ₹6,00,000). On death of either spouse, the survivor gets ₹3L immediately, future premiums stop, and maturity is payable at term end.',
      hi: 'पति-पत्नी दोनों के लिए एक साथ सुरक्षा कॉन्सेप्ट: ₹58/दिन 15 वर्ष बचाएं, दोनों पर ₹3-₹3 लाख (कुल ₹6 लाख) का बीमा। किसी भी जीवनसाथी के न रहने पर दूसरे को तुरंत ₹3 लाख, आगे की किस्तें माफ और अवधि पूरी होने पर मैच्योरिटी!',
    },
    keyMetrics: [
      { label: { en: 'Daily Saving', hi: 'दैनिक बचत' }, value: '₹58/day', accent: 'gold' },
      { label: { en: 'Couple Cover', hi: 'संयुक्त बीमा कवर' }, value: '₹3L + ₹3L', accent: 'navy' },
      { label: { en: 'Est. Maturity', hi: 'अनुमानित मैच्योरिटी' }, value: '₹6,97,467', accent: 'green' },
    ],
    tags: [
      { en: 'Couple Cover', hi: 'पति-पत्नी बीमा' },
      { en: '1+1 Concept', hi: '1 में 1 फ्री कॉन्सेप्ट' },
      { en: 'Verify Current Plan', hi: 'उपलब्धता जांचें' },
    ],
    highlights: [
      { en: 'Benefit 1: On husband’s death, wife gets ₹3,00,000 immediately', hi: 'लाभ 1: पति की मृत्यु पर पत्नी को ₹3,00,000 तुरंत' },
      { en: 'Benefit 2: On wife’s death, husband gets ₹3,00,000 immediately', hi: 'लाभ 2: पत्नी की मृत्यु पर पति को ₹3,00,000 तुरंत' },
      { en: 'Benefit 3: Remaining premiums waived under joint-life protection concept', hi: 'लाभ 3: बचे हुए सभी शेष प्रीमियम माफ (योजना शर्तों अनुसार)' },
      { en: 'Benefit 4: Full maturity benefit (₹6,97,467 illustrative) at term end', hi: 'लाभ 4: बीमा अवधि पूरी होने पर मैच्योरिटी (₹6,97,467 अनुमानित)' },
    ],
    advisorNote: {
      en: 'Clarification: Traditional LIC Jeevan Saathi (Table 89) has been withdrawn; today Birbal Kaith can replicate similar dual-spouse protection using two individual policies (e.g., Jeevan Labh/Endowment + Term Rider) or joint-life annuity plans. Verify current availability before purchasing.',
      hi: 'स्पष्टीकरण: पुराना LIC जीवन साथी (टेबल 89) बंद हो चुका है। आजकल पति-पत्नी की ऐसी संयुक्त सुरक्षा दो अलग पॉलिसियों (जैसे एंडोमेंट/जीवन लाभ + राइडर) से बनाई जाती है। सही वर्तमान विकल्प हेतु कॉल करें।',
    },
    keywords: ['jeevan sathi', 'couple', 'husband', 'wife', '58', '697467', '3 lakh', '6 lakh', 'poster 18'],
  },
  {
    id: 'jeevan-utsav-8yr-400',
    posterNumbers: [19],
    category: 'wholelife',
    budgetTier: 'high',
    officialPlanBadge: 'Jeevan Utsav 771',
    title: {
      en: 'Jeevan Utsav (8-Yr Pay) — Lifelong ₹1 Lakh/Yr',
      hi: 'जीवनभर उत्सव ही उत्सव — 8 वर्ष बचत, आजीवन ₹1 लाख/वर्ष',
    },
    subtitle: {
      en: 'Save ~₹400/day for 8 Yrs → ₹1,00,000/yr Lifelong from 11th Yr + ₹13.36L Nominee',
      hi: '8 साल रोज़ ~₹400 बचत → 11वें वर्ष से जीवनभर ₹1 लाख/वर्ष + नॉमिनी को ₹13,36,400',
    },
    summary: {
      en: "A classic, realistic illustration of LIC's Jeevan Utsav (Plan 771, ₹10,00,000 Sum Assured, 8-year PPT)! Pay ~₹400/day (~₹1.46L/yr) for 8 years, and from Year 11 onwards get ₹1,00,000 EVERY year guaranteed for life (10% of SA), plus ₹13,36,400+ to nominee!",
      hi: 'LIC जीवन उत्सव (प्लान 771 — SA ₹10 लाख, PPT 8 वर्ष) का सटीक और बेहतरीन उदाहरण! 8 वर्ष तक लगभग ₹400/दिन जमा करें और 11वें वर्ष से जीवनभर हर साल ₹1,00,000 निश्चित पाएं तथा नॉमिनी को ₹13,36,400 अलग से।',
    },
    keyMetrics: [
      { label: { en: 'Daily Saving (8 Yr)', hi: 'दैनिक बचत (8 वर्ष)' }, value: '~₹400/day', accent: 'gold' },
      { label: { en: 'Lifelong (Yr 11+)', hi: '11वें वर्ष से आजीवन' }, value: '₹1,00,000/yr', accent: 'green' },
      { label: { en: 'Nominee Benefit', hi: 'नॉमिनी को अलग से' }, value: '₹13,36,400', accent: 'navy' },
    ],
    tags: [
      { en: 'Official Plan 771', hi: 'आधिकारिक प्लान 771' },
      { en: 'UIN 512N363V02', hi: 'UIN 512N363V02' },
      { en: '8 Yr PPT / ₹10L SA', hi: '8 वर्ष PPT / ₹10L SA' },
    ],
    highlights: [
      { en: 'Sum Assured implied: ₹10,00,000 (10% guaranteed annual payout = ₹1,00,000/yr)', hi: 'अंतर्निहित बीमा राशि: ₹10,00,000 (10% गारंटीड वार्षिक आय = ₹1,00,000/वर्ष)' },
      { en: 'Guaranteed Additions: ₹40/₹1,000 SA × 8 yrs = ₹3,20,000 (close to ₹13.36L total death benefit)', hi: 'गारंटीड एडिशन: ₹40 × 1,000 × 8 वर्ष = ₹3,20,000 + SA ₹10L = ₹13,20,000+' },
      { en: 'Much more closely aligned with official LIC Plan 771 math than aggressive posters!', hi: 'यह उदाहरण आधिकारिक LIC जीवन उत्सव (771) की वास्तविक गणना से काफी मेल खाता है' },
    ],
    timeline: [
      { period: 'Yr 1 – 8', label: { en: 'Pay ~₹400/day (~₹1.46L/yr)', hi: '~₹400/दिन जमा (~₹1.46L/वर्ष)' }, amount: '~₹11.68 L Paid', type: 'pay' },
      { period: 'Yr 9 – 10', label: { en: 'Short waiting period', hi: 'छोटा प्रतीक्षा समय' }, amount: 'Deferment', type: 'info' },
      { period: 'Yr 11 – Life', label: { en: 'Guaranteed Lifelong Income', hi: 'आजीवन गारंटीड वार्षिक आय' }, amount: '₹1,00,000/yr', type: 'receive' },
      { period: 'After Life', label: { en: 'Death Benefit to Nominee', hi: 'नॉमिनी को डेथ बेनिफिट' }, amount: '₹13,36,400', type: 'cover' },
    ],
    advisorNote: {
      en: 'One of the clearest, closest-to-actual LIC illustrations in the entire poster set! Confirm exact premium for your age with Birbal Kaith under LIC Plan 771 (UIN: 512N363V02).',
      hi: 'यह पूरे कलेक्शन के सबसे सटीक LIC जीवन उत्सव (771) उदाहरणों में से एक है। अपनी आयु अनुसार वास्तविक प्रीमियम हेतु कॉल करें।',
    },
    keywords: ['jeevan utsav', '8 saal', '400', '11th', '100000', '1336400', '771', 'poster 19'],
  },
  {
    id: 'ghar-ghar-utsav-5200',
    posterNumbers: [28],
    posterBadge: 'Birbal Poster #16',
    category: 'wholelife',
    budgetTier: 'high',
    officialPlanBadge: 'Jeevan Utsav 771',
    title: {
      en: 'Ghar-Ghar Utsav — ₹1 Lakh/Yr Lifelong',
      hi: 'घर-घर उत्सव — हर घर उत्सव (₹5,200/माह)',
    },
    subtitle: {
      en: 'Save ₹5,200/mo → ₹1,00,000/yr Lifelong Tax-Free* Income Concept',
      hi: 'केवल ₹5,200/माह बचत करें और जीवनभर प्रतिवर्ष ₹1,00,000 पाएं',
    },
    summary: {
      en: 'Birbal Kaith’s branded presentation of LIC Jeevan Utsav (Plan 771) showing a ₹5,200/month savings schedule (longer PPT ~16 yrs) aimed at creating a lifelong ₹1,00,000/year tax-free* second income for every household.',
      hi: 'बीरबल कैथ जी का विशेष "घर-घर उत्सव" पोस्टर — लंबी भुगतान अवधि (जैसे 16 वर्ष) के साथ ₹5,200 प्रतिमाह बचाकर जीवनभर हर साल ₹1,00,000 की निश्चित आय बनाने का कॉन्सेप्ट।',
    },
    keyMetrics: [
      { label: { en: 'Monthly Saving', hi: 'मासिक बचत' }, value: '₹5,200/mo', accent: 'gold' },
      { label: { en: 'Annual Payout', hi: 'प्रतिवर्ष आजीवन' }, value: '₹1,00,000/yr', accent: 'green' },
      { label: { en: 'Headline Feature', hi: 'मुख्य विशेषता' }, value: '10% SA Rate', accent: 'navy' },
    ],
    tags: [
      { en: 'Birbal Poster #16', hi: 'बीरबल पोस्टर #16' },
      { en: 'Jeevan Utsav 771', hi: 'जीवन उत्सव 771' },
      { en: 'Lifelong Income', hi: 'आजीवन लाभ' },
    ],
    highlights: [
      { en: '10% figure refers to LIC Jeevan Utsav’s guaranteed annual payout of 10% of Basic Sum Assured', hi: '"10%" का अर्थ मूल बीमा राशि (Basic SA) का 10% प्रतिवर्ष निश्चित भुगतान है' },
      { en: '₹5,200/mo aligns closely with longer PPT options (e.g., 16-year PPT for ₹10L SA)', hi: '₹5,200/माह लंबी PPT (जैसे 16 वर्ष भुगतान) के लिए उपयुक्त है' },
      { en: 'Designed for smart family savings, legacy protection & guaranteed lifelong cashflow', hi: 'स्मार्ट निवेश, नियमित बचत और परिवार सुरक्षा का बेहतरीन संगम' },
    ],
    advisorNote: {
      en: 'Clarification: "10% Guaranteed Return" means 10% of Basic Sum Assured every year after the deferment period under Jeevan Utsav (771) — NOT a 10% annual bank-FD interest rate on premiums! Tax-free status is subject to Sec 10(10D).',
      hi: 'स्पष्टीकरण: "10% गारंटीड रिटर्न" का अर्थ बैंक FD जैसा 10% ब्याज नहीं, बल्कि मूल बीमा राशि (Basic Sum Assured) का 10% जीवनभर हर साल मिलना है।',
    },
    keywords: ['ghar ghar utsav', '10%', '5200', '100000', '771', 'poster 28', 'birbal 16'],
  },
  {
    id: 'e-flat-yojana-concept',
    posterNumbers: [25],
    posterBadge: 'Birbal Poster #6',
    category: 'wholelife',
    budgetTier: 'high',
    isIllustrativeConcept: true,
    title: {
      en: 'LIC E-Flat Yojana Concept ("Aajeevan Kiraya")',
      hi: 'एलआईसी ई-फ्लैट योजना कॉन्सेप्ट ("आजीवन किराया")',
    },
    subtitle: {
      en: 'Pay ₹1L × 15 Times → ₹1,00,000/yr Lifelong Income (No Tenant Hassles!)',
      hi: '₹1 लाख से बुक करें (1+14 बार) → 15वीं बार से ₹1,00,000/वर्ष आजीवन किराया',
    },
    summary: {
      en: 'A brilliant analogy comparing a whole-life LIC income plan (like Jeevan Utsav 771) to owning a rental flat! No tenants to chase, no earthquake/damage risk, guaranteed tax-free* annual cashflow, and a large legacy value for family.',
      hi: 'फ्लैट से किराया लेने के मुकाबले LIC आजीवन आय योजना का तुलनात्मक कॉन्सेप्ट! किरायेदार ढूंढने की झंझट नहीं, भूकंप या मरम्मत का डर नहीं, टैक्स-फ्री* आजीवन नकद आय और परिवार के लिए बड़ा फंड।',
    },
    keyMetrics: [
      { label: { en: 'Annual Deposit (×15)', hi: 'वार्षिक जमा (1+14)' }, value: '₹1 Lakh/yr', accent: 'gold' },
      { label: { en: 'Lifelong Income', hi: 'आजीवन "किराया"' }, value: '₹1 Lakh/yr', accent: 'green' },
      { label: { en: 'Legacy Headline', hi: 'कैश वैल्यू कॉन्सेप्ट' }, value: '₹1 Crore*', accent: 'navy' },
    ],
    tags: [
      { en: 'Analogy Concept', hi: 'तुलनात्मक कॉन्सेप्ट' },
      { en: 'Birbal Poster #6', hi: 'बीरबल पोस्टर #6' },
      { en: 'Not Real Estate', hi: 'प्रॉपर्टी स्कीम नहीं' },
    ],
    highlights: [
      { en: '1) No need to find tenants or worry about vacant months', hi: '1) किरायेदार ढूंढने की आवश्यकता नहीं' },
      { en: '2) Zero risk of earthquake, structural damage or maintenance bills', hi: '2) भूकंप या प्रॉपर्टी नुकसान का भय नहीं' },
      { en: '3) Growing cash value / death benefit legacy over the policy lifetime', hi: '3) पॉलिसी की वैल्यू में लगातार बढ़ोतरी' },
      { en: '4) Annual/monthly income credited directly to bank account (tax-free u/s 10(10D)*)', hi: '4) सीधे बैंक खाते में आजीवन आय बिना टैक्स झंझट*' },
    ],
    advisorNote: {
      en: 'Important: "E-Flat Yojana" is NOT an actual flat or real-estate scheme by LIC Housing Finance — it is a creative advisory analogy for LIC Whole Life Income Plans (such as Jeevan Utsav 771). Verify exact Sum Assured & legacy value (₹1 Cr figure is promotional headline) via official quote.',
      hi: 'महत्वपूर्ण: "ई-फ्लैट योजना" कोई वास्तविक मकान/फ्लैट बेचने की स्कीम नहीं है, बल्कि यह किराए की तरह आजीवन आय देने वाली LIC पॉलिसी (जैसे जीवन उत्सव 771) का उदाहरण है।',
    },
    keywords: ['e-flat', 'flat', 'kiraya', '1 lakh', '1 crore', 'rent', 'property', 'poster 25', 'birbal 6'],
  },
  {
    id: '2-5-guna-plan-50l',
    posterNumbers: [23],
    category: 'concept',
    budgetTier: 'high',
    isIllustrativeConcept: true,
    title: {
      en: '2.5 Guna Plan — ₹50 Lakh at Year 20',
      hi: '2.5 गुना प्लान — 20वें वर्ष पूरे ₹50 लाख',
    },
    subtitle: {
      en: 'Pay ₹1,65,000/yr × 12 Yrs → ₹50 Lakh Maturity + ₹16L Day-1 Cover',
      hi: '₹1,65,000 वार्षिक × 12 वर्ष → 20वें वर्ष ₹50 लाख + पहले दिन से ₹16 लाख कवर',
    },
    summary: {
      en: 'High-savings wealth creation concept: contribute ₹1,65,000/year for 12 years (Total ₹19,80,000). Stay covered with ₹16,00,000 life insurance from Day 1, targeting ₹50,00,000 (~2.52× of paid amount) in the 20th year.',
      hi: 'बड़ी बचत और संपत्ति निर्माण का कॉन्सेप्ट: 12 वर्षों तक ₹1,65,000 सालाना (कुल ₹19,80,000) जमा करें, पहले दिन से ₹16 लाख का जीवन बीमा पाएं और 20वें वर्ष ₹50 लाख (~2.5 गुना) का लक्ष्य रखें।',
    },
    keyMetrics: [
      { label: { en: 'Yearly Pay (12 Yr)', hi: 'वार्षिक प्रीमियम (12 वर्ष)' }, value: '₹1,65,000', accent: 'gold' },
      { label: { en: 'Day-1 Risk Cover', hi: 'पहले दिन से कवर' }, value: '₹16 Lakh', accent: 'navy' },
      { label: { en: '20th Yr Target', hi: '20वें वर्ष लक्ष्य' }, value: '₹50 Lakh', accent: 'green' },
    ],
    tags: [
      { en: '2.5× Return Concept', hi: '2.5 गुना कॉन्सेप्ट' },
      { en: '12 Yr PPT / 20 Term', hi: '12 भुगतान / 20 अवधि' },
      { en: 'Verify Guarantee', hi: 'गारंटी जांचें' },
    ],
    highlights: [
      { en: 'Total premium paid over 12 years: ₹1,65,000 × 12 = ₹19,80,000', hi: '12 वर्षों में कुल जमा: ₹1,65,000 × 12 = ₹19,80,000' },
      { en: 'Day-1 life cover highlighted: ₹16,00,000', hi: 'पहले दिन से बीमा कवर: ₹16,00,000' },
      { en: '20th-year target maturity: ₹50,00,000 (~2.52× total deposited)', hi: '20वें वर्ष लक्षित मैच्योरिटी: ₹50,00,000 (जमा का ~2.52 गुना)' },
    ],
    timeline: [
      { period: 'Yr 1 – 12', label: { en: 'Annual payment ₹1,65,000', hi: 'वार्षिक जमा ₹1,65,000' }, amount: '₹19,80,000', type: 'pay' },
      { period: 'Yr 13 – 19', label: { en: 'Growth & bonus period', hi: 'ग्रोथ व बोनस अवधि' }, amount: '₹0 due', type: 'info' },
      { period: 'Yr 20', label: { en: 'Target Maturity Corpus', hi: 'लक्षित मैच्योरिटी फंड' }, amount: '₹50,00,000', type: 'maturity' },
    ],
    advisorNote: {
      en: 'Honest Check: Even though the poster says "100% Guaranteed", a ₹19.8L → ₹50L return over 20 years corresponds to ~7.5–8%+ IRR. Traditional LIC Guaranteed Addition plans (like Nav Jeevan Shree 912 / Bima Jyoti 760) offer lower guaranteed IRRs — compare with Poster #24 (₹11.4L → ₹26.3L) and always verify official guaranteed maturity before signing.',
      hi: 'ईमानदार जांच: पोस्टर पर "100% गारंटीड" लिखा है, पर ₹19.8 लाख से ₹50 लाख (~7.5–8% रिटर्न) सामान्यतः बोनस या कॉम्बो प्लान अनुमान होते हैं। हस्ताक्षर से पहले आधिकारिक LIC गारंटीड मैच्योरिटी शीट अवश्य जांचें।',
    },
    keywords: ['2.5', 'guna', '165000', '50 lakh', '16 lakh', '12 year', 'poster 23'],
  },
  {
    id: 'khush-haal-retirement',
    posterNumbers: [12],
    posterBadge: 'Birbal Poster #3',
    category: 'wholelife',
    budgetTier: 'any',
    title: {
      en: 'Khush-haal Retirement Planning Guide',
      hi: 'खुश-हाल रिटायरमेंट प्लानिंग गाइड',
    },
    subtitle: {
      en: '5 Pillars of Worry-Free Retirement with LIC Pension & Savings Plans',
      hi: 'पर्याप्त फंड के साथ चिंता-मुक्त रिटायरमेंट के 5 मुख्य आधार',
    },
    summary: {
      en: 'Why starting retirement planning early matters: build a regular income source, safeguard health expenses, enjoy travel freedom, protect your family, and beat inflation with trusted LIC solutions (714, 715, 771, 857, 758).',
      hi: 'रिटायरमेंट की सही तैयारी से जीवनभर सम्मान और आत्मनिर्भरता मिलती है। नियमित आय, बेहतर स्वास्थ्य सुरक्षा, घूमने-फिरने की आज़ादी, परिवार की सुरक्षा और महंगाई से बचाव।',
    },
    keyMetrics: [
      { label: { en: 'Core Focus', hi: 'मुख्य उद्देश्य' }, value: 'Pension Fund', accent: 'navy' },
      { label: { en: 'Recommended', hi: 'उपयुक्त प्लान' }, value: '771 / 857 / 758', accent: 'gold' },
      { label: { en: 'Key Benefit', hi: 'प्रमुख लाभ' }, value: 'Lifelong Income', accent: 'green' },
    ],
    tags: [
      { en: 'Birbal Poster #3', hi: 'बीरबल पोस्टर #3' },
      { en: 'Retirement Guide', hi: 'रिटायरमेंट गाइड' },
      { en: 'Inflation Protection', hi: 'महंगाई से सुरक्षा' },
    ],
    highlights: [
      { en: '1. Regular Income Source (नियमित आय का स्रोत) every month/year after retiring', hi: '1. रिटायरमेंट के बाद नियमित आय का भरोसेमंद स्रोत' },
      { en: '2. Better Health Security (बेहतर स्वास्थ्य सुरक्षा) so medical costs don’t erode savings', hi: '2. बेहतर स्वास्थ्य सुरक्षा के लिए मजबूत रिजर्व' },
      { en: '3. Travel Freedom (घूमने-फिरने की आज़ादी) to enjoy golden years stress-free', hi: '3. घूमने-फिरने और शौक पूरे करने की आज़ादी' },
      { en: '4. Family Protection & Inflation Shield (परिवार सुरक्षा और महंगाई के सामने सुरक्षा)', hi: '4. परिवार के लिए आर्थिक सुरक्षा और महंगाई से बचाव' },
    ],
    advisorNote: {
      en: 'For immediate pension choose LIC Jeevan Akshay VII (857); for deferred pension choose New Jeevan Shanti (758); for guaranteed 10% lifelong income + legacy choose Jeevan Utsav (771).',
      hi: 'तत्काल पेंशन के लिए जीवन अक्षय VII (857), कुछ वर्षों बाद पेंशन के लिए न्यू जीवन शांति (758) और 10% आजीवन आय के लिए जीवन उत्सव (771) देखें।',
    },
    keywords: ['retirement', 'pension', 'khushhaal', 'poster 12', 'birbal 3'],
  },
  {
    id: 'swasthya-bima-health-2',
    posterNumbers: [7],
    posterBadge: 'Birbal Poster #2',
    category: 'health',
    budgetTier: 'any',
    title: {
      en: 'Swasthya Bima — Protect Savings from Hospital Bills',
      hi: 'स्वास्थ्य बीमा — अस्पताल के भारी बिल से अपनी बचत बचाएं',
    },
    subtitle: {
      en: 'Don’t Wipe Out Life Savings on Medical Emergencies — Cashless Cover Advice',
      hi: 'अस्पताल का भारी बिल (उदा. ₹3.68 लाख) चुकाने में अपनी जीवन भर की बचत बर्बाद न करें',
    },
    summary: {
      en: 'One sudden hospitalization can cost ₹2–₹5 Lakh+ (poster shows a hospital bill example: Room ₹45k, ICU ₹1.20L, Doctor ₹35k, Tests ₹28k, Medicines ₹22k, Other ₹18k). Health insurance keeps your LIC savings & family goals untouched.',
      hi: 'अचानक अस्पताल में भर्ती होने पर लाखों का खर्च आ सकता है (पोस्टर पर ₹3,68,000 का बिल उदाहरण दिखाया गया है)। सही स्वास्थ्य बीमा आपकी मेहनत की बचत को सुरक्षित रखता है।',
    },
    keyMetrics: [
      { label: { en: 'Sample Bill', hi: 'उदाहरण बिल (पोस्टर)' }, value: '₹3,68,000*', accent: 'gold' },
      { label: { en: 'Key Feature', hi: 'प्रमुख सुविधा' }, value: 'Cashless', accent: 'green' },
      { label: { en: 'Availability', hi: 'कवरेज' }, value: '24/7 Support', accent: 'navy' },
    ],
    tags: [
      { en: 'Birbal Poster #2', hi: 'बीरबल पोस्टर #2' },
      { en: 'Hospital Protection', hi: 'अस्पताल खर्च सुरक्षा' },
      { en: 'Advisor Guidance', hi: 'सलाहकार परामर्श' },
    ],
    highlights: [
      { en: 'Cashless hospitalization facility at network hospitals', hi: 'कैशलेस अस्पताल सुविधा' },
      { en: 'Shields life savings from large ICU, surgery & medical bills', hi: 'बड़ी मेडिकल लागत (ICU, सर्जरी आदि) से बचत की सुरक्षा' },
      { en: 'Reduces mental and financial stress on family during emergencies', hi: 'आपातकाल में परिवार की मानसिक व आर्थिक चिंता कम' },
      { en: '24/7 coverage & peace of mind', hi: 'किसी भी समय कवरेज और मानसिक शांति' },
    ],
    tables: [
      {
        title: { en: 'Sample Hospital Bill Shown on Poster #7', hi: 'पोस्टर #7 पर दर्शाया अस्पताल बिल उदाहरण' },
        columns: [
          { en: 'Expense Head', hi: 'खर्च विवरण' },
          { en: 'Amount', hi: 'राशि' },
        ],
        rows: [
          ['Room Charges', '₹45,000'],
          ['ICU Charges', '₹1,20,000'],
          ['Doctor Fees', '₹35,000'],
          ['Tests & Lab', '₹28,000'],
          ['Medicines', '₹22,000'],
          ['Other Charges', '₹18,000'],
          ['Line-Item Total (Poster printed ₹3,68,000*)', '₹2,68,000*'],
        ],
        footnote: {
          en: '*Small poster typo noted: the 6 line items add up to ₹2,68,000 while the poster printed ₹3,68,000. Either way, a single stay easily crosses ₹2.5L–₹4L.',
          hi: '*नोट: पोस्टर के 6 खर्चों का वास्तविक जोड़ ₹2,68,000 है (पोस्टर में ₹3,68,000 छपा था)। फिर भी एक बार भर्ती होने पर लाखों का खर्च सामान्य है।',
        },
      },
    ],
    advisorNote: {
      en: 'Health insurance note: LIC offers Critical Illness Riders on life plans and Arogya Rakshak (Plan 906, fixed-benefit health plan). Always check current indemnity/mediclaim availability with Birbal Kaith directly.',
      hi: 'नोट: LIC जीवन बीमा पॉलिसियों के साथ क्रिटिकल इलनेस राइडर व आरोग्य रक्षक (प्लान 906) जैसी सुविधा देता है। कैशलेस मेडिक्लेम विकल्पों की सही जानकारी हेतु बीरबल जी से बात करें।',
    },
    keywords: ['health', 'hospital', 'swasthya', 'medical', 'cashless', '368000', '906', 'arogya', 'poster 7', 'birbal 2'],
  },
  {
    id: 'medical-insurance-1',
    posterNumbers: [13],
    posterBadge: 'Birbal Poster #1',
    category: 'health',
    budgetTier: 'any',
    title: {
      en: 'Medical Insurance — Illness Doesn’t Check Age',
      hi: 'मेडिकल इंश्योरेंस — बीमारियां आपकी आयु देखकर नहीं आती',
    },
    subtitle: {
      en: 'Anyone Can Need Hospitalization Anytime — Plan Ahead for Peace of Mind',
      hi: 'किसी को भी, किसी भी समय अस्पताल में भर्ती होने की जरूरत पड़ सकती है',
    },
    summary: {
      en: 'Reminds families that medical emergencies affect young and old alike. Securing health/critical-illness coverage early ensures lower waiting periods, cashless access, and financial stability.',
      hi: 'बीमारी उम्र नहीं देखती — सही समय पर मेडिकल इंश्योरेंस या गंभीर बीमारी कवर लेने से अस्पताल की आपात स्थिति में आर्थिक सुरक्षा और मानसिक शांति मिलती है।',
    },
    keyMetrics: [
      { label: { en: 'Priority', hi: 'प्राथमिकता' }, value: 'Start Young', accent: 'gold' },
      { label: { en: 'Support', hi: 'सहायता' }, value: '24/7 Cover', accent: 'navy' },
      { label: { en: 'Benefit', hi: 'मुख्य लाभ' }, value: 'Cashless', accent: 'green' },
    ],
    tags: [
      { en: 'Birbal Poster #1', hi: 'बीरबल पोस्टर #1' },
      { en: 'Critical Illness', hi: 'गंभीर बीमारी कवर' },
      { en: 'Peace of Mind', hi: 'मानसिक शांति' },
    ],
    highlights: [
      { en: 'Cashless hospital treatment option across network hospitals', hi: 'नेटवर्क अस्पतालों में कैशलेस इलाज की सुविधा' },
      { en: 'Shields family goals (education, home, retirement) from emergency debt', hi: 'आपातकालीन कर्ज से परिवार के लक्ष्यों की रक्षा' },
      { en: 'Lower premiums & easier medical approval when purchased early', hi: 'कम उम्र में लेने पर कम प्रीमियम और आसान मंजूरी' },
    ],
    advisorNote: {
      en: 'Pair your core LIC life insurance policy with appropriate health/critical illness cover for complete 360° family protection. Call 9736966800 to discuss LIC riders & health options.',
      hi: 'पूरी सुरक्षा के लिए LIC जीवन बीमा के साथ सही स्वास्थ्य/क्रिटिकल इलनेस कवर जरूर जोड़ें। सलाह के लिए 9736966800 पर कॉल करें।',
    },
    keywords: ['medical', 'bimariyan', 'aayu', 'health', 'insurance', 'poster 13', 'birbal 1'],
  },
  {
    id: 'awareness-agle-mahine',
    posterNumbers: [4],
    category: 'awareness',
    budgetTier: 'any',
    title: {
      en: 'Why Start Today? — LIC Portfolio Overview',
      hi: 'अगले महीने कराऊंगा... कल की चिंता से आज ही आज़ादी पाएं!',
    },
    subtitle: {
      en: 'Overview of Key LIC Plan Categories & 5 Life Insurance Benefits',
      hi: 'LIC की प्रमुख योजनाओं और जीवन बीमा के 5 मुख्य फायदों का परिचय',
    },
    summary: {
      en: 'Many families delay insurance saying "I’ll start next month" — risking higher age premiums or health rejections. Highlights LIC’s major offerings: Jeevan Anand, Jeevan Labh, Jeevan Lakshya, ULIP, Pension & Joint-Life needs.',
      hi: '"अगले महीने कराऊंगा" सोचते-सोचते सही समय निकल जाता है। आज ही शुरुआत करने से कम प्रीमियम, जीवनभर सुरक्षा, बच्चों की शिक्षा/शादी, टैक्स बचत और रिटायरमेंट आय सुनिश्चित होती है।',
    },
    keyMetrics: [
      { label: { en: 'Core Categories', hi: 'प्रमुख योजनाएं' }, value: '9 Highlighted', accent: 'navy' },
      { label: { en: 'Key Benefits', hi: 'मुख्य फायदे' }, value: '5 Pillars', accent: 'green' },
      { label: { en: 'Action', hi: 'सही कदम' }, value: 'Start Early', accent: 'gold' },
    ],
    tags: [
      { en: 'Portfolio Overview', hi: 'योजना सूची' },
      { en: 'Tax Savings', hi: 'टैक्स बचत' },
      { en: 'Awareness', hi: 'जागरूकता' },
    ],
    highlights: [
      { en: 'Plans listed on poster: Jeevan Anand, Jeevan Labh, Jeevan Lakshya, ULIP plans, Jeevan Aadhar, Jeevan Saathi, Jeevan Shakti, Jeevan Sakshi & Anand Nivesh concepts', hi: 'पोस्टर में उल्लिखित: जीवन आनंद, जीवन लाभ, जीवन लक्ष्य, ULIP, जीवन आधार, जीवन साथी, जीवन शक्ति, जीवन साक्षी आदि' },
      { en: 'Benefits: Lifelong protection, children’s education & marriage, emergency support, death & tax benefits, post-retirement income', hi: 'लाभ: जीवनभर सुरक्षा, बच्चों की पढ़ाई व शादी, आकस्मिक मदद, कर बचत और रिटायरमेंट के बाद आय' },
    ],
    advisorNote: {
      en: 'Some older names mentioned on generic posters (like Jeevan Aadhar/Jeevan Saathi) are legacy plans — ask Birbal Kaith for their current active equivalents on licindia.in.',
      hi: 'पोस्टर पर कुछ पुराने ऐतिहासिक प्लान नाम भी हैं — वर्तमान में सक्रिय योजनाओं की सही जानकारी हेतु बीरबल जी से संपर्क करें।',
    },
    keywords: ['agle mahine', 'portfolio', 'overview', 'ulip', 'jeevan anand', 'jeevan labh', 'poster 4'],
  },
  {
    id: 'awareness-stepney',
    posterNumbers: [14],
    category: 'awareness',
    budgetTier: 'any',
    title: {
      en: 'LIC ki Stepney = Jeevan Bima (Family Safety Analogy)',
      hi: 'LIC की स्टेपनी = जीवन बीमा (परिवार का सुरक्षा कवच)',
    },
    subtitle: {
      en: 'A Car Runs on 4 Wheels, Yet You Always Carry 1 Spare Tyre for Emergencies',
      hi: 'कार 4 पहियों पर चलती है, फिर भी 1 पहिया इमरजेंसी के लिए रखते हैं!',
    },
    summary: {
      en: 'A simple, memorable way to explain life insurance to anyone: we buy a house, car, job & raise kids — but what if life gets a "flat tyre"? Life insurance is the spare wheel that keeps your family’s journey moving forward safely.',
      hi: 'घर में मकान, गाड़ी, नौकरी, बच्चे सब कुछ है — पर एक LIC की स्टेपनी होना सबसे जरूरी है। गाड़ी पंचर हो तो स्टेपनी काम आती है, जिंदगी में अचानक संकट आने पर जीवन बीमा परिवार का सहारा बनता है।',
    },
    keyMetrics: [
      { label: { en: 'Message', hi: 'संदेश' }, value: 'Emergency Backup', accent: 'gold' },
      { label: { en: 'Who Needs It', hi: 'किसके लिए जरूरी' }, value: 'Every Earner', accent: 'navy' },
      { label: { en: 'Outcome', hi: 'परिणाम' }, value: 'Safe Family', accent: 'green' },
    ],
    tags: [
      { en: 'Easy to Share', hi: 'शेयर करने लायक' },
      { en: 'Awareness', hi: 'जागरूकता' },
    ],
    highlights: [
      { en: 'Share this link with friends or family who think "everything is fine right now"', hi: 'जो लोग सोचते हैं "अभी सब ठीक है, बाद में देखेंगे", उन्हें यह सरल उदाहरण भेजें' },
      { en: 'Rule of thumb: Adequate life cover should be 10× to 15× your annual income', hi: 'सरल नियम: परिवार की पूरी सुरक्षा हेतु जीवन बीमा वार्षिक आय का 10 से 15 गुना होना चाहिए' },
    ],
    advisorNote: {
      en: 'Call Birbal Kaith for a free, zero-pressure 5-minute family protection gap check.',
      hi: 'अपने परिवार के लिए कितनी सुरक्षा राशि सही है, यह जानने हेतु बीरबल कैथ जी से 5 मिनट की निःशुल्क सलाह लें।',
    },
    keywords: ['stepney', 'car', 'tyre', 'emergency', 'awareness', 'poster 14'],
  },
  {
    id: 'awareness-paisa-vs-waqt',
    posterNumbers: [20],
    category: 'awareness',
    budgetTier: 'any',
    title: {
      en: 'Money Can Return, Time Never Does',
      hi: 'पैसा वापस आ सकता है, वक्त नहीं...',
    },
    subtitle: {
      en: 'Why Timely Insurance Protects Both Your Premium Cost & Insurability',
      hi: 'इसलिए वक्त पर बीमा कराना सबसे जरूरी है!',
    },
    summary: {
      en: 'Life insurance isn’t just bought with money — it’s bought with GOOD HEALTH and TIME. Every year you wait raises your premium permanently, and unexpected health issues can make getting a policy difficult or impossible.',
      hi: 'बीमा सिर्फ पैसे से नहीं, बल्कि सही उम्र और अच्छी सेहत से मिलता है। हर एक साल की देरी प्रीमियम को हमेशा के लिए महंगा कर देती है और बीमारी आने पर पॉलिसी मिलना कठिन हो सकता है।',
    },
    keyMetrics: [
      { label: { en: 'Golden Rule', hi: 'सुनहरा नियम' }, value: 'Act on Time', accent: 'gold' },
      { label: { en: 'Benefit of Early', hi: 'जल्दी लेने का लाभ' }, value: 'Lower Premium', accent: 'green' },
      { label: { en: 'Eligibility', hi: 'जरूरी आधार' }, value: 'Good Health', accent: 'navy' },
    ],
    tags: [
      { en: 'Awareness', hi: 'जागरूकता' },
      { en: 'Lock Low Rate', hi: 'कम प्रीमियम लॉक करें' },
    ],
    highlights: [
      { en: 'Lock in a lower annual premium rate for the entire 15–35 year policy term', hi: 'कम उम्र में जुड़कर पूरी अवधि के लिए कम प्रीमियम लॉक करें' },
      { en: 'Longer compounding time yields significantly larger maturity bonus payouts', hi: 'अधिक समय मिलने से बोनस और मैच्योरिटी राशि कहीं बड़ी बनती है' },
      { en: 'Zero regrets: your family is protected from Day 1 of policy issue', hi: 'पॉलिसी जारी होने के पहले दिन से ही परिवार को सुरक्षा कवच' },
    ],
    advisorNote: {
      en: 'Don’t wait for the "perfect time". Even a small ₹42–₹51/day starter policy locks in insurability today.',
      hi: 'परफेक्ट समय का इंतज़ार न करें — ₹42 से ₹51 प्रतिदिन की छोटी शुरुआत भी आज आपकी सुरक्षा सुनिश्चित कर सकती है।',
    },
    keywords: ['paisa', 'waqt', 'time', 'money', 'awareness', 'poster 20'],
  },
];
