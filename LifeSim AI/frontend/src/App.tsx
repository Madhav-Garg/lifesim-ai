import { useEffect, useState } from 'react';
import { Header } from './components/layout/Header';
import { LandingPage } from './pages/LandingPage';
import { SimulationPage } from './pages/SimulationPage';
import { DashboardPage } from './pages/DashboardPage';
import { Footer } from './components/Footer';
import { useSimulation } from './hooks/useSimulation';

function App() {
  const simulation = useSimulation();
  const [dark, setDark] = useState(true);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Header onToggleTheme={() => setDark((v) => !v)} dark={dark} />
      <main className="space-y-10">
        <LandingPage />
        <SimulationPage simulation={simulation} />
        <DashboardPage data={simulation.result} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
