"use client";

import { CalculatorOutputs } from "@/lib/types";
import {
  formatCurrency,
  formatCurrencyPrecise,
  formatMonths,
  formatRatio,
} from "@/utils/format";

interface MetricCardProps {
  label: string;
  value: string;
  subtext?: string;
}

function MetricCard({ label, value, subtext }: MetricCardProps) {
  return (
    <div className="bg-[var(--panel)] rounded-2xl border border-[var(--border)] p-4 shadow-sm">
      <p className="text-sm text-[var(--text-normal)] mb-1">{label}</p>
      <p className="text-2xl font-bold text-[var(--text-strong)]">{value}</p>
      {subtext && (
        <p className="text-xs text-[var(--text-normal)] mt-1">{subtext}</p>
      )}
    </div>
  );
}

interface MetricCardsProps {
  outputs: CalculatorOutputs;
}

export default function MetricCards({ outputs }: MetricCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        label="Payback Period"
        value={formatMonths(outputs.paybackPeriodMonths)}
        subtext={
          outputs.paybackPeriodMonths <= 12
            ? "Within healthy range"
            : "Consider reducing CAC"
        }
      />
      <MetricCard
        label="LTV:CAC Ratio"
        value={formatRatio(outputs.ltvCacRatio)}
        subtext={
          outputs.ltvCacRatio >= 3 ? "Healthy ratio" : "Target is 3:1+"
        }
      />
      <MetricCard
        label="Customer LTV"
        value={formatCurrency(outputs.ltv)}
        subtext={`${formatMonths(outputs.averageLifetimeMonths)} avg. lifetime`}
      />
      <MetricCard
        label="Net Customer Value"
        value={formatCurrencyPrecise(outputs.netCustomerValue)}
        subtext={`${formatCurrencyPrecise(outputs.monthlyCustomerValue)}/mo contribution`}
      />
    </div>
  );
}
