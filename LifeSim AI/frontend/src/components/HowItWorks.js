import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { FiActivity, FiBarChart2, FiHeart } from 'react-icons/fi';
const steps = [
    {
        icon: _jsx(FiActivity, {}),
        title: 'Input your lifestyle',
        body: 'Sleep, movement, nutrition, stress, and screen time feed the model.',
    },
    {
        icon: _jsx(FiBarChart2, {}),
        title: 'Model the trajectory',
        body: 'Risk engine weighs habits, BMI, and family history to project 5-year change.',
    },
    {
        icon: _jsx(FiHeart, {}),
        title: 'See an improved future',
        body: 'Auto-adjusted habits show how small upgrades bend the curve downward.',
    },
];
export function HowItWorks() {
    return (_jsx("section", { id: "how-it-works", className: "max-w-6xl mx-auto px-6 py-16", children: _jsxs("div", { className: "flex flex-col lg:flex-row items-start gap-12", children: [_jsxs("div", { className: "lg:w-1/3 space-y-3", children: [_jsx("p", { className: "text-sm uppercase tracking-[0.2em] text-slate-400", children: "Process" }), _jsx("h2", { className: "text-3xl font-semibold text-white", children: "How It Works" }), _jsx("p", { className: "text-slate-400", children: "A transparent three-step simulator designed to keep the experience clear, reassuring, and actionable." })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 flex-1", children: steps.map((step, idx) => (_jsxs(motion.div, { className: "glass-card rounded-2xl p-5 border-gradient h-full", initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: idx * 0.05 }, children: [_jsx("div", { className: "h-12 w-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-xl text-primary mb-4", children: step.icon }), _jsx("h3", { className: "text-xl font-semibold text-white", children: step.title }), _jsx("p", { className: "text-slate-400 text-sm mt-2", children: step.body })] }, step.title))) })] }) }));
}
