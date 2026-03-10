"use client";

import { CalculatorInputs, Preset } from "@/lib/types";

interface NumericFieldProps {
  label: string;
  value: number | null;
  onChange: (value: number | null) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
}

function NumericField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step = 1,
}: NumericFieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-[var(--text-normal)] mb-1">
        {label}
      </label>
      <div className="relative">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-normal)] text-sm pointer-events-none">
            {prefix}
          </span>
        )}
        <input
          type="text"
          inputMode="decimal"
          value={value === null ? "" : String(value)}
          onChange={(e) => {
            const raw = e.target.value;
            if (raw === "") {
              onChange(null);
              return;
            }
            const parsed = parseFloat(raw);
            if (!isNaN(parsed)) {
              onChange(parsed);
            }
          }}
          step={step}
          className="w-full min-h-[44px] rounded-lg border border-[var(--border)] bg-white px-3 py-2 text-sm text-[var(--text-strong)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]"
          style={{
            paddingLeft: prefix ? "1.75rem" : undefined,
            paddingRight: suffix ? "2.5rem" : undefined,
          }}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-normal)] text-sm pointer-events-none">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

interface InputCardProps {
  inputs: CalculatorInputs;
  onChange: (inputs: CalculatorInputs) => void;
  presets: Preset[];
}

export default function InputCard({ inputs, onChange, presets }: InputCardProps) {
  const applyPreset = (preset: Preset) => {
    onChange({ ...preset.values });
  };

  const update = (field: keyof CalculatorInputs, value: number | null) => {
    onChange({ ...inputs, [field]: value });
  };

  return (
    <div className="bg-[var(--panel)] rounded-2xl border border-[var(--border)] p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-[var(--text-strong)] mb-4">
        Inputs
      </h2>

      {/* Preset selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-[var(--text-normal)] mb-2">
          Business Model Preset
        </label>
        <div className="flex flex-wrap gap-2">
          {presets.map((preset) => (
            <button
              key={preset.label}
              onClick={() => applyPreset(preset)}
              className="min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium border border-[var(--border)] text-[var(--text-normal)] hover:bg-[var(--accent-primary)] hover:text-white hover:border-[var(--accent-primary)] transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Numeric fields */}
      <div className="space-y-4">
        <NumericField
          label="Average Price per Sale"
          value={inputs.avgPrice}
          onChange={(v) => update("avgPrice", v)}
          prefix="$"
        />
        <NumericField
          label="Gross Margin"
          value={inputs.marginPercent}
          onChange={(v) => update("marginPercent", v)}
          suffix="%"
        />
        <NumericField
          label="Purchase Frequency (per month)"
          value={inputs.purchaseFrequency}
          onChange={(v) => update("purchaseFrequency", v)}
          step={0.1}
        />
        <NumericField
          label="Customer Acquisition Cost (CAC)"
          value={inputs.cac}
          onChange={(v) => update("cac", v)}
          prefix="$"
        />
        <NumericField
          label="Monthly Churn Rate"
          value={inputs.monthlyChurnRate}
          onChange={(v) => update("monthlyChurnRate", v)}
          suffix="%"
          step={0.1}
        />
      </div>
    </div>
  );
}
