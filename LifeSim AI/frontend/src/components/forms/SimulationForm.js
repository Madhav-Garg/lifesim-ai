import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiActivity, FiCheckCircle, FiLoader } from 'react-icons/fi';
import { Stepper } from '../Stepper';
import { formatPercent } from '../../utils/format';
const steps = ['Personal', 'Lifestyle', 'Family'];
export function SimulationForm({ simulation }) {
    const { personal, setPersonal, lifestyle, setLifestyle, family, setFamily, runSimulation, loading, result, setImprovedLifestyle, error, } = simulation;
    const [step, setStep] = useState(0);
    const [errors, setErrors] = useState({});
    const bmi = useMemo(() => {
        const heightM = personal.heightCm / 100;
        return +(personal.weightKg / (heightM * heightM)).toFixed(1);
    }, [personal.heightCm, personal.weightKg]);
    const validate = () => {
        const next = {};
        if (personal.age < 18 || personal.age > 90)
            next.age = 'Age 18-90 only';
        if (personal.heightCm < 120 || personal.heightCm > 230)
            next.heightCm = 'Height looks off';
        if (personal.weightKg < 35 || personal.weightKg > 220)
            next.weightKg = 'Weight looks off';
        if (lifestyle.sleepHours < 3 || lifestyle.sleepHours > 12)
            next.sleepHours = 'Sleep range 3-12h';
        if (lifestyle.exerciseDays < 0 || lifestyle.exerciseDays > 7)
            next.exerciseDays = '0-7 days';
        if (lifestyle.junkFoodPerWeek < 0 || lifestyle.junkFoodPerWeek > 14)
            next.junkFoodPerWeek = '0-14 times';
        if (lifestyle.waterIntake < 1 || lifestyle.waterIntake > 20)
            next.waterIntake = '1-20 glasses';
        if (lifestyle.stressLevel < 1 || lifestyle.stressLevel > 10)
            next.stressLevel = 'Scale 1-10';
        if (lifestyle.screenTimeHours < 0 || lifestyle.screenTimeHours > 18)
            next.screenTimeHours = '0-18 hours';
        setErrors(next);
        return Object.keys(next).length === 0;
    };
    const handleNext = async () => {
        if (!validate())
            return;
        if (step < steps.length - 1) {
            setStep((s) => s + 1);
        }
        else {
            await runSimulation();
        }
    };
    const inputGroups = [
        (_jsxs("div", { className: "grid md:grid-cols-2 gap-4", children: [_jsxs("label", { className: "space-y-1", children: [_jsx("span", { className: "text-sm text-slate-300", children: "Age" }), _jsx("input", { type: "number", value: personal.age, onChange: (e) => setPersonal({ ...personal, age: Number(e.target.value) }), className: "w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2" }), errors.age && _jsx("p", { className: "text-xs text-rose-300", children: errors.age })] }), _jsxs("label", { className: "space-y-1", children: [_jsx("span", { className: "text-sm text-slate-300", children: "Gender" }), _jsxs("select", { value: personal.gender, onChange: (e) => setPersonal({ ...personal, gender: e.target.value }), className: "w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2", children: [_jsx("option", { value: "female", children: "Female" }), _jsx("option", { value: "male", children: "Male" }), _jsx("option", { value: "other", children: "Other" })] })] }), _jsxs("label", { className: "space-y-1", children: [_jsx("span", { className: "text-sm text-slate-300", children: "Height (cm)" }), _jsx("input", { type: "number", value: personal.heightCm, onChange: (e) => setPersonal({ ...personal, heightCm: Number(e.target.value) }), className: "w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2" }), errors.heightCm && _jsx("p", { className: "text-xs text-rose-300", children: errors.heightCm })] }), _jsxs("label", { className: "space-y-1", children: [_jsx("span", { className: "text-sm text-slate-300", children: "Weight (kg)" }), _jsx("input", { type: "number", value: personal.weightKg, onChange: (e) => setPersonal({ ...personal, weightKg: Number(e.target.value) }), className: "w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2" }), errors.weightKg && _jsx("p", { className: "text-xs text-rose-300", children: errors.weightKg })] }), _jsxs("div", { className: "md:col-span-2 text-sm text-slate-300", children: ["BMI auto-calculated: ", _jsx("span", { className: "font-semibold text-white", children: bmi })] })] }, "personal")),
        (_jsxs("div", { className: "grid md:grid-cols-2 gap-4", children: [_jsxs("label", { className: "space-y-1", children: [_jsx("span", { className: "text-sm text-slate-300", children: "Sleep (hours / night)" }), _jsx("input", { type: "number", value: lifestyle.sleepHours, onChange: (e) => setLifestyle({ ...lifestyle, sleepHours: Number(e.target.value) }), className: "w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2" }), errors.sleepHours && _jsx("p", { className: "text-xs text-rose-300", children: errors.sleepHours })] }), _jsxs("label", { className: "space-y-1", children: [_jsx("span", { className: "text-sm text-slate-300", children: "Exercise (days / week)" }), _jsx("input", { type: "number", value: lifestyle.exerciseDays, onChange: (e) => setLifestyle({ ...lifestyle, exerciseDays: Number(e.target.value) }), className: "w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2" }), errors.exerciseDays && _jsx("p", { className: "text-xs text-rose-300", children: errors.exerciseDays })] }), _jsxs("label", { className: "space-y-1", children: [_jsx("span", { className: "text-sm text-slate-300", children: "Junk food (per week)" }), _jsx("input", { type: "number", value: lifestyle.junkFoodPerWeek, onChange: (e) => setLifestyle({ ...lifestyle, junkFoodPerWeek: Number(e.target.value) }), className: "w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2" }), errors.junkFoodPerWeek && _jsx("p", { className: "text-xs text-rose-300", children: errors.junkFoodPerWeek })] }), _jsxs("label", { className: "space-y-1", children: [_jsx("span", { className: "text-sm text-slate-300", children: "Water intake (glasses / day)" }), _jsx("input", { type: "number", value: lifestyle.waterIntake, onChange: (e) => setLifestyle({ ...lifestyle, waterIntake: Number(e.target.value) }), className: "w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2" }), errors.waterIntake && _jsx("p", { className: "text-xs text-rose-300", children: errors.waterIntake })] }), _jsxs("label", { className: "space-y-1", children: [_jsx("span", { className: "text-sm text-slate-300", children: "Stress level (1-10)" }), _jsx("input", { type: "range", min: 1, max: 10, value: lifestyle.stressLevel, onChange: (e) => setLifestyle({ ...lifestyle, stressLevel: Number(e.target.value) }), className: "w-full" }), _jsxs("p", { className: "text-sm text-slate-300", children: ["Current: ", lifestyle.stressLevel] }), errors.stressLevel && _jsx("p", { className: "text-xs text-rose-300", children: errors.stressLevel })] }), _jsxs("label", { className: "space-y-1", children: [_jsx("span", { className: "text-sm text-slate-300", children: "Screen time (hours / day)" }), _jsx("input", { type: "number", value: lifestyle.screenTimeHours, onChange: (e) => setLifestyle({ ...lifestyle, screenTimeHours: Number(e.target.value) }), className: "w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2" }), errors.screenTimeHours && _jsx("p", { className: "text-xs text-rose-300", children: errors.screenTimeHours })] })] }, "lifestyle")),
        (_jsx("div", { className: "grid md:grid-cols-2 gap-4", children: [
                ['diabetes', 'Type 2 Diabetes'],
                ['hypertension', 'Hypertension'],
                ['heartDisease', 'Heart Disease'],
                ['obesity', 'Obesity'],
                ['thyroid', 'Thyroid'],
            ].map(([key, label]) => (_jsxs("label", { className: "flex items-center gap-3 text-slate-200 bg-white/5 border border-white/10 rounded-xl px-3 py-2", children: [_jsx("input", { type: "checkbox", checked: family[key], onChange: (e) => setFamily({ ...family, [key]: e.target.checked }), className: "accent-primary" }), _jsx("span", { children: label })] }, key))) }, "family")),
    ];
    return (_jsxs("div", { className: "glass-card rounded-3xl p-6 border-gradient", id: "simulation", children: [_jsxs("div", { className: "flex items-center justify-between gap-4 flex-wrap", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-slate-400", children: "Health Input Form" }), _jsx("h3", { className: "text-2xl font-semibold text-white", children: "Generate your future" })] }), _jsx(Stepper, { steps: steps, current: step })] }), _jsxs("div", { className: "mt-6 space-y-6", children: [inputGroups[step], error && _jsx("p", { className: "text-sm text-rose-300", children: error }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("button", { onClick: () => setStep((s) => Math.max(0, s - 1)), disabled: step === 0, className: "px-4 py-2 rounded-full border border-white/10 text-slate-200 disabled:opacity-40", children: "Back" }), _jsxs("div", { className: "flex items-center gap-3", children: [step === steps.length - 1 && (_jsx("button", { onClick: setImprovedLifestyle, className: "px-4 py-2 rounded-full bg-white/5 border border-emerald-300/50 text-emerald-200", type: "button", children: "Try improved future" })), _jsxs("button", { onClick: handleNext, className: "px-5 py-2 rounded-full bg-gradient-to-r from-primary to-cyan-300 text-slate-900 font-semibold flex items-center gap-2", type: "button", disabled: loading, children: [loading ? _jsx(FiLoader, { className: "animate-spin" }) : _jsx(FiCheckCircle, {}), step === steps.length - 1 ? 'Generate My Future' : 'Next'] })] })] }), result && (_jsxs(motion.div, { className: "rounded-2xl border border-white/10 bg-white/5 p-4", initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, children: [_jsxs("div", { className: "flex items-center gap-3 text-white", children: [_jsx("div", { className: "h-10 w-10 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center", children: _jsx(FiActivity, {}) }), _jsxs("div", { children: [_jsx("p", { className: "text-sm text-slate-300", children: "Current risk score" }), _jsx("p", { className: "text-2xl font-semibold", children: formatPercent(result.currentRisk) })] })] }), _jsxs("div", { className: "mt-3 text-sm text-slate-300", children: [_jsx("p", { children: "Top insights:" }), _jsx("ul", { className: "list-disc list-inside text-slate-200", children: result.insights.map((insight) => (_jsx("li", { children: insight }, insight))) })] })] }))] })] }));
}
