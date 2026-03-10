"use client";

import { useState } from "react";
import { CalculatorInputs } from "@/lib/types";
import { presets } from "@/lib/presets";
import { calculate } from "@/lib/engine";
import InputCard from "@/components/InputCard";
import MetricCards from "@/components/MetricCards";
import PaybackCurve from "@/components/PaybackCurve";
import LtvCacBars from "@/components/LtvCacBars";
import RecommendationCard from "@/components/RecommendationCard";

const defaultInputs: CalculatorInputs = {
  avgPrice: null,
  marginPercent: null,
  purchaseFrequency: null,
  cac: null,
  monthlyChurnRate: null,
};

export default function Home() {
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs);

  const outputs = calculate(inputs);

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--text-strong)]">
            CAC Payback Calculator
          </h1>
          <p className="mt-2 text-[var(--text-normal)]">
            Evaluate your customer acquisition cost payback period and unit
            economics. Select a preset or enter your own values.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input panel */}
          <div className="lg:col-span-1">
            <InputCard
              inputs={inputs}
              onChange={setInputs}
              presets={presets}
            />
          </div>

          {/* Output panel */}
          <div className="lg:col-span-2 space-y-6">
            {outputs ? (
              <>
                <MetricCards outputs={outputs} />
                <RecommendationCard recommendation={outputs.recommendation} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <PaybackCurve outputs={outputs} cac={inputs.cac!} />
                  <LtvCacBars ltv={outputs.ltv} cac={inputs.cac!} />
                </div>
              </>
            ) : (
              <div className="bg-[var(--panel)] rounded-2xl border border-[var(--border)] p-12 shadow-sm text-center">
                <p className="text-[var(--text-normal)] text-lg">
                  Enter your metrics or select a preset to see results.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-[var(--text-normal)] opacity-60">
          Brandvisor Suite — CAC Payback Calculator
        </footer>
      </div>
    </main>
  );
}
