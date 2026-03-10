"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import { CalculatorOutputs } from "@/lib/types";
import { formatCurrency } from "@/utils/format";

interface PaybackCurveProps {
  outputs: CalculatorOutputs;
  cac: number;
}

export default function PaybackCurve({ outputs, cac }: PaybackCurveProps) {
  const data = outputs.cumulativeRevenueByMonth.map((rev, i) => ({
    month: i + 1,
    revenue: Math.round(rev * 100) / 100,
    cac,
  }));

  return (
    <div className="bg-[var(--panel)] rounded-2xl border border-[var(--border)] p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-[var(--text-strong)] mb-4">
        CAC Payback Curve
      </h3>
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "var(--text-normal)" }}
              label={{
                value: "Month",
                position: "insideBottomRight",
                offset: -5,
                fontSize: 12,
                fill: "var(--text-normal)",
              }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "var(--text-normal)" }}
              tickFormatter={(v) => formatCurrency(Number(v))}
            />
            <Tooltip
              formatter={(value, name) => [
                formatCurrency(Number(value)),
                name === "revenue" ? "Cumulative Revenue" : "CAC",
              ]}
              labelFormatter={(label) => `Month ${label}`}
              contentStyle={{
                backgroundColor: "var(--panel)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="var(--chart-1)"
              fill="var(--chart-1)"
              fillOpacity={0.15}
              strokeWidth={2}
              name="revenue"
            />
            <ReferenceLine
              y={cac}
              stroke="var(--chart-2)"
              strokeDasharray="6 4"
              strokeWidth={2}
              label={{
                value: `CAC: ${formatCurrency(cac)}`,
                position: "right",
                fontSize: 12,
                fill: "var(--text-normal)",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
