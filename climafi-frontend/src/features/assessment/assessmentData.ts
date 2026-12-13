// Illustrative local data only. Replace this module with the API adapter when available.
export type RiskLevel = "Low" | "Moderate" | "High" | "Critical";
export type Assessment = {
  id: string;
  business: string;
  industry: string;
  location: string;
  asset: string;
  assetValue: number;
  hazard: string;
  exposure: number;
  vulnerability: number;
  score: number;
  level: RiskLevel;
  date: string;
};
export const initialAssessments: Assessment[] = [
  {
    id: "CF-2048",
    business: "Mekong Fresh Food Co., Ltd.",
    industry: "Food processing",
    location: "Ninh Kieu, Can Tho",
    asset: "Processing facility",
    assetValue: 1800000000,
    hazard: "Flood",
    exposure: 82,
    vulnerability: 76,
    score: 78,
    level: "High",
    date: "2026-12-10",
  },
  {
    id: "CF-2047",
    business: "Can Tho Agri Supply",
    industry: "Agriculture",
    location: "Cai Rang, Can Tho",
    asset: "Storage warehouse",
    assetValue: 1200000000,
    hazard: "Flood",
    exposure: 71,
    vulnerability: 68,
    score: 70,
    level: "High",
    date: "2026-12-08",
  },
  {
    id: "CF-2046",
    business: "Delta Packaging Solutions",
    industry: "Manufacturing",
    location: "Binh Thuy, Can Tho",
    asset: "Production facility",
    assetValue: 2400000000,
    hazard: "Heat stress",
    exposure: 42,
    vulnerability: 50,
    score: 46,
    level: "Moderate",
    date: "2026-12-06",
  },
  {
    id: "CF-2045",
    business: "Green Harvest Cooperative",
    industry: "Agriculture",
    location: "Phong Dien, Can Tho",
    asset: "Farm and irrigation",
    assetValue: 850000000,
    hazard: "Drought",
    exposure: 28,
    vulnerability: 35,
    score: 31,
    level: "Low",
    date: "2026-12-04",
  },
];
export const levelForScore = (score: number): RiskLevel =>
  score >= 75
    ? "Critical"
    : score >= 55
      ? "High"
      : score >= 30
        ? "Moderate"
        : "Low";
// Deterministic, transparent weighted index. No generative model participates in scoring.
export function calculateRisk(exposure: number, vulnerability: number) {
  const score = Math.round(exposure * 0.6 + vulnerability * 0.4);
  return { score, level: levelForScore(score) };
}
export const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
