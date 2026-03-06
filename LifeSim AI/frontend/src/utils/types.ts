export type Gender = 'male' | 'female' | 'other';

export interface PersonalInfo {
  age: number;
  gender: Gender;
  heightCm: number;
  weightKg: number;
}

export interface LifestyleHabits {
  sleepHours: number;
  exerciseDays: number;
  junkFoodPerWeek: number;
  waterIntake: number;
  stressLevel: number;
  screenTimeHours: number;
}

export interface FamilyHistory {
  diabetes: boolean;
  hypertension: boolean;
  heartDisease: boolean;
  obesity: boolean;
  thyroid: boolean;
}

export interface SimulationInput {
  personal: PersonalInfo;
  lifestyle: LifestyleHabits;
  family: FamilyHistory;
}

export interface RiskBreakdown {
  lifestyle: number;
  bmiImpact: number;
  familyHistory: number;
}

export interface RiskResponse {
  currentRisk: number;
  fiveYearProjection: number[];
  improvedProjection: number[];
  riskBreakdown: RiskBreakdown;
  insights: string[];
}

export interface SimulationResult extends RiskResponse {
  input: SimulationInput;
  createdAt?: string;
}
