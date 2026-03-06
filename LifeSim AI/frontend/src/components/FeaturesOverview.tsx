import { motion } from 'framer-motion';
import { FiClock, FiDownload, FiSmartphone, FiTrendingUp } from 'react-icons/fi';

const features = [
  {
    icon: <FiTrendingUp />,
    title: '5-year projections',
    body: 'Model current vs improved lifestyle trajectories with clear deltas.',
  },
  {
    icon: <FiClock />,
    title: 'Animated insights',
    body: 'See risk score changes with subtle micro-interactions and counters.',
  },
  {
    icon: <FiDownload />,
    title: 'PDF-ready',
    body: 'Export a concise report of your inputs, projections, and insights.',
  },
  {
    icon: <FiSmartphone />,
    title: 'Responsive dashboard',
    body: 'Built for desktop and mobile with glassmorphism styling.',
  },
];

export function FeaturesOverview() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="glass-card rounded-3xl p-8 border-gradient">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="text-sm text-slate-400 uppercase tracking-[0.18em]">Experience</p>
            <h2 className="text-3xl font-semibold text-white">Startup-grade interface</h2>
            <p className="text-slate-400">
              Gradients, glass cards, and smooth motion keep the experience premium while surfacing risk insights that stay easy to read.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
            {features.map((feature, idx) => (
              <motion.div
                key={feature.title}
                className="rounded-2xl p-4 bg-white/5 border border-white/10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3 text-lg">
                  {feature.icon}
                </div>
                <h3 className="text-white font-semibold">{feature.title}</h3>
                <p className="text-slate-400 text-sm mt-1">{feature.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
