import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { SimulationForm } from '../components/forms/SimulationForm';
export function SimulationPage({ simulation }) {
    return (_jsxs("section", { className: "max-w-6xl mx-auto px-6 py-14 space-y-4", children: [_jsxs("div", { className: "space-y-2", children: [_jsx("p", { className: "text-sm text-slate-400", children: "Health Input Form" }), _jsx("h2", { className: "text-3xl font-semibold text-white", children: "Model your lifestyle" }), _jsx("p", { className: "text-slate-400 max-w-2xl", children: "Multi-step form with validation and progress. We never store personal identifiers\u2014only aggregated simulation inputs for educational use." })] }), _jsx(SimulationForm, { simulation: simulation })] }));
}
