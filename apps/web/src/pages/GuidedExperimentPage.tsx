import React, { useState } from 'react';
import { useGuidedExperimentStore } from '../features/experiments/useGuidedExperimentStore';
import { LaboratoryWorkbench } from '../components/laboratory/LaboratoryWorkbench';
import { SimulationControlBar } from '../components/laboratory/SimulationControlBar';
import { MeasurementTable } from '../components/laboratory/MeasurementTable';
import { GraphPlotter } from '../components/laboratory/GraphPlotter';
import { AIAssistantDrawer } from '../features/ai-assistant/AIAssistantDrawer';
import { 
  ArrowLeft, 
  RotateCcw, 
  Sparkles, 
  CheckCircle2, 
  Lock, 
  Sliders, 
  Activity, 
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  Award,
  Target
} from 'lucide-react';

interface GuidedExperimentPageProps {
  onBackToLibrary: () => void;
  onViewResults: () => void;
}

export const GuidedExperimentPage: React.FC<GuidedExperimentPageProps> = ({
  onBackToLibrary,
  onViewResults,
}) => {
  const {
    stringLength,
    setStringLength,
    isLengthConfirmed,
    confirmStringLength,
    bobMass,
    gravity,
    initialAngle,
    setInitialAngle,
    currentStep,
    completedSteps,
    missions,
    records,
    showA3Toast,
    showA6Modal,
    setShowA6Modal,
    restartExperiment,
  } = useGuidedExperimentStore();

  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const theoreticalPeriod = 2 * Math.PI * Math.sqrt(stringLength / gravity);
  const completedMissionsCount = missions.filter((m) => m.isCompleted).length;
  const isAllMissionsDone = completedMissionsCount >= 3 || records.length >= 3;

  const steps = [
    { num: 1, title: 'Step 1: Set String Length', desc: 'Drag ruler clamp to set length and confirm setup.' },
    { num: 2, title: 'Step 2: Start Measurement', desc: 'Click Start Measurement on the bottom bar to arm the timer.' },
    { num: 3, title: 'Step 3: Pull & Release Bob', desc: 'Click & drag the 3D bob up to 90° and release to swing.' },
    { num: 4, title: 'Step 4: Observe & Pause', desc: 'Observe periodic cycles and click Pause to freeze timer.' },
    { num: 5, title: 'Step 5: Record Trial', desc: 'Click Record Trial to log data and examine percentage error.' },
  ];

  const anglePresets = [15, 20, 30, 45, 60];

  return (
    <div className="h-screen w-screen bg-[#070b14] text-slate-100 flex flex-col overflow-hidden select-none">
      {/* Top Bar */}
      <header className="h-14 border-b border-slate-800 bg-slate-900/90 backdrop-blur px-4 flex items-center justify-between z-30 shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToLibrary}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition border border-slate-700"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Library</span>
          </button>

          <div className="h-4 w-px bg-slate-700 hidden sm:block" />

          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-bold uppercase">
              Grade 10
            </span>
            <span className="text-xs font-bold text-white truncate">
              Experiment: Simple Pendulum
            </span>
          </div>
        </div>

        {/* Right Header Actions */}
        <div className="flex items-center gap-2.5">
          {/* Complete Experiment Button -> Opens Dedicated Full-Screen Results Page */}
          <button
            onClick={onViewResults}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-md ${
              isAllMissionsDone
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-emerald-500/20 animate-pulse'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Complete Lab & Evaluation</span>
            <span className="px-1.5 py-0.2 rounded-full bg-slate-950/40 text-[10px]">
              {completedMissionsCount}/3
            </span>
          </button>

          <button
            onClick={() => setShowA6Modal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-rose-950/40 text-slate-400 hover:text-rose-300 border border-slate-700 hover:border-rose-500/40 text-xs font-medium transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Restart</span>
          </button>

          <button
            onClick={() => setIsAIOpen((prev) => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
              isAIOpen
                ? 'bg-purple-600/30 border-purple-500 text-purple-200'
                : 'bg-slate-800/80 hover:bg-slate-700 border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden sm:inline">AI Assistant</span>
          </button>
        </div>
      </header>

      {/* Workspace Area */}
      <div className="flex-1 flex relative overflow-hidden">
        {/* Left Sidebar: Steps & Missions Checklist */}
        {!isSidebarCollapsed ? (
          <aside className="w-72 bg-slate-900/95 border-r border-slate-800 flex flex-col z-20 backdrop-blur shrink-0">
            <div className="p-3 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Guided Procedure</span>
              <button
                onClick={() => setIsSidebarCollapsed(true)}
                className="p-1 rounded text-slate-400 hover:text-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-4 text-xs">
              {/* Lab Missions Goal Card */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-950 to-blue-950/40 border border-blue-500/30 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-cyan-400" />
                    <span>Lab Missions</span>
                  </span>
                  <span className="text-[11px] font-mono text-cyan-300 font-bold">
                    {completedMissionsCount}/3 Done
                  </span>
                </div>

                <div className="space-y-2">
                  {missions.map((m) => (
                    <div
                      key={m.id}
                      className={`p-2 rounded-xl border transition flex items-start gap-2 ${
                        m.isCompleted
                          ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          m.isCompleted ? 'text-emerald-400' : 'text-slate-600'
                        }`}
                      />
                      <div className="space-y-0.5">
                        <div className="font-semibold text-[11px] text-slate-200">{m.label}</div>
                        <div className="text-[10px] text-slate-400 leading-tight">{m.description}</div>
                        {m.recordedT && (
                          <div className="text-[10px] font-mono text-emerald-400 font-bold">
                            Recorded T = {m.recordedT}s
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Standard Steps */}
              <div className="space-y-2">
                <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider block">
                  Step-by-Step Guide
                </span>
                {steps.map((s) => {
                  const isCompleted = completedSteps.includes(s.num);
                  const isCurrent = currentStep === s.num;
                  const isLocked = !isCompleted && !isCurrent;

                  return (
                    <div
                      key={s.num}
                      className={`p-2.5 rounded-xl border transition ${
                        isCurrent
                          ? 'bg-blue-600/10 border-blue-500/60 shadow-sm ring-1 ring-blue-500/30'
                          : isCompleted
                          ? 'bg-slate-950/40 border-slate-800/80 text-slate-400'
                          : 'bg-slate-950/20 border-slate-800/40 opacity-50'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold mb-1">
                        <span className={isCurrent ? 'text-blue-300' : isCompleted ? 'text-emerald-400' : 'text-slate-500'}>
                          {s.title}
                        </span>
                        {isCompleted ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        ) : isLocked ? (
                          <Lock className="w-3.5 h-3.5 text-slate-600" />
                        ) : null}
                      </div>
                      <p className="text-[10.5px] text-slate-400 leading-relaxed">{s.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        ) : (
          <button
            onClick={() => setIsSidebarCollapsed(false)}
            className="absolute left-2 top-4 z-20 p-2 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-white shadow-lg"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}

        {/* Central 3D Canvas */}
        <main className="flex-1 relative flex flex-col items-center justify-center overflow-hidden">
          <LaboratoryWorkbench />

          {/* Floating Controls at bottom */}
          <div className="absolute bottom-6 z-20">
            <SimulationControlBar />
          </div>

          {/* Toast Notification A3 */}
          {showA3Toast && (
            <div className="absolute top-6 z-30 bg-rose-600/90 text-white text-xs font-semibold py-2 px-4 rounded-xl shadow-2xl animate-fade-in flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              <span>Pendulum is in motion! Please click 'Pause' or 'Reset Trial' if you wish to adjust the initial angle.</span>
            </div>
          )}
        </main>

        {/* Right Sidebar: PARAMETERS ON TOP, ANALYSIS BELOW (No Tab Switching, Scrollable) */}
        <aside className="w-96 bg-slate-900/95 border-l border-slate-800 flex flex-col z-20 backdrop-blur shrink-0 overflow-hidden">
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* SECTION 1: PARAMETERS (TOP) */}
            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-2 font-bold text-slate-200 border-b border-slate-800 pb-2.5">
                <Sliders className="w-4 h-4 text-blue-400" />
                <span className="uppercase tracking-wider">Experiment Parameters</span>
              </div>

              {/* String Length Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="font-semibold text-slate-300">String Length (l)</label>
                  <span className="font-mono text-cyan-400 font-bold">{stringLength.toFixed(2)} m</span>
                </div>
                <input
                  type="range"
                  min="0.3"
                  max="1.8"
                  step="0.05"
                  value={stringLength}
                  onChange={(e) => setStringLength(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>0.30 m</span>
                  <span>1.80 m</span>
                </div>
              </div>

              {/* Confirm Length Action Button */}
              <button
                onClick={confirmStringLength}
                className={`w-full py-2.5 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
                  isLengthConfirmed
                    ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30'
                    : 'bg-blue-600 hover:bg-blue-500 text-white shadow-md'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isLengthConfirmed ? 'Length Confirmed ✓' : 'Confirm Length'}</span>
              </button>

              {/* Target Angle Presets */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-300">Target Angle Presets (α₀):</span>
                  <span className="font-mono text-cyan-300 font-bold">{initialAngle}°</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {anglePresets.map((deg) => (
                    <button
                      key={deg}
                      onClick={() => setInitialAngle(deg)}
                      className={`py-1.5 rounded-lg border text-xs font-mono font-semibold transition ${
                        initialAngle === deg
                          ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold shadow-sm'
                          : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>

              {/* Fixed Specs & Theoretical Prediction */}
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="grid grid-cols-2 gap-2 text-[10.5px] text-slate-400">
                  <div>
                    <span className="text-slate-500 block uppercase text-[9.5px]">Bob Mass (m)</span>
                    <strong className="text-slate-200 font-mono">{(bobMass * 1000).toFixed(0)} g</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block uppercase text-[9.5px]">Gravity (g)</span>
                    <strong className="text-slate-200 font-mono">{gravity.toFixed(2)} m/s²</strong>
                  </div>
                </div>
                <div className="border-t border-slate-800/60 pt-2 flex items-baseline justify-between">
                  <span className="text-slate-400 text-[11px]">Period T = 2π√(l/g):</span>
                  <span className="font-mono text-sm font-bold text-emerald-400">
                    {theoreticalPeriod.toFixed(2)} s
                  </span>
                </div>
              </div>
            </div>

            {/* SECTION 2: REAL-TIME ANALYSIS & DATA (BOTTOM) */}
            <div className="space-y-4 pt-4 border-t border-slate-800/80">
              <div className="flex items-center gap-2 font-bold text-xs text-slate-200 border-b border-slate-800 pb-2.5">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span className="uppercase tracking-wider">Analysis & Measurements</span>
              </div>

              <GraphPlotter />
              <MeasurementTable />
            </div>
          </div>
        </aside>

        {/* AI Assistant Drawer */}
        <AIAssistantDrawer isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
      </div>

      {/* Modal A6: Clear Data & Restart Confirmation */}
      {showA6Modal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-rose-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center gap-2 text-rose-400">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-bold text-white text-base">Clear Data & Restart?</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              This will permanently erase all recorded trial data in the table and reset the experiment to Step 1.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                onClick={() => setShowA6Modal(false)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={restartExperiment}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition"
              >
                Clear & Restart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
