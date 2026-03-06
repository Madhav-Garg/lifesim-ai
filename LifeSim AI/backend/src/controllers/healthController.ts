import { Request, Response } from 'express';
import { z } from 'zod';
import { SimulationModel } from '../models/Simulation';
import { calculateRisk } from '../services/riskService';

const simulationSchema = z.object({
  personal: z.object({
    age: z.number().min(18).max(90),
    gender: z.enum(['male', 'female', 'other']),
    heightCm: z.number().min(120).max(230),
    weightKg: z.number().min(35).max(220),
  }),
  lifestyle: z.object({
    sleepHours: z.number().min(3).max(12),
    exerciseDays: z.number().min(0).max(7),
    junkFoodPerWeek: z.number().min(0).max(21),
    waterIntake: z.number().min(1).max(20),
    stressLevel: z.number().min(1).max(10),
    screenTimeHours: z.number().min(0).max(18),
  }),
  family: z.object({
    diabetes: z.boolean(),
    hypertension: z.boolean(),
    heartDisease: z.boolean(),
    obesity: z.boolean(),
    thyroid: z.boolean(),
  }),
});

export async function simulateHealth(req: Request, res: Response) {
  const parse = simulationSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({ error: 'Invalid payload', details: parse.error.flatten() });
  }

  const input = parse.data;
  const risk = calculateRisk(input);

  try {
    if (SimulationModel.db.readyState === 1) {
      await SimulationModel.create({ ...input, ...risk });
    }
  } catch (err) {
    console.warn('Skipping persistence:', (err as Error).message);
  }

  res.json({ ...risk, input });
}
