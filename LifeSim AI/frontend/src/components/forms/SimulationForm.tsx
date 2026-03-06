import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiActivity, FiCheckCircle, FiLoader } from 'react-icons/fi';
import { Stepper } from '../Stepper';
import { formatPercent } from '../../utils/format';
import { UseSimulation } from '../../hooks/useSimulation';

const steps = ['Personal', 'Lifestyle', 'Family'];

type FieldError = Partial<Record<string, string>>;

interface SimulationFormProps {
  simulation: UseSimulation;
}

export function SimulationForm({ simulation }: SimulationFormProps) {
  const {
    personal,
    setPersonal,
    lifestyle,
    setLifestyle,
    family,
    setFamily,
    runSimulation,
    loading,
    result,
    setImprovedLifestyle,
    error,
  } = simulation;

  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<FieldError>({});

  const bmi = useMemo(() => {
    const heightM = personal.heightCm / 100;
    return +(personal.weightKg / (heightM * heightM)).toFixed(1);
  }, [personal.heightCm, personal.weightKg]);

  const validate = () => {
    const next: FieldError = {};
    if (personal.age < 18 || personal.age > 90) next.age = 'Age 18-90 only';
    if (personal.heightCm < 120 || personal.heightCm > 230) next.heightCm = 'Height looks off';
    if (personal.weightKg < 35 || personal.weightKg > 220) next.weightKg = 'Weight looks off';
    if (lifestyle.sleepHours < 3 || lifestyle.sleepHours > 12) next.sleepHours = 'Sleep range 3-12h';
    if (lifestyle.exerciseDays < 0 || lifestyle.exerciseDays > 7) next.exerciseDays = '0-7 days';
    if (lifestyle.junkFoodPerWeek < 0 || lifestyle.junkFoodPerWeek > 14) next.junkFoodPerWeek = '0-14 times';
    if (lifestyle.waterIntake < 1 || lifestyle.waterIntake > 20) next.waterIntake = '1-20 glasses';
    if (lifestyle.stressLevel < 1 || lifestyle.stressLevel > 10) next.stressLevel = 'Scale 1-10';
    if (lifestyle.screenTimeHours < 0 || lifestyle.screenTimeHours > 18) next.screenTimeHours = '0-18 hours';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNext = async () => {
    if (!validate()) return;
    if (step < steps.length - 1) {
      setStep((s) => s + 1);
    } else {
      await runSimulation();
    }
  };

  const inputGroups = [
    (
      <div className="grid md:grid-cols-2 gap-4" key="personal">
        <label className="space-y-1">
          <span className="text-sm text-slate-300">Age</span>
          <input
            type="number"
            value={personal.age}
            onChange={(e) => setPersonal({ ...personal, age: Number(e.target.value) })}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2"
          />
          {errors.age && <p className="text-xs text-rose-300">{errors.age}</p>}
        </label>
        <label className="space-y-1">
          <span className="text-sm text-slate-300">Gender</span>
          <select
            value={personal.gender}
            onChange={(e) => setPersonal({ ...personal, gender: e.target.value as any })}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2"
          >
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="space-y-1">
          <span className="text-sm text-slate-300">Height (cm)</span>
          <input
            type="number"
            value={personal.heightCm}
            onChange={(e) => setPersonal({ ...personal, heightCm: Number(e.target.value) })}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2"
          />
          {errors.heightCm && <p className="text-xs text-rose-300">{errors.heightCm}</p>}
        </label>
        <label className="space-y-1">
          <span className="text-sm text-slate-300">Weight (kg)</span>
          <input
            type="number"
            value={personal.weightKg}
            onChange={(e) => setPersonal({ ...personal, weightKg: Number(e.target.value) })}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2"
          />
          {errors.weightKg && <p className="text-xs text-rose-300">{errors.weightKg}</p>}
        </label>
        <div className="md:col-span-2 text-sm text-slate-300">
          BMI auto-calculated: <span className="font-semibold text-white">{bmi}</span>
        </div>
      </div>
    ),
    (
      <div className="grid md:grid-cols-2 gap-4" key="lifestyle">
        <label className="space-y-1">
          <span className="text-sm text-slate-300">Sleep (hours / night)</span>
          <input
            type="number"
            value={lifestyle.sleepHours}
            onChange={(e) => setLifestyle({ ...lifestyle, sleepHours: Number(e.target.value) })}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2"
          />
          {errors.sleepHours && <p className="text-xs text-rose-300">{errors.sleepHours}</p>}
        </label>
        <label className="space-y-1">
          <span className="text-sm text-slate-300">Exercise (days / week)</span>
          <input
            type="number"
            value={lifestyle.exerciseDays}
            onChange={(e) => setLifestyle({ ...lifestyle, exerciseDays: Number(e.target.value) })}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2"
          />
          {errors.exerciseDays && <p className="text-xs text-rose-300">{errors.exerciseDays}</p>}
        </label>
        <label className="space-y-1">
          <span className="text-sm text-slate-300">Junk food (per week)</span>
          <input
            type="number"
            value={lifestyle.junkFoodPerWeek}
            onChange={(e) => setLifestyle({ ...lifestyle, junkFoodPerWeek: Number(e.target.value) })}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2"
          />
          {errors.junkFoodPerWeek && <p className="text-xs text-rose-300">{errors.junkFoodPerWeek}</p>}
        </label>
        <label className="space-y-1">
          <span className="text-sm text-slate-300">Water intake (glasses / day)</span>
          <input
            type="number"
            value={lifestyle.waterIntake}
            onChange={(e) => setLifestyle({ ...lifestyle, waterIntake: Number(e.target.value) })}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2"
          />
          {errors.waterIntake && <p className="text-xs text-rose-300">{errors.waterIntake}</p>}
        </label>
        <label className="space-y-1">
          <span className="text-sm text-slate-300">Stress level (1-10)</span>
          <input
            type="range"
            min={1}
            max={10}
            value={lifestyle.stressLevel}
            onChange={(e) => setLifestyle({ ...lifestyle, stressLevel: Number(e.target.value) })}
            className="w-full"
          />
          <p className="text-sm text-slate-300">Current: {lifestyle.stressLevel}</p>
          {errors.stressLevel && <p className="text-xs text-rose-300">{errors.stressLevel}</p>}
        </label>
        <label className="space-y-1">
          <span className="text-sm text-slate-300">Screen time (hours / day)</span>
          <input
            type="number"
            value={lifestyle.screenTimeHours}
            onChange={(e) => setLifestyle({ ...lifestyle, screenTimeHours: Number(e.target.value) })}
            className="w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2"
          />
          {errors.screenTimeHours && <p className="text-xs text-rose-300">{errors.screenTimeHours}</p>}
        </label>
      </div>
    ),
    (
      <div className="grid md:grid-cols-2 gap-4" key="family">
        {[
          ['diabetes', 'Type 2 Diabetes'],
          ['hypertension', 'Hypertension'],
          ['heartDisease', 'Heart Disease'],
          ['obesity', 'Obesity'],
          ['thyroid', 'Thyroid'],
        ].map(([key, label]) => (
          <label key={key} className="flex items-center gap-3 text-slate-200 bg-white/5 border border-white/10 rounded-xl px-3 py-2">
            <input
              type="checkbox"
              checked={family[key as keyof typeof family]}
              onChange={(e) => setFamily({ ...family, [key]: e.target.checked })}
              className="accent-primary"
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    ),
  ];

  return (
    <div className="glass-card rounded-3xl p-6 border-gradient" id="simulation">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="text-sm text-slate-400">Health Input Form</p>
          <h3 className="text-2xl font-semibold text-white">Generate your future</h3>
        </div>
        <Stepper steps={steps} current={step} />
      </div>

      <div className="mt-6 space-y-6">
        {inputGroups[step]}
        {error && <p className="text-sm text-rose-300">{error}</p>}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="px-4 py-2 rounded-full border border-white/10 text-slate-200 disabled:opacity-40"
          >
            Back
          </button>
          <div className="flex items-center gap-3">
            {step === steps.length - 1 && (
              <button
                onClick={setImprovedLifestyle}
                className="px-4 py-2 rounded-full bg-white/5 border border-emerald-300/50 text-emerald-200"
                type="button"
              >
                Try improved future
              </button>
            )}
            <button
              onClick={handleNext}
              className="px-5 py-2 rounded-full bg-gradient-to-r from-primary to-cyan-300 text-slate-900 font-semibold flex items-center gap-2"
              type="button"
              disabled={loading}
            >
              {loading ? <FiLoader className="animate-spin" /> : <FiCheckCircle />}
              {step === steps.length - 1 ? 'Generate My Future' : 'Next'}
            </button>
          </div>
        </div>

        {result && (
          <motion.div
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 text-white">
              <div className="h-10 w-10 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center">
                <FiActivity />
              </div>
              <div>
                <p className="text-sm text-slate-300">Current risk score</p>
                <p className="text-2xl font-semibold">{formatPercent(result.currentRisk)}</p>
              </div>
            </div>
            <div className="mt-3 text-sm text-slate-300">
              <p>Top insights:</p>
              <ul className="list-disc list-inside text-slate-200">
                {result.insights.map((insight) => (
                  <li key={insight}>{insight}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
