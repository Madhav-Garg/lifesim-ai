import { useMemo, useState } from 'react';
import { simulateRisk } from '../services/api';
const defaultPersonal = {
    age: 32,
    gender: 'female',
    heightCm: 168,
    weightKg: 68,
};
const defaultLifestyle = {
    sleepHours: 6,
    exerciseDays: 2,
    junkFoodPerWeek: 3,
    waterIntake: 6,
    stressLevel: 6,
    screenTimeHours: 7,
};
const defaultFamily = {
    diabetes: false,
    hypertension: true,
    heartDisease: false,
    obesity: false,
    thyroid: false,
};
export function useSimulation() {
    const [personal, setPersonal] = useState(defaultPersonal);
    const [lifestyle, setLifestyle] = useState(defaultLifestyle);
    const [family, setFamily] = useState(defaultFamily);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const input = useMemo(() => ({ personal, lifestyle, family }), [personal, lifestyle, family]);
    const runSimulation = async () => {
        setLoading(true);
        setError(null);
        try {
            const simulated = await simulateRisk(input);
            setResult(simulated);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'Something went wrong');
        }
        finally {
            setLoading(false);
        }
    };
    const setImprovedLifestyle = () => {
        setLifestyle((prev) => ({
            ...prev,
            sleepHours: Math.max(prev.sleepHours, 7),
            exerciseDays: Math.max(prev.exerciseDays, 4),
            junkFoodPerWeek: Math.max(0, prev.junkFoodPerWeek - 2),
            waterIntake: Math.max(prev.waterIntake, 8),
            stressLevel: Math.min(prev.stressLevel, 4),
            screenTimeHours: Math.max(0, prev.screenTimeHours - 2),
        }));
    };
    return {
        personal,
        setPersonal,
        lifestyle,
        setLifestyle,
        family,
        setFamily,
        input,
        result,
        loading,
        error,
        runSimulation,
        setImprovedLifestyle,
        setResult,
    };
}
