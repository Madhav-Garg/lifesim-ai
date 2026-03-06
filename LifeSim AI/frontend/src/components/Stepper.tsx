interface StepperProps {
  steps: string[];
  current: number;
}

export function Stepper({ steps, current }: StepperProps) {
  return (
    <div className="flex items-center gap-3">
      {steps.map((step, idx) => {
        const active = idx === current;
        const done = idx < current;
        return (
          <div key={step} className="flex items-center gap-2 text-sm">
            <div
              className={`h-8 w-8 rounded-full flex items-center justify-center border ${
                active
                  ? 'border-primary bg-primary/20 text-primary'
                  : done
                  ? 'border-emerald-400/60 bg-emerald-400/10 text-emerald-200'
                  : 'border-white/10 text-slate-400'
              }`}
            >
              {idx + 1}
            </div>
            <span className={active ? 'text-white font-semibold' : 'text-slate-400'}>{step}</span>
            {idx < steps.length - 1 && <div className="w-10 h-px bg-white/10" />}
          </div>
        );
      })}
    </div>
  );
}
