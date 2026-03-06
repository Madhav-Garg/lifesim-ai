import { SimulationInput, SimulationResult } from '../utils/types';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export async function simulateRisk(payload: SimulationInput): Promise<SimulationResult> {
  const res = await fetch(`${API_BASE}/health/simulate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || 'Failed to simulate risk');
  }

  return (await res.json()) as SimulationResult;
}
