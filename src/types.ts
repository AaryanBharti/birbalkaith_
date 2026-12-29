export type Lang = 'en' | 'hi';

export type BilingualText = {
  en: string;
  hi: string;
};

export type PlanCategory =
  | 'endowment'
  | 'child'
  | 'moneyback'
  | 'wholelife'
  | 'concept'
  | 'health'
  | 'awareness';

export type BudgetTier = 'low' | 'mid' | 'high' | 'single' | 'any';

export interface MetricItem {
  label: BilingualText;
  value: string;
  accent?: 'navy' | 'gold' | 'green' | 'blue';
}

export interface TimelineEvent {
  period: string;
  label: BilingualText;
  amount?: string;
  type: 'pay' | 'receive' | 'cover' | 'maturity' | 'info';
}

export interface DetailTable {
  title: BilingualText;
  columns: BilingualText[];
  rows: string[][];
  footnote?: BilingualText;
}

export interface OfficialLicDetails {
  officialName: string;
  planNumber: string;
  uin?: string;
  planType: BilingualText;
  entryAge: BilingualText;
  policyTerm: BilingualText;
  ppt: BilingualText;
  minSumAssured: string;
  deathBenefit: BilingualText;
  maturityBenefit: BilingualText;
  riders?: BilingualText;
  loanAndSurrender?: BilingualText;
  officialUrl: string;
}

export interface PlanEntry {
  id: string;
  posterNumbers: number[];
  posterBadge?: string;
  category: PlanCategory;
  budgetTier: BudgetTier;
  featured?: boolean;
  isIllustrativeConcept?: boolean;
  officialPlanBadge?: string;
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  keyMetrics: [MetricItem, MetricItem, MetricItem];
  tags: BilingualText[];
  highlights: BilingualText[];
  timeline?: TimelineEvent[];
  tables?: DetailTable[];
  officialDetails?: OfficialLicDetails;
  advisorNote: BilingualText;
  keywords: string[];
}

export interface PosterIndexRow {
  posterNumber: number;
  planId: string;
  posterTitle: BilingualText;
  mappedLicPlan: string;
  keyHighlight: string;
  note?: BilingualText;
}
