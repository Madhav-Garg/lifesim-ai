import { motion } from 'framer-motion';
import { FiActivity, FiBarChart2, FiHeart } from 'react-icons/fi';

const steps = [
  {
    icon: <FiActivity />,
    title: 'Input your lifestyle',
    body: 'Sleep, movement, nutrition, stress, and screen time feed the model.',
  },
  {
    icon: <FiBarChart2 />,
    title: 'Model the trajectory',
    body: 'Risk engine weighs habits, BMI, and family history to project 5-year change.',
  },
  {
    icon: <FiHeart />,
    title: 'See an improved future',
    body: 'Auto-adjusted habits show how small upgrades bend the curve downward.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-16">
      <div className="flex flex-col lg:flex-row items-start gap-12">
        <div className="lg:w-1/3 space-y-3">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Process</p>
          <h2 className="text-3xl font-semibold text-white">How It Works</h2>
          <p className="text-slate-400">
            A transparent three-step simulator designed to keep the experience clear, reassuring, and actionable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              className="glass-card rounded-2xl p-5 border-gradient h-full"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
            >
              <div className="h-12 w-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-xl text-primary mb-4">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{step.title}</h3>
              <p className="text-slate-400 text-sm mt-2">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
