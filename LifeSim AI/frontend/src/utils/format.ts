export const formatPercent = (value: number): string => `${Math.round(value)}%`;

export const riskColor = (value: number): string => {
  if (value < 35) return 'text-green-400';
  if (value < 65) return 'text-amber-300';
  return 'text-rose-400';
};

export const riskGaugeColor = (value: number): string => {
  if (value < 35) return '#34d399';
  if (value < 65) return '#fbbf24';
  return '#fb7185';
};
