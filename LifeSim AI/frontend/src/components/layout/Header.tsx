import { useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';
import { motion } from 'framer-motion';

interface HeaderProps {
  onToggleTheme: () => void;
  dark: boolean;
}

const navItems = [
  { href: '#how-it-works', label: 'How it works' },
  { href: '#simulation', label: 'Simulator' },
  { href: '#dashboard', label: 'Dashboard' },
];

export function Header({ onToggleTheme, dark }: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 backdrop-blur-lg bg-slate-900/60 border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-cyan-300 flex items-center justify-center text-slate-900 font-bold shadow-lg">
            LS
          </div>
          <div>
            <p className="font-semibold text-lg">LifeSim AI</p>
            <p className="text-xs text-slate-400">Predictive health simulator</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-200">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-white transition">
              {item.label}
            </a>
          ))}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={onToggleTheme}
            className="p-2 rounded-full bg-white/5 border border-white/10"
            aria-label="Toggle theme"
          >
            {dark ? <FiSun /> : <FiMoon />}
          </motion.button>
          <a
            href="#simulation"
            className="px-4 py-2 rounded-full bg-gradient-to-r from-primary to-cyan-300 text-slate-900 font-semibold shadow-lg"
          >
            Start Simulation
          </a>
        </nav>

        <button
          className="md:hidden text-xl"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden px-6 pb-4 space-y-3 text-sm">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="block text-slate-200">
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={onToggleTheme}
              className="p-2 rounded-full bg-white/5 border border-white/10"
            >
              {dark ? <FiSun /> : <FiMoon />}
            </motion.button>
            <a
              href="#simulation"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-primary to-cyan-300 text-slate-900 font-semibold"
            >
              Start Simulation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
