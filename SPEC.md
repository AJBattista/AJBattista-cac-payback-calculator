# CAC Payback Calculator — Product Specification

## Overview
A single-page calculator that helps founders and marketers evaluate whether their customer acquisition cost (CAC) is justified by the lifetime value (LTV) a customer generates. Part of the Brandvisor suite of business tools.

## Inputs
| Field | Type | Description |
|-------|------|-------------|
| Average Price per Sale | Currency | Revenue per transaction |
| Gross Margin | Percentage | Profit margin after COGS |
| Purchase Frequency | Number | Purchases per month |
| CAC | Currency | Cost to acquire one customer |
| Monthly Churn Rate | Percentage | Fraction of customers lost per month |

## Formulas
- **Contribution Margin** = Average Price × Margin%
- **Monthly Customer Value** = Contribution Margin × Purchase Frequency
- **Payback Period** = CAC ÷ Monthly Customer Value
- **Average Lifetime** = 1 ÷ Monthly Churn Rate
- **LTV** = Monthly Customer Value × Average Lifetime
- **LTV:CAC Ratio** = LTV ÷ CAC
- **Net Customer Value** = LTV − CAC

## Recommendation Bands
| Band | Criteria |
|------|----------|
| Strong | LTV:CAC ≥ 3 AND payback ≤ 12 months |
| Moderate | LTV:CAC ≥ 1.5 AND payback ≤ 18 months |
| Weak | Everything else |

## Presets
Five business model presets are provided: SaaS, E-commerce, Subscription Box, Agency, and Marketplace. Each preset populates all five input fields with representative values.

## Charts
1. **Payback Curve** — Area chart showing cumulative revenue per customer over 36 months, with a dashed reference line at the CAC value. The intersection represents the payback point.
2. **LTV vs CAC Bars** — Side-by-side bar chart comparing lifetime value against acquisition cost.

## Design System
Executive Neutral theme with warm backgrounds (#ECE8E2), white panels, and a deep-red primary accent (#9E2F2F) paired with gold highlights (#C9A96E).

## Mobile Requirements
- All inputs use `inputMode="decimal"` (no spinner arrows)
- Minimum 44px touch targets
- Fields clearable to empty without snapping to zero
- Responsive grid layout
