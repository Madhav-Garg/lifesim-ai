import { Schema, model } from 'mongoose';

const personalSchema = new Schema(
  {
    age: Number,
    gender: String,
    heightCm: Number,
    weightKg: Number,
  },
  { _id: false }
);

const lifestyleSchema = new Schema(
  {
    sleepHours: Number,
    exerciseDays: Number,
    junkFoodPerWeek: Number,
    waterIntake: Number,
    stressLevel: Number,
    screenTimeHours: Number,
  },
  { _id: false }
);

const familySchema = new Schema(
  {
    diabetes: Boolean,
    hypertension: Boolean,
    heartDisease: Boolean,
    obesity: Boolean,
    thyroid: Boolean,
  },
  { _id: false }
);

const riskBreakdownSchema = new Schema(
  {
    lifestyle: Number,
    bmiImpact: Number,
    familyHistory: Number,
  },
  { _id: false }
);

const simulationSchema = new Schema(
  {
    personal: personalSchema,
    lifestyle: lifestyleSchema,
    family: familySchema,
    currentRisk: Number,
    fiveYearProjection: [Number],
    improvedProjection: [Number],
    riskBreakdown: riskBreakdownSchema,
    insights: [String],
  },
  { timestamps: true }
);

export const SimulationModel = model('Simulation', simulationSchema);
