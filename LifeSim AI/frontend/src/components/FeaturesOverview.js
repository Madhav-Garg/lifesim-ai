import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { FiClock, FiDownload, FiSmartphone, FiTrendingUp } from 'react-icons/fi';
const features = [
    {
        icon: _jsx(FiTrendingUp, {}),
        title: '5-year projections',
        body: 'Model current vs improved lifestyle trajectories with clear deltas.',
    },
    {
        icon: _jsx(FiClock, {}),
        title: 'Animated insights',
        body: 'See risk score changes with subtle micro-interactions and counters.',
    },
    {
        icon: _jsx(FiDownload, {}),
        title: 'PDF-ready',
        body: 'Export a concise report of your inputs, projections, and insights.',
    },
    {
        icon: _jsx(FiSmartphone, {}),
        title: 'Responsive dashboard',
        body: 'Built for desktop and mobile with glassmorphism styling.',
    },
];
export function FeaturesOverview() {
    return (_jsx("section", { className: "max-w-6xl mx-auto px-6 py-12", children: _jsx("div", { className: "glass-card rounded-3xl p-8 border-gradient", children: _jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-6", children: [_jsxs("div", { className: "space-y-2 max-w-xl", children: [_jsx("p", { className: "text-sm text-slate-400 uppercase tracking-[0.18em]", children: "Experience" }), _jsx("h2", { className: "text-3xl font-semibold text-white", children: "Startup-grade interface" }), _jsx("p", { className: "text-slate-400", children: "Gradients, glass cards, and smooth motion keep the experience premium while surfacing risk insights that stay easy to read." })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 flex-1", children: features.map((feature, idx) => (_jsxs(motion.div, { className: "rounded-2xl p-4 bg-white/5 border border-white/10", initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { delay: idx * 0.05 }, children: [_jsx("div", { className: "h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3 text-lg", children: feature.icon }), _jsx("h3", { className: "text-white font-semibold", children: feature.title }), _jsx("p", { className: "text-slate-400 text-sm mt-1", children: feature.body })] }, feature.title))) })] }) }) }));
}
