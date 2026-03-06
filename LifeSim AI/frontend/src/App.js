import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
        }
        else {
            document.documentElement.classList.remove('dark');
        }
    }, [dark]);
    return (_jsxs("div", { className: "min-h-screen bg-slate-950 text-slate-50", children: [_jsx(Header, { onToggleTheme: () => setDark((v) => !v), dark: dark }), _jsxs("main", { className: "space-y-10", children: [_jsx(LandingPage, {}), _jsx(SimulationPage, { simulation: simulation }), _jsx(DashboardPage, { data: simulation.result })] }), _jsx(Footer, {})] }));
}
export default App;
