import { motion } from 'framer-motion';
import { FiActivity, FiArrowRight } from 'react-icons/fi';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24" id="top">
      <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute -top-20 right-10 w-72 h-72 bg-primary/20 blur-3xl" />
        <div className="absolute bottom-0 left-10 w-64 h-64 bg-emerald-400/20 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-14">
          <div className="space-y-8 flex-1">
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-emerald-200"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <FiActivity /> Predictive risk simulator • Educational only
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              See Your Health <span className="text-gradient">5 Years From Now</span>
            </motion.h1>

            <motion.p
              className="text-lg text-slate-300 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              LifeSim AI models how your current lifestyle and family history can influence health risk over the next five years—then shows how small habit upgrades change the curve.
            </motion.p>

            <motion.div
              className="flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <a
                href="#simulation"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-primary to-cyan-300 text-slate-900 font-semibold shadow-lg flex items-center gap-2"
              >
                Start Simulation <FiArrowRight />
              </a>
              <a href="#how-it-works" className="px-5 py-3 rounded-full border border-white/15 text-white">
                How it works
              </a>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              {[{ label: 'Inputs analyzed', value: '14+' }, { label: 'Projection horizon', value: '5 years' }, { label: 'Purpose', value: 'Education only' }].map((item, idx) => (
                <motion.div
                  key={item.label}
                  className="glass-card rounded-2xl p-4 border-gradient"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.05 }}
                >
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <p className="text-2xl font-semibold mt-2 text-white">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            className="glass-card rounded-3xl p-6 w-full max-w-md border-gradient"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-primary to-cyan-300 flex items-center justify-center text-slate-900 font-bold">
                5Y
              </div>
              <div>
                <p className="text-sm text-slate-400">Projected trajectory</p>
                <p className="font-semibold">Current vs Improved</p>
              </div>
            </div>
            <div className="space-y-3 text-sm text-slate-200">
              <div className="flex justify-between">
                <span>Year 1</span>
                <span className="text-rose-300">+6.8%</span>
              </div>
              <div className="flex justify-between">
                <span>Year 3</span>
                <span className="text-amber-200">+3.1%</span>
              </div>
              <div className="flex justify-between">
                <span>Year 5 (improved)</span>
                <span className="text-emerald-300">-12.4%</span>
              </div>
            </div>
            <div className="mt-6 h-2 rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-emerald-300 via-amber-300 to-rose-300 w-4/5" />
            </div>
            <p className="text-xs text-slate-400 mt-3">
              Educational simulation only. Not a diagnosis or medical advice.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
