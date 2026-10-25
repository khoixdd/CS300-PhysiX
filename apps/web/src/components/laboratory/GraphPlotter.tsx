import React from 'react';
import { useGuidedExperimentStore } from '../../features/experiments/useGuidedExperimentStore';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Activity } from 'lucide-react';

export const GraphPlotter: React.FC = () => {
  const { graphData, isSwinging } = useGuidedExperimentStore();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 font-bold text-slate-200">
          <Activity className="w-3.5 h-3.5 text-cyan-400" />
          <span>Real-time Angular Displacement α(t)</span>
        </div>
        {isSwinging && (
          <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            STREAMING
          </span>
        )}
      </div>

      <div className="h-44 w-full bg-slate-950/80 rounded-xl border border-slate-800 p-2">
        {graphData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-xs text-slate-500 font-sans">
            Start measurement and release bob to plot oscillation curve.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={graphData} margin={{ top: 5, right: 10, left: -22, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 10 }} unit="s" />
              <YAxis stroke="#475569" tick={{ fontSize: 10 }} unit="°" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  fontSize: '11px',
                }}
              />
              <Line
                type="monotone"
                dataKey="angle"
                stroke="#38bdf8"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
