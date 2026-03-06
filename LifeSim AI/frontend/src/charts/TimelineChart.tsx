import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useMemo } from 'react';

interface TimelineChartProps {
  current: number[];
  improved: number[];
}

export function TimelineChart({ current, improved }: TimelineChartProps) {
  const data = useMemo(
    () =>
      current.map((value, idx) => ({
        year: `Y${idx + 1}`,
        current: Math.round(value),
        improved: Math.round(improved[idx] ?? value),
      })),
    [current, improved]
  );

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="year" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
          <Tooltip
            contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 12 }}
            formatter={(value: number) => `${value}%`}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <Line type="monotone" dataKey="current" stroke="#fb7185" strokeWidth={3} dot={false} />
          <Line type="monotone" dataKey="improved" stroke="#34d399" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
