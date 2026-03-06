import { SimulationForm } from '../components/forms/SimulationForm';
import { UseSimulation } from '../hooks/useSimulation';

interface SimulationPageProps {
  simulation: UseSimulation;
}

export function SimulationPage({ simulation }: SimulationPageProps) {
  return (
    <section className="max-w-6xl mx-auto px-6 py-14 space-y-4">
      <div className="space-y-2">
        <p className="text-sm text-slate-400">Health Input Form</p>
        <h2 className="text-3xl font-semibold text-white">Model your lifestyle</h2>
        <p className="text-slate-400 max-w-2xl">
          Multi-step form with validation and progress. We never store personal identifiers—only aggregated simulation inputs for educational use.
        </p>
      </div>
        <SimulationForm simulation={simulation} />
    </section>
  );
}
