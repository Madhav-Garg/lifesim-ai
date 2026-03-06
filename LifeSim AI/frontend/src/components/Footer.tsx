export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/80">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between gap-4 text-sm text-slate-400">
        <div>
          <p className="text-white font-semibold">LifeSim AI</p>
          <p>Predictive health simulation platform</p>
        </div>
        <div className="max-w-xl text-xs text-slate-400 leading-relaxed">
          Disclaimer: LifeSim AI is an educational simulator, not a medical device. Outputs are projections based on user-provided lifestyle inputs and simplified risk weights. Consult a licensed clinician for medical advice or diagnosis.
        </div>
      </div>
    </footer>
  );
}
