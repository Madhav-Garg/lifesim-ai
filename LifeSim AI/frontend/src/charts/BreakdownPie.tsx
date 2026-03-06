import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { RiskBreakdown } from '../utils/types';

const COLORS = ['#38bdf8', '#a5b4fc', '#fb7185'];

interface BreakdownPieProps {
  breakdown: RiskBreakdown;
}

export function BreakdownPie({ breakdown }: BreakdownPieProps) {
  const data = [
    { name: 'Lifestyle', value: breakdown.lifestyle },
    { name: 'BMI Impact', value: breakdown.bmiImpact },
    { name: 'Family History', value: breakdown.familyHistory },
  ];

  return (
    <div className="h-64">
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={3}>
            {data.map((_, idx) => (
              <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12 }}
            formatter={(value: number, name: string) => [`${Math.round(value)}%`, name]}
            labelStyle={{ color: '#e2e8f0' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
