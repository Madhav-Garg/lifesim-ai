import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function Stepper({ steps, current }) {
    return (_jsx("div", { className: "flex items-center gap-3", children: steps.map((step, idx) => {
            const active = idx === current;
            const done = idx < current;
            return (_jsxs("div", { className: "flex items-center gap-2 text-sm", children: [_jsx("div", { className: `h-8 w-8 rounded-full flex items-center justify-center border ${active
                            ? 'border-primary bg-primary/20 text-primary'
                            : done
                                ? 'border-emerald-400/60 bg-emerald-400/10 text-emerald-200'
                                : 'border-white/10 text-slate-400'}`, children: idx + 1 }), _jsx("span", { className: active ? 'text-white font-semibold' : 'text-slate-400', children: step }), idx < steps.length - 1 && _jsx("div", { className: "w-10 h-px bg-white/10" })] }, step));
        }) }));
}
