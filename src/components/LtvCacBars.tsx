"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { formatCurrency } from "@/utils/format";

interface LtvCacBarsProps {
  ltv: number;
  cac: number;
}

export default function LtvCacBars({ ltv, cac }: LtvCacBarsProps) {
  const data = [
    { name: "LTV", value: Math.round(ltv) },
    { name: "CAC", value: Math.round(cac) },
  ];

  const colors = ["var(--chart-3)", "var(--chart-1)"];

  return (
    <div className="bg-[var(--panel)] rounded-2xl border border-[var(--border)] p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-[var(--text-strong)] mb-4">
        LTV vs CAC
      </h3>
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 14, fill: "var(--text-strong)", fontWeight: 600 }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "var(--text-normal)" }}
              tickFormatter={(v) => formatCurrency(Number(v))}
            />
            <Tooltip
              formatter={(value) => [formatCurrency(Number(value))]}
              contentStyle={{
                backgroundColor: "var(--panel)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={60}>
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
