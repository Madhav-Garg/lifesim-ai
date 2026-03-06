import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion } from 'framer-motion';
import { riskGaugeColor } from '../utils/format';
export function ScoreGauge({ value }) {
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;
    return (_jsxs("div", { className: "relative h-40 w-40", children: [_jsxs("svg", { className: "h-40 w-40", viewBox: "0 0 200 200", "aria-hidden": true, children: [_jsx("circle", { cx: "100", cy: "100", r: radius, stroke: "#1f2937", strokeWidth: "12", fill: "transparent", strokeLinecap: "round" }), _jsx(motion.circle, { cx: "100", cy: "100", r: radius, stroke: riskGaugeColor(value), strokeWidth: "12", fill: "transparent", strokeLinecap: "round", strokeDasharray: circumference, strokeDashoffset: offset, initial: { strokeDashoffset: circumference }, animate: { strokeDashoffset: offset }, transition: { duration: 1.2, ease: 'easeInOut' } })] }), _jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: [_jsx("p", { className: "text-xs text-slate-400", children: "Current score" }), _jsxs("p", { className: "text-3xl font-semibold text-white", children: [Math.round(value), "%"] })] })] }));
}
