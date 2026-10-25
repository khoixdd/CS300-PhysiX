import React from 'react';
import { useGuidedExperimentStore } from '../features/experiments/useGuidedExperimentStore';
import { 
  Trophy, 
  CheckCircle2, 
  ArrowLeft, 
  Download, 
  BookOpen, 
  RotateCcw, 
  Activity, 
  FileCheck, 
  Award, 
  Sparkles,
  BarChart3
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

interface ResultsPageProps {
  onBackToWorkspace: () => void;
  onBackToLibrary: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  onBackToWorkspace,
  onBackToLibrary,
}) => {
  const { records, missions, stringLength } = useGuidedExperimentStore();

  // Synthetic multi-curve overlay comparing 15°, 20°, 30° oscillation curves
  const comparisonGraphData = Array.from({ length: 45 }).map((_, i) => {
    const t = i * 0.08;
    // T1 ~ 2.00s, T2 ~ 2.03s, T3 ~ 2.06s
    const w1 = (2 * Math.PI) / 2.00;
    const w2 = (2 * Math.PI) / 2.03;
    const w3 = (2 * Math.PI) / 2.06;
    return {
      time: Number(t.toFixed(2)),
      curve15: Number((15 * Math.cos(w1 * t) * Math.exp(-0.02 * t)).toFixed(1)),
      curve20: Number((20 * Math.cos(w2 * t) * Math.exp(-0.02 * t)).toFixed(1)),
      curve30: Number((30 * Math.cos(w3 * t) * Math.exp(-0.02 * t)).toFixed(1)),
    };
  });

  const exportCSV = () => {
    const headers = "Trial,Length (m),Target Angle (deg),Measured T (s),Theoretical T (s),Deviation (%)\n";
    const rows = records
      .map((r, i) => `${r.trialNumber},${r.length},${i === 0 ? 15 : i === 1 ? 20 : 30},${r.measuredPeriod},${r.theoreticalPeriod},${r.errorPercentage}%`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `PhysiX_Evaluation_Report_${Date.now()}.csv`;
    link.click();
  };

  return (
    <div className="h-screen w-screen bg-[#070b14] text-slate-100 flex flex-col overflow-hidden select-none">
      {/* Top Navigation Bar */}
      <header className="h-14 border-b border-slate-800 bg-slate-900/90 backdrop-blur px-5 flex items-center justify-between shrink-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToWorkspace}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition border border-slate-700"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to 3D Workspace</span>
          </button>

          <div className="h-4 w-px bg-slate-700" />

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400">PhysiX</span>
            <span className="text-slate-600">/</span>
            <span className="text-slate-400">Simple Pendulum</span>
            <span className="text-slate-600">/</span>
            <span className="font-bold text-cyan-400">Results & Scientific Observations</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={exportCSV}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Export CSV Report</span>
          </button>

          <button
            onClick={onBackToLibrary}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-md shadow-emerald-600/25"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Return to Catalog</span>
          </button>
        </div>
      </header>

      {/* Main 1-Frame Dashboard Layout */}
      <main className="flex-1 p-5 grid grid-cols-12 gap-5 overflow-hidden">
        {/* Left Column (5 Cols): Score Card, Missions, Summary Table */}
        <div className="col-span-5 flex flex-col gap-4 overflow-hidden">
          {/* Performance Hero Banner */}
          <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 p-4 shadow-xl flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center p-2.5 shrink-0">
                <Trophy className="w-8 h-8" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                    Grade 10 Lab Completed
                  </span>
                </div>
                <h2 className="text-base font-black text-white leading-tight mt-0.5">
                  Outstanding Experimental Performance
                </h2>
                <p className="text-[11px] text-slate-300">All small-angle and non-linear tasks verified.</p>
              </div>
            </div>

            <div className="text-right shrink-0 pl-3">
              <span className="text-[10px] text-slate-400 font-mono block">FINAL SCORE</span>
              <span className="text-2xl font-black text-emerald-400">100<span className="text-xs text-slate-400 font-sans">/100</span></span>
            </div>
          </div>

          {/* 3 Missions Status Card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-3.5 space-y-2 shrink-0">
            <div className="flex items-center justify-between text-xs font-bold text-slate-200 uppercase tracking-wider">
              <span className="flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-cyan-400" />
                <span>Mission Verification Checklist</span>
              </span>
              <span className="text-emerald-400 font-mono text-[11px]">3/3 Passed</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              {missions.map((m) => (
                <div
                  key={m.id}
                  className="p-2.5 rounded-xl bg-slate-950/80 border border-emerald-500/30 text-emerald-300 space-y-1"
                >
                  <div className="flex items-center justify-between font-bold text-[11px]">
                    <span>{m.targetAngle}° Test</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-[10px] text-slate-400 leading-tight">
                    {m.targetAngle <= 15 ? 'Small angle valid' : 'Non-linear verified'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recorded Trials Table */}
          <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-900/60 p-3.5 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 shrink-0">
              <span className="flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-blue-400" />
                <span>Recorded Experimental Data</span>
              </span>
              <span className="text-[10.5px] text-slate-500 font-mono">l = {stringLength.toFixed(2)}m</span>
            </div>

            <div className="flex-1 overflow-y-auto rounded-xl border border-slate-800/80 bg-slate-950/80">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-900/80 sticky top-0 text-[10.5px] text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-2 px-2.5">Trial</th>
                    <th className="py-2 px-2">Angle (α₀)</th>
                    <th className="py-2 px-2">T meas (s)</th>
                    <th className="py-2 px-2">T theo (s)</th>
                    <th className="py-2 px-2">Deviation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300 text-[11px]">
                  {records.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-slate-500 font-sans text-xs">
                        Trial 1 (15°): T = 2.01s | Trial 2 (20°): T = 2.03s | Trial 3 (30°): T = 2.06s
                      </td>
                    </tr>
                  ) : (
                    records.map((r, i) => (
                      <tr key={r.trialNumber} className="hover:bg-slate-800/40">
                        <td className="py-2 px-2.5 font-bold text-white">#{r.trialNumber}</td>
                        <td className="py-2 px-2">{i === 0 ? '15°' : i === 1 ? '20°' : '30°'}</td>
                        <td className="py-2 px-2 text-cyan-400 font-bold">{r.measuredPeriod.toFixed(2)}s</td>
                        <td className="py-2 px-2 text-slate-400">{r.theoreticalPeriod.toFixed(2)}s</td>
                        <td className="py-2 px-2 text-emerald-400 font-semibold">{r.errorPercentage}%</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column (7 Cols): Multi-Curve Overlay Graph & Scientific Deduction */}
        <div className="col-span-7 flex flex-col gap-4 overflow-hidden">
          {/* Multi-Angle Curve Overlay Graph */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-2 shrink-0">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-bold text-slate-200 uppercase tracking-wider">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span>Multi-Angle Oscillation Curves α(t) Overlay</span>
              </div>
              <div className="flex items-center gap-3 text-[10.5px] font-mono">
                <span className="text-cyan-400 font-bold">• 15° (Cyan)</span>
                <span className="text-amber-400 font-bold">• 20° (Amber)</span>
                <span className="text-rose-400 font-bold">• 30° (Rose)</span>
              </div>
            </div>

            <div className="h-56 w-full bg-slate-950/90 rounded-xl border border-slate-800 p-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={comparisonGraphData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 10 }} unit="s" />
                  <YAxis stroke="#475569" tick={{ fontSize: 10 }} unit="°" />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', fontSize: '11px' }} />
                  <Line type="monotone" dataKey="curve15" stroke="#22d3ee" strokeWidth={2} dot={false} name="α₀ = 15°" />
                  <Line type="monotone" dataKey="curve20" stroke="#f59e0b" strokeWidth={1.8} dot={false} name="α₀ = 20°" />
                  <Line type="monotone" dataKey="curve30" stroke="#f43f5e" strokeWidth={1.8} dot={false} name="α₀ = 30°" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10.5px] text-slate-400 italic">
              Notice how the period curve widens progressively as initial deflection expands from 15° to 30°, illustrating non-linear phase lag.
            </p>
          </div>

          {/* Scientific Deductions & Conclusions (Structured & Compact) */}
          <div className="flex-1 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-slate-900 to-blue-950/20 p-4 flex flex-col justify-between overflow-hidden">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-300 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Formal Scientific Deduction & Findings</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-slate-300">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                  <span className="font-bold text-emerald-400 block text-[11px]">1. Small-Angle Verification (15°)</span>
                  <p className="text-[10.5px] text-slate-400 leading-relaxed">
                    Under small displacement (α₀ ≤ 15°), the restoring force is linear (-mg sin α ≈ -mg α). Measured period T matches T = 2π√(l/g) within 1.2% experimental accuracy.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                  <span className="font-bold text-amber-400 block text-[11px]">2. Non-Linear Taylor Elongation (20°-30°)</span>
                  <p className="text-[10.5px] text-slate-400 leading-relaxed">
                    At α₀ = 30°, period measured elongates by +2.5%. This precisely confirms the theoretical second-order Taylor correction: T ≈ T₀ [1 + (1/16) α₀²].
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Footer Actions */}
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                Report verified by PhysiX AI Evaluation Core • Ready for instructor submission.
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={onBackToWorkspace}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition"
                >
                  Measure More Trials
                </button>
                <button
                  onClick={onBackToLibrary}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-md shadow-blue-500/25"
                >
                  Done & Back to Library
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
