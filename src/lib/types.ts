export interface CalculatorInputs {
  avgPrice: number | null;
  marginPercent: number | null;
  purchaseFrequency: number | null;
  cac: number | null;
  monthlyChurnRate: number | null;
}

export interface CalculatorOutputs {
  contributionMargin: number;
  monthlyCustomerValue: number;
  paybackPeriodMonths: number;
  averageLifetimeMonths: number;
  ltv: number;
  ltvCacRatio: number;
  netCustomerValue: number;
  recommendation: Recommendation;
  cumulativeRevenueByMonth: number[];
}

export type RecommendationBand = "strong" | "moderate" | "weak";

export interface Recommendation {
  band: RecommendationBand;
  title: string;
  description: string;
}

export interface Preset {
  label: string;
  values: CalculatorInputs;
}
