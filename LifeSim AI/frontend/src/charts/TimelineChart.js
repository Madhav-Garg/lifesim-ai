import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useMemo } from 'react';
export function TimelineChart({ current, improved }) {
    const data = useMemo(() => current.map((value, idx) => ({
        year: `Y${idx + 1}`,
        current: Math.round(value),
        improved: Math.round(improved[idx] ?? value),
    })), [current, improved]);
    return (_jsx("div", { className: "h-64", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(LineChart, { data: data, children: [_jsx(XAxis, { dataKey: "year", stroke: "#94a3b8", tickLine: false, axisLine: false }), _jsx(YAxis, { stroke: "#94a3b8", tickLine: false, axisLine: false, tickFormatter: (v) => `${v}%` }), _jsx(Tooltip, { contentStyle: { background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12 }, formatter: (value) => `${value}%`, labelStyle: { color: '#e2e8f0' } }), _jsx(Line, { type: "monotone", dataKey: "current", stroke: "#fb7185", strokeWidth: 3, dot: false }), _jsx(Line, { type: "monotone", dataKey: "improved", stroke: "#34d399", strokeWidth: 3, dot: false })] }) }) }));
}
