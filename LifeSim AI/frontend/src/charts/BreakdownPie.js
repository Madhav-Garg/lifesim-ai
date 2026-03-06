import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts';
const COLORS = ['#38bdf8', '#a5b4fc', '#fb7185'];
export function BreakdownPie({ breakdown }) {
    const data = [
        { name: 'Lifestyle', value: breakdown.lifestyle },
        { name: 'BMI Impact', value: breakdown.bmiImpact },
        { name: 'Family History', value: breakdown.familyHistory },
    ];
    return (_jsx("div", { className: "h-64", children: _jsx(ResponsiveContainer, { children: _jsxs(PieChart, { children: [_jsx(Pie, { data: data, dataKey: "value", nameKey: "name", innerRadius: 60, outerRadius: 90, paddingAngle: 3, children: data.map((_, idx) => (_jsx(Cell, { fill: COLORS[idx % COLORS.length] }, idx))) }), _jsx(Tooltip, { contentStyle: { background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12 }, formatter: (value, name) => [`${Math.round(value)}%`, name], labelStyle: { color: '#e2e8f0' } })] }) }) }));
}
