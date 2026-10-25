import React from 'react';
import { useGuidedExperimentStore } from '../../features/experiments/useGuidedExperimentStore';
import { Play, Pause, RotateCcw, Clock, Lock } from 'lucide-react';

export const SimulationControlBar: React.FC = () => {
  const {
    isArmed,
    isRunning,
    isSwinging,
    time,
    isLengthConfirmed,
    armMeasurement,
    pauseSimulation,
    resetTrial,
    showA1Tooltip,
    setShowA1Tooltip,
  } = useGuidedExperimentStore();

  const handleStartOrPause = () => {
    if (!isLengthConfirmed) {
      setShowA1Tooltip(true);
      setTimeout(() => setShowA1Tooltip(false), 4000);
      return;
    }

    if (isRunning) {
      pauseSimulation();
    } else {
      armMeasurement();
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Tooltip A1: Dragging bob before Start Measurement */}
      {showA1Tooltip && (
        <div className="absolute -top-12 bg-blue-600 text-white text-xs font-medium py-1.5 px-3 rounded-lg shadow-xl animate-bounce flex items-center gap-1.5 z-30">
          <span>Please click 'Start Measurement' on the bottom bar before pulling the pendulum!</span>
          <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-blue-600 rotate-45" />
        </div>
      )}

      {/* Control Bar Shell */}
      <div className="flex items-center gap-4 bg-slate-900/95 border border-slate-700/80 rounded-2xl px-6 py-2.5 shadow-2xl backdrop-blur-md z-20">
        {/* Main Action Button */}
        <button
          onClick={handleStartOrPause}
          disabled={!isLengthConfirmed && !isRunning}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md transform active:scale-95 ${
            !isLengthConfirmed && !isRunning
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              : isRunning
              ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
              : isArmed
              ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/20 ring-2 ring-cyan-400/50 animate-pulse'
              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
          }`}
          title={!isLengthConfirmed ? "Please confirm string length first" : ""}
        >
          {!isLengthConfirmed && !isRunning ? (
            <>
              <Lock className="w-4 h-4 text-slate-500" />
              <span>Start Measurement</span>
            </>
          ) : isRunning ? (
            <>
              <Pause className="w-4 h-4 fill-current" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>{isArmed ? 'Armed (Drag Bob)' : 'Start Measurement'}</span>
            </>
          )}
        </button>

        {/* Reset Trial Button */}
        <button
          onClick={resetTrial}
          className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition border border-slate-700/60 active:scale-95 text-xs font-medium"
          title="Reset pendulum to rest position without clearing data table"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Trial</span>
        </button>

        <div className="h-6 w-px bg-slate-800" />

        {/* Stopwatch Timer Display */}
        <div className="flex items-center gap-2 bg-slate-950/90 px-3.5 py-1.5 rounded-lg border border-slate-800 min-w-[130px] justify-center">
          <Clock className={`w-3.5 h-3.5 ${isSwinging ? 'text-cyan-400 animate-spin' : 'text-slate-500'}`} />
          <span className="font-mono text-sm font-bold tracking-wider text-slate-100">
            Time (t): {time.toFixed(2)}s
          </span>
        </div>
      </div>
    </div>
  );
};
