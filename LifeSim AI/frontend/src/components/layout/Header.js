import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';
import { motion } from 'framer-motion';
const navItems = [
    { href: '#how-it-works', label: 'How it works' },
    { href: '#simulation', label: 'Simulator' },
    { href: '#dashboard', label: 'Dashboard' },
];
export function Header({ onToggleTheme, dark }) {
    const [open, setOpen] = useState(false);
    return (_jsxs("header", { className: "sticky top-0 z-30 backdrop-blur-lg bg-slate-900/60 border-b border-white/5", children: [_jsxs("div", { className: "max-w-6xl mx-auto px-6 py-4 flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-cyan-300 flex items-center justify-center text-slate-900 font-bold shadow-lg", children: "LS" }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-lg", children: "LifeSim AI" }), _jsx("p", { className: "text-xs text-slate-400", children: "Predictive health simulator" })] })] }), _jsxs("nav", { className: "hidden md:flex items-center gap-8 text-sm text-slate-200", children: [navItems.map((item) => (_jsx("a", { href: item.href, className: "hover:text-white transition", children: item.label }, item.href))), _jsx(motion.button, { whileTap: { scale: 0.96 }, onClick: onToggleTheme, className: "p-2 rounded-full bg-white/5 border border-white/10", "aria-label": "Toggle theme", children: dark ? _jsx(FiSun, {}) : _jsx(FiMoon, {}) }), _jsx("a", { href: "#simulation", className: "px-4 py-2 rounded-full bg-gradient-to-r from-primary to-cyan-300 text-slate-900 font-semibold shadow-lg", children: "Start Simulation" })] }), _jsx("button", { className: "md:hidden text-xl", "aria-label": "Toggle menu", onClick: () => setOpen((v) => !v), children: "\u2630" })] }), open && (_jsxs("div", { className: "md:hidden px-6 pb-4 space-y-3 text-sm", children: [navItems.map((item) => (_jsx("a", { href: item.href, className: "block text-slate-200", children: item.label }, item.href))), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(motion.button, { whileTap: { scale: 0.96 }, onClick: onToggleTheme, className: "p-2 rounded-full bg-white/5 border border-white/10", children: dark ? _jsx(FiSun, {}) : _jsx(FiMoon, {}) }), _jsx("a", { href: "#simulation", className: "px-4 py-2 rounded-full bg-gradient-to-r from-primary to-cyan-300 text-slate-900 font-semibold", children: "Start Simulation" })] })] }))] }));
}
