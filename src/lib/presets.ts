import { Preset } from "./types";

export const presets: Preset[] = [
  {
    label: "SaaS",
    values: {
      avgPrice: 99,
      marginPercent: 80,
      purchaseFrequency: 1,
      cac: 500,
      monthlyChurnRate: 3,
    },
  },
  {
    label: "E-commerce",
    values: {
      avgPrice: 65,
      marginPercent: 40,
      purchaseFrequency: 1.5,
      cac: 45,
      monthlyChurnRate: 8,
    },
  },
  {
    label: "Subscription Box",
    values: {
      avgPrice: 40,
      marginPercent: 50,
      purchaseFrequency: 1,
      cac: 80,
      monthlyChurnRate: 6,
    },
  },
  {
    label: "Agency",
    values: {
      avgPrice: 3000,
      marginPercent: 55,
      purchaseFrequency: 1,
      cac: 2000,
      monthlyChurnRate: 4,
    },
  },
  {
    label: "Marketplace",
    values: {
      avgPrice: 25,
      marginPercent: 15,
      purchaseFrequency: 4,
      cac: 30,
      monthlyChurnRate: 10,
    },
  },
];
