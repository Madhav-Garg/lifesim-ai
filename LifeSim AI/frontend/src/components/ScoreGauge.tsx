import { motion } from 'framer-motion';
import { riskGaugeColor } from '../utils/format';

interface ScoreGaugeProps {
  value: number;
}

export function ScoreGauge({ value }: ScoreGaugeProps) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative h-40 w-40">
      <svg className="h-40 w-40" viewBox="0 0 200 200" aria-hidden>
        <circle
          cx="100"
          cy="100"
          r={radius}
          stroke="#1f2937"
          strokeWidth="12"
          fill="transparent"
          strokeLinecap="round"
        />
        <motion.circle
          cx="100"
          cy="100"
          r={radius}
          stroke={riskGaugeColor(value)}
          strokeWidth="12"
          fill="transparent"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-xs text-slate-400">Current score</p>
        <p className="text-3xl font-semibold text-white">{Math.round(value)}%</p>
      </div>
    </div>
  );
}
