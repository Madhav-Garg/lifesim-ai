import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { TimelineChart } from '../charts/TimelineChart';
import { BreakdownPie } from '../charts/BreakdownPie';
import { ScoreGauge } from '../components/ScoreGauge';
const placeholder = {
    currentRisk: 58,
    fiveYearProjection: [58, 62, 65, 68, 71],
    improvedProjection: [58, 55, 50, 46, 42],
    riskBreakdown: {
        lifestyle: 48,
        bmiImpact: 28,
        familyHistory: 24,
    },
    insights: [
        'Primary driver: limited weekly exercise and elevated BMI.',
        'Improving sleep to 7h may reduce 5-year risk by ~8-12%.',
        'Adding 2 exercise days can bend the curve downward by year 3.',
    ],
};
export function DashboardPage({ data }) {
    const snapshot = data || placeholder;
    return (_jsxs("section", { id: "dashboard", className: "max-w-6xl mx-auto px-6 py-14 space-y-6", children: [_jsxs("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-slate-400", children: "Results Dashboard" }), _jsx("h3", { className: "text-3xl font-semibold text-white", children: "Your projected trajectory" })] }), _jsx("div", { className: "px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300", children: "Educational simulator \u2014 not a diagnosis" })] }), _jsxs("div", { className: "grid lg:grid-cols-3 gap-4", children: [_jsxs("div", { className: "glass-card rounded-2xl p-5 border-gradient flex flex-col items-center justify-center", children: [_jsx(ScoreGauge, { value: snapshot.currentRisk }), _jsx("p", { className: "text-sm text-slate-400 mt-2", children: "Animated score with color-coded state" })] }), _jsxs("div", { className: "lg:col-span-2 glass-card rounded-2xl p-5 border-gradient", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-slate-400", children: "5-year timeline" }), _jsx("h4", { className: "text-xl text-white font-semibold", children: "Current vs improved" })] }), _jsxs("div", { className: "flex items-center gap-3 text-xs text-slate-300", children: [_jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "h-2 w-6 bg-rose-400 rounded" }), " Current"] }), _jsxs("span", { className: "flex items-center gap-1", children: [_jsx("span", { className: "h-2 w-6 bg-emerald-400 rounded" }), " Improved"] })] })] }), _jsx(TimelineChart, { current: snapshot.fiveYearProjection, improved: snapshot.improvedProjection })] })] }), _jsxs("div", { className: "grid md:grid-cols-3 gap-4", children: [_jsxs("div", { className: "glass-card rounded-2xl p-5 border-gradient", children: [_jsx("p", { className: "text-sm text-slate-400", children: "Risk breakdown" }), _jsx("h4", { className: "text-xl font-semibold text-white", children: "Contributors" }), _jsx(BreakdownPie, { breakdown: snapshot.riskBreakdown })] }), _jsxs("div", { className: "md:col-span-2 glass-card rounded-2xl p-5 border-gradient space-y-3", children: [_jsx("p", { className: "text-sm text-slate-400", children: "Personalized insights" }), _jsx("h4", { className: "text-xl font-semibold text-white", children: "Where to focus" }), _jsx("ul", { className: "space-y-2 text-slate-200", children: snapshot.insights.map((item) => (_jsxs("li", { className: "flex items-start gap-2", children: [_jsx("span", { className: "mt-1 h-2 w-2 rounded-full bg-emerald-300" }), _jsx("span", { children: item })] }, item))) }), _jsx("div", { className: "rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-slate-300", children: "Alternate Future Mode auto-adjusts: sleep \u2192 7h, exercise \u2192 4 days, less junk food, better hydration, lower stress." })] })] })] }));
}
