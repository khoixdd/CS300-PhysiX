import React from 'react';
import { useGuidedExperimentStore } from '../../features/experiments/useGuidedExperimentStore';
import { Table, Download, PlusCircle, ArrowRight, AlertCircle } from 'lucide-react';

export const MeasurementTable: React.FC = () => {
  const {
    records,
    recordTrial,
    nextTrial,
    currentStep,
    showA2Toast,
  } = useGuidedExperimentStore();

  const exportCSV = () => {
    if (records.length === 0) return;
    const headers = "Trial,Length (m),Measured T (s),Theoretical T (s),Error (%)\n";
    const rows = records
      .map((r) => `${r.trialNumber},${r.length},${r.measuredPeriod},${r.theoreticalPeriod},${r.errorPercentage}%`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `PhysiX_Simple_Pendulum_Trials_${Date.now()}.csv`;
    link.click();
  };

  return (
    <div className="space-y-4 text-xs">
      {/* Warning Toast A2 */}
      {showA2Toast && (
        <div className="bg-amber-500/20 border border-amber-500/50 text-amber-200 p-2.5 rounded-lg flex items-start gap-2 animate-pulse">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>Pendulum has not oscillated! Please pull the bob and release it to start measuring.</span>
        </div>
      )}

      {/* Action Buttons Row */}
      <div className="flex items-center gap-2">
        <button
          onClick={recordTrial}
          className={`flex-1 py-2 px-3 rounded-lg font-bold flex items-center justify-center gap-1.5 transition ${
            currentStep >= 4
              ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-md'
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
          }`}
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>Record Trial</span>
        </button>

        {records.length > 0 && (
          <button
            onClick={nextTrial}
            className="py-2 px-3 rounded-lg bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-200 border border-cyan-500/40 font-semibold flex items-center gap-1 transition"
          >
            <span>Next Trial</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Recorded Trials Table */}
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 overflow-hidden">
        <div className="p-2.5 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5 font-bold text-slate-200">
            <Table className="w-3.5 h-3.5 text-cyan-400" />
            <span>Recorded Trials ({records.length})</span>
          </div>

          {records.length > 0 && (
            <button
              onClick={exportCSV}
              className="text-[11px] text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
            >
              <Download className="w-3 h-3" />
              <span>Export CSV Report</span>
            </button>
          )}
        </div>

        <div className="max-h-48 overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-900/60 sticky top-0 text-[10.5px] text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="py-2 px-2.5">Trial</th>
                <th className="py-2 px-2">Length (m)</th>
                <th className="py-2 px-2">T meas (s)</th>
                <th className="py-2 px-2">T theo (s)</th>
                <th className="py-2 px-2">Error</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-[11px] text-slate-300">
              {records.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-5 text-center text-slate-500 font-sans text-xs">
                    No trials recorded yet. Follow the steps to complete Trial 1.
                  </td>
                </tr>
              ) : (
                records.map((r) => (
                  <tr key={r.trialNumber} className="hover:bg-slate-800/40">
                    <td className="py-2 px-2.5 font-bold text-slate-100">#{r.trialNumber}</td>
                    <td className="py-2 px-2">{r.length.toFixed(2)}</td>
                    <td className="py-2 px-2 text-cyan-400 font-semibold">{r.measuredPeriod.toFixed(2)}</td>
                    <td className="py-2 px-2 text-slate-400">{r.theoreticalPeriod.toFixed(2)}</td>
                    <td className="py-2 px-2">
                      <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                        r.errorPercentage < 3
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {r.errorPercentage}%
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
