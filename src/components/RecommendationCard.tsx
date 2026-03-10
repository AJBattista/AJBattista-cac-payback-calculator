"use client";

import { Recommendation, RecommendationBand } from "@/lib/types";

interface RecommendationCardProps {
  recommendation: Recommendation;
}

const bandStyles: Record<
  RecommendationBand,
  { border: string; bg: string; dot: string }
> = {
  strong: {
    border: "border-green-600",
    bg: "bg-green-50",
    dot: "bg-green-600",
  },
  moderate: {
    border: "border-[var(--accent-highlight)]",
    bg: "bg-amber-50",
    dot: "bg-[var(--accent-highlight)]",
  },
  weak: {
    border: "border-[var(--accent-primary)]",
    bg: "bg-red-50",
    dot: "bg-[var(--accent-primary)]",
  },
};

export default function RecommendationCard({
  recommendation,
}: RecommendationCardProps) {
  const style = bandStyles[recommendation.band];

  return (
    <div
      className={`rounded-2xl border-2 ${style.border} ${style.bg} p-6 shadow-sm`}
    >
      <div className="flex items-center gap-3 mb-3">
        <span className={`w-3 h-3 rounded-full ${style.dot}`} />
        <h3 className="text-lg font-semibold text-[var(--text-strong)]">
          {recommendation.title}
        </h3>
      </div>
      <p className="text-sm text-[var(--text-normal)] leading-relaxed">
        {recommendation.description}
      </p>
    </div>
  );
}
