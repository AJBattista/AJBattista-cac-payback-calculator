import {
  CalculatorInputs,
  CalculatorOutputs,
  Recommendation,
  RecommendationBand,
} from "./types";

function getRecommendation(
  ltvCacRatio: number,
  paybackMonths: number
): Recommendation {
  let band: RecommendationBand;
  if (ltvCacRatio >= 3 && paybackMonths <= 12) {
    band = "strong";
  } else if (ltvCacRatio >= 1.5 && paybackMonths <= 18) {
    band = "moderate";
  } else {
    band = "weak";
  }

  const details: Record<RecommendationBand, Omit<Recommendation, "band">> = {
    strong: {
      title: "Strong Unit Economics",
      description:
        "Your LTV:CAC ratio and payback period indicate healthy unit economics. You can confidently invest in scaling customer acquisition.",
    },
    moderate: {
      title: "Moderate Unit Economics",
      description:
        "Your metrics are acceptable but leave limited room for error. Consider optimizing retention or reducing acquisition costs before scaling aggressively.",
    },
    weak: {
      title: "Weak Unit Economics",
      description:
        "Your current acquisition costs are difficult to justify. Focus on improving margins, reducing churn, or lowering CAC before investing further in growth.",
    },
  };

  return { band, ...details[band] };
}

export function calculate(inputs: CalculatorInputs): CalculatorOutputs | null {
  const { avgPrice, marginPercent, purchaseFrequency, cac, monthlyChurnRate } =
    inputs;

  if (
    avgPrice === null ||
    marginPercent === null ||
    purchaseFrequency === null ||
    cac === null ||
    monthlyChurnRate === null
  ) {
    return null;
  }

  if (
    avgPrice <= 0 ||
    marginPercent <= 0 ||
    purchaseFrequency <= 0 ||
    cac <= 0 ||
    monthlyChurnRate <= 0
  ) {
    return null;
  }

  const contributionMargin = avgPrice * (marginPercent / 100);
  const monthlyCustomerValue = contributionMargin * purchaseFrequency;
  const paybackPeriodMonths = cac / monthlyCustomerValue;
  const averageLifetimeMonths = 1 / (monthlyChurnRate / 100);
  const ltv = monthlyCustomerValue * averageLifetimeMonths;
  const ltvCacRatio = ltv / cac;
  const netCustomerValue = ltv - cac;

  const recommendation = getRecommendation(ltvCacRatio, paybackPeriodMonths);

  // Build cumulative revenue curve over 36 months
  const months = 36;
  const cumulativeRevenueByMonth: number[] = [];
  for (let m = 1; m <= months; m++) {
    // Account for churn: expected revenue in month m = monthlyCustomerValue * (1 - churnRate)^(m-1)
    const survivalRate = 1 - monthlyChurnRate / 100;
    let cumulative = 0;
    for (let k = 0; k < m; k++) {
      cumulative += monthlyCustomerValue * Math.pow(survivalRate, k);
    }
    cumulativeRevenueByMonth.push(cumulative);
  }

  return {
    contributionMargin,
    monthlyCustomerValue,
    paybackPeriodMonths,
    averageLifetimeMonths,
    ltv,
    ltvCacRatio,
    netCustomerValue,
    recommendation,
    cumulativeRevenueByMonth,
  };
}
