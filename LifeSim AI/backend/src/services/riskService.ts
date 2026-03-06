import { calculateBmi } from '../utils/bmi';

export interface SimulationInput {
  personal: {
    age: number;
    gender: 'male' | 'female' | 'other';
    heightCm: number;
    weightKg: number;
  };
  lifestyle: {
    sleepHours: number;
    exerciseDays: number;
    junkFoodPerWeek: number;
    waterIntake: number;
    stressLevel: number;
    screenTimeHours: number;
  };
  family: {
    diabetes: boolean;
    hypertension: boolean;
    heartDisease: boolean;
    obesity: boolean;
    thyroid: boolean;
  };
}

export interface RiskResponse {
  currentRisk: number;
  fiveYearProjection: number[];
  improvedProjection: number[];
  riskBreakdown: {
    lifestyle: number;
    bmiImpact: number;
    familyHistory: number;
  };
  insights: string[];
}

export function calculateRisk(input: SimulationInput): RiskResponse {
  const { lifestyle, family, personal } = input;
  const bmi = calculateBmi(personal.heightCm, personal.weightKg);

  const lifestyleScore =
    (10 - Math.min(lifestyle.sleepHours, 10)) * 1.8 +
    Math.max(0, 4 - lifestyle.exerciseDays) * 3 +
    lifestyle.junkFoodPerWeek * 1.4 +
    Math.max(0, lifestyle.screenTimeHours - 4) * 0.8 +
    lifestyle.stressLevel * 2;

  const bmiMultiplier = bmi >= 30 ? 1.35 : bmi >= 27 ? 1.18 : bmi >= 24 ? 1.08 : 1;
  const familyMultiplier = 1 + [family.diabetes, family.hypertension, family.heartDisease, family.obesity, family.thyroid].filter(Boolean).length * 0.08;

  const rawRisk = Math.min(100, lifestyleScore * bmiMultiplier * familyMultiplier * 0.6);
  const currentRisk = Math.round(rawRisk);

  const slope = (rawRisk / 18) * 0.8;
  const fiveYearProjection = Array.from({ length: 5 }, (_, i) => Math.min(100, rawRisk + slope * i * 1.1));

  const improvedLifestyle = {
    ...lifestyle,
    sleepHours: Math.max(lifestyle.sleepHours, 7),
    exerciseDays: Math.max(lifestyle.exerciseDays, 4),
    junkFoodPerWeek: Math.max(0, lifestyle.junkFoodPerWeek - 2),
    waterIntake: Math.max(lifestyle.waterIntake, 8),
    stressLevel: Math.min(lifestyle.stressLevel, 4),
    screenTimeHours: Math.max(0, lifestyle.screenTimeHours - 2),
  };

  const improvedScore =
    (10 - Math.min(improvedLifestyle.sleepHours, 10)) * 1.6 +
    Math.max(0, 4 - improvedLifestyle.exerciseDays) * 2 +
    improvedLifestyle.junkFoodPerWeek * 1.1 +
    Math.max(0, improvedLifestyle.screenTimeHours - 4) * 0.6 +
    improvedLifestyle.stressLevel * 1.4;

  const improvedRaw = Math.min(100, improvedScore * bmiMultiplier * familyMultiplier * 0.55);
  const improvedProjection = Array.from({ length: 5 }, (_, i) => Math.max(5, improvedRaw - 1.5 * i));

  const riskBreakdown = {
    lifestyle: Math.round(Math.min(100, lifestyleScore)),
    bmiImpact: Math.round((bmiMultiplier - 1) * 100),
    familyHistory: Math.round((familyMultiplier - 1) * 100),
  };

  const insights: string[] = [];
  if (lifestyle.exerciseDays < 3) insights.push('Primary driver: low weekly exercise volume.');
  if (lifestyle.sleepHours < 7) insights.push('Improving sleep toward 7h could lower 5-year risk by ~8-12%.');
  if (bmi >= 27) insights.push('Elevated BMI is amplifying risk; small weight changes have outsized effect.');
  if (lifestyle.stressLevel > 7) insights.push('Stress management is a notable contributor; consider mindfulness or breaks.');
  if (insights.length === 0) insights.push('Maintain consistency—your habits are trending protective.');

  return {
    currentRisk,
    fiveYearProjection,
    improvedProjection,
    riskBreakdown,
    insights,
  };
}
