export interface AdaptationSolution {
  id: string;
  name: string;
  category: string;
  description: string;
  estimatedCost: number;
  annualMaintenanceCost: number;
  expectedLossReduction: number;
  implementationDuration: string;
  effectiveness: "High" | "Medium";
  suitableFor: string[];
}

export const mockSolutions: AdaptationSolution[] = [
  {
    id: "SOL-001",
    name: "Flood Barrier System",
    category: "Physical Protection",
    description:
      "Install removable flood barriers around vulnerable entrances and facility areas.",
    estimatedCost: 500000000,
    annualMaintenanceCost: 20000000,
    expectedLossReduction: 180000000,
    implementationDuration: "2–3 months",
    effectiveness: "High",
    suitableFor: ["Food Processing", "Manufacturing"],
  },
  {
    id: "SOL-002",
    name: "Elevated Equipment Platform",
    category: "Asset Protection",
    description:
      "Raise critical machinery and electrical equipment above expected flood levels.",
    estimatedCost: 320000000,
    annualMaintenanceCost: 12000000,
    expectedLossReduction: 110000000,
    implementationDuration: "1–2 months",
    effectiveness: "High",
    suitableFor: ["Food Processing", "Manufacturing"],
  },
  {
    id: "SOL-003",
    name: "Improved Drainage System",
    category: "Water Management",
    description:
      "Upgrade drainage channels and install water pumps to reduce water accumulation.",
    estimatedCost: 220000000,
    annualMaintenanceCost: 18000000,
    expectedLossReduction: 75000000,
    implementationDuration: "1–2 months",
    effectiveness: "Medium",
    suitableFor: ["Food Processing", "Agriculture"],
  },
  {
    id: "SOL-004",
    name: "Waterproof Storage Area",
    category: "Inventory Protection",
    description:
      "Improve storage areas to protect raw materials and finished goods from floodwater.",
    estimatedCost: 150000000,
    annualMaintenanceCost: 8000000,
    expectedLossReduction: 55000000,
    implementationDuration: "1 month",
    effectiveness: "Medium",
    suitableFor: ["Food Processing", "Agriculture"],
  },
];