import { TimelineChart } from '../charts/TimelineChart';
import { BreakdownPie } from '../charts/BreakdownPie';
import { ScoreGauge } from '../components/ScoreGauge';
import { RiskResponse } from '../utils/types';

interface DashboardPageProps {
  data: RiskResponse | null;
}

const placeholder: RiskResponse = {
  currentRisk: 58,
  fiveYearProjection: [58, 62, 65, 68, 71],
  improvedProjection: [58, 55, 50, 46, 42],
  riskBreakdown: {
    lifestyle: 48,
    bmiImpact: 28,
    familyHistory: 24,
  },
  insights: [
    'Primary driver: limited weekly exercise and elevated BMI.',
    'Improving sleep to 7h may reduce 5-year risk by ~8-12%.',
    'Adding 2 exercise days can bend the curve downward by year 3.',
  ],
};

export function DashboardPage({ data }: DashboardPageProps) {
  const snapshot = data || placeholder;

  return (
    <section id="dashboard" className="max-w-6xl mx-auto px-6 py-14 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-sm text-slate-400">Results Dashboard</p>
          <h3 className="text-3xl font-semibold text-white">Your projected trajectory</h3>
        </div>
        <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300">
          Educational simulator — not a diagnosis
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5 border-gradient flex flex-col items-center justify-center">
          <ScoreGauge value={snapshot.currentRisk} />
          <p className="text-sm text-slate-400 mt-2">Animated score with color-coded state</p>
        </div>

        <div className="lg:col-span-2 glass-card rounded-2xl p-5 border-gradient">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">5-year timeline</p>
              <h4 className="text-xl text-white font-semibold">Current vs improved</h4>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <span className="flex items-center gap-1"><span className="h-2 w-6 bg-rose-400 rounded" /> Current</span>
              <span className="flex items-center gap-1"><span className="h-2 w-6 bg-emerald-400 rounded" /> Improved</span>
            </div>
          </div>
          <TimelineChart current={snapshot.fiveYearProjection} improved={snapshot.improvedProjection} />
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5 border-gradient">
          <p className="text-sm text-slate-400">Risk breakdown</p>
          <h4 className="text-xl font-semibold text-white">Contributors</h4>
          <BreakdownPie breakdown={snapshot.riskBreakdown} />
        </div>
        <div className="md:col-span-2 glass-card rounded-2xl p-5 border-gradient space-y-3">
          <p className="text-sm text-slate-400">Personalized insights</p>
          <h4 className="text-xl font-semibold text-white">Where to focus</h4>
          <ul className="space-y-2 text-slate-200">
            {snapshot.insights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-emerald-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-slate-300">
            Alternate Future Mode auto-adjusts: sleep → 7h, exercise → 4 days, less junk food, better hydration, lower stress.
          </div>
        </div>
      </div>
    </section>
  );
}
