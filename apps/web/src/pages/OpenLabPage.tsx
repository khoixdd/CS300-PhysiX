import React from 'react';
import { useOpenLabStore } from '../features/experiments/useOpenLabStore';
import { 
  ArrowLeft, 
  Trash2, 
  RotateCw, 
  Box, 
  Search, 
  Layers, 
  Activity, 
  AlertOctagon, 
  Sliders, 
  Download,
  Plus
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface OpenLabPageProps {
  onBackToLibrary: () => void;
}

const mockMultiGraphData = Array.from({ length: 40 }).map((_, i) => {
  const t = i * 0.1;
  return {
    time: Number(t.toFixed(1)),
    kineticEnergy: Number((0.5 * Math.pow(Math.cos(t * 3), 2) * 1.2).toFixed(2)),
    potentialEnergy: Number((0.5 * Math.pow(Math.sin(t * 3), 2) * 1.2).toFixed(2)),
    totalEnergy: 0.6,
  };
});

const cabinetInventory = [
  { name: 'Retort Stand & Clamp', category: 'Supports' as const, icon: 'Stand' },
  { name: '200g Slotted Bob', category: 'Masses' as const, icon: 'Bob' },
  { name: '500g Heavy Mass', category: 'Masses' as const, icon: 'Weight' },
  { name: 'Photogate Sensor', category: 'Sensors' as const, icon: 'Sensor' },
  { name: 'Optical Bench Rail', category: 'Supports' as const, icon: 'Rail' },
  { name: 'Laser Light Source', category: 'Optics' as const, icon: 'Laser' },
];

export const OpenLabPage: React.FC<OpenLabPageProps> = ({ onBackToLibrary }) => {
  const {
    isCabinetOpen,
    toggleCabinet,
    placedItems,
    selectedItemId,
    addItem,
    removeItem,
    selectItem,
    rotateSelectedItem,
    clearWorkbench,
    photogateVelocity,
    showInvalidConnectionModal,
    dismissInvalidConnection,
    graphChannelY,
    setGraphChannels,
  } = useOpenLabStore();

  const selectedItem = placedItems.find((i) => i.id === selectedItemId);

  return (
    <div className="h-screen w-screen bg-[#070b14] text-slate-100 flex flex-col overflow-hidden select-none">
      {/* Top Bar */}
      <header className="h-14 border-b border-slate-800 bg-slate-900/90 backdrop-blur px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToLibrary}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition border border-slate-700"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Library</span>
          </button>
          <div className="h-4 w-px bg-slate-700" />
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-[10px] font-bold uppercase tracking-wider">
              Sandbox Mode
            </span>
            <span className="text-xs font-bold text-white">Open Laboratory Workspace</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={clearWorkbench}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/40 text-slate-400 hover:text-rose-300 border border-slate-700 text-xs font-medium transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Table</span>
          </button>
        </div>
      </header>

      {/* Main Sandbox Workspace */}
      <div className="flex-1 flex relative overflow-hidden">
        {/* Left Drawer: Apparatus Cabinet */}
        <aside
          className={`bg-slate-900/95 border-r border-slate-800 transition-all duration-300 flex flex-col z-20 backdrop-blur ${
            isCabinetOpen ? 'w-72' : 'w-12'
          }`}
        >
          <div className="p-3 border-b border-slate-800 flex items-center justify-between">
            {isCabinetOpen && (
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <Box className="w-4 h-4 text-cyan-400" />
                <span>Apparatus Cabinet</span>
              </span>
            )}
            <button
              onClick={toggleCabinet}
              className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 mx-auto"
            >
              <Layers className="w-4 h-4" />
            </button>
          </div>

          {isCabinetOpen && (
            <div className="flex-1 overflow-y-auto p-3 space-y-3 text-xs">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search apparatus..."
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500"
                />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">
                  Available Equipment
                </span>
                {cabinetInventory.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => addItem(item)}
                    className="p-2.5 rounded-xl border border-slate-800 bg-slate-950/50 hover:border-cyan-500/50 hover:bg-slate-800/60 transition cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-semibold text-slate-200 group-hover:text-cyan-300 transition">
                        {item.name}
                      </div>
                      <span className="text-[10px] text-slate-500">{item.category}</span>
                    </div>
                    <button className="p-1 rounded-md bg-slate-800 group-hover:bg-cyan-500 group-hover:text-slate-950 text-slate-400 transition">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Central 3D Canvas with Gizmo Controls */}
        <main className="flex-1 relative flex items-center justify-center bg-[#070b14] overflow-hidden">
          {/* Grid Background */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: `
                radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.15) 0%, transparent 80%),
                linear-gradient(to right, #1e293b 1px, transparent 1px),
                linear-gradient(to bottom, #1e293b 1px, transparent 1px)
              `,
              backgroundSize: '100% 100%, 40px 40px, 40px 40px',
            }}
          />

          {/* Workbench Objects Display */}
          <div className="relative w-[600px] h-[480px] border border-slate-800/80 rounded-2xl bg-slate-950/40 p-4">
            <div className="absolute top-3 left-3 text-[11px] text-slate-500 font-mono">
              WORKBENCH SNAP GRID (ACTIVE ITEMS: {placedItems.length})
            </div>

            {/* Placed Items Mock Rendering */}
            {placedItems.map((item) => (
              <div
                key={item.id}
                onClick={() => selectItem(item.id)}
                style={{
                  left: `${item.x}px`,
                  top: `${item.y}px`,
                  transform: `rotate(${item.rotation}deg)`,
                }}
                className={`absolute p-3 rounded-xl border cursor-pointer transition select-none flex items-center gap-2 ${
                  selectedItemId === item.id
                    ? 'border-cyan-400 bg-cyan-950/40 ring-2 ring-cyan-400/30 text-cyan-200'
                    : 'border-slate-700 bg-slate-900/80 text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                <span className="text-xs font-semibold">{item.name}</span>
              </div>
            ))}

            {/* 3D Transform Gizmo Bar when an item is selected */}
            {selectedItem && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-900/90 border border-slate-700 rounded-xl px-4 py-2 shadow-2xl backdrop-blur flex items-center gap-3 text-xs">
                <span className="text-slate-400 font-mono">{selectedItem.name}</span>
                <div className="h-4 w-px bg-slate-700" />
                <button
                  onClick={() => rotateSelectedItem(45)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center gap-1 text-[11px]"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>Rotate 45°</span>
                </button>
                <button
                  onClick={() => removeItem(selectedItem.id)}
                  className="px-2.5 py-1 rounded-lg bg-rose-950/50 hover:bg-rose-900/80 text-rose-300 flex items-center gap-1 text-[11px]"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </main>

        {/* Right Panel: Virtual Sensors & Multi-variable Graph */}
        <aside className="w-80 md:w-96 bg-slate-900/95 border-l border-slate-800 flex flex-col z-20 backdrop-blur p-4 space-y-4">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5 font-bold text-xs text-slate-200">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>Sensors & Multi-variable Analysis</span>
            </div>
          </div>

          {/* Virtual Photogate Readout */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
            <div className="flex justify-between items-center text-[10.5px] text-slate-400 uppercase font-semibold">
              <span>Photogate Sensor #1</span>
              <span className="text-emerald-400 font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                ACTIVE
              </span>
            </div>
            <div className="text-2xl font-mono font-bold text-cyan-400">
              {photogateVelocity.toFixed(2)} <span className="text-xs text-slate-500 font-sans">m/s</span>
            </div>
            <p className="text-[10px] text-slate-500">Measures instantaneous transit velocity through optical beam.</p>
          </div>

          {/* Multi-variable Graph */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Energy Conservation Graph</span>
              <div className="flex items-center gap-1 text-[10.5px]">
                <span className="text-blue-400 font-bold">• Ep</span>
                <span className="text-emerald-400 font-bold">• Ek</span>
              </div>
            </div>

            <div className="h-44 w-full bg-slate-950 rounded-xl border border-slate-800 p-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockMultiGraphData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 9 }} unit="s" />
                  <YAxis stroke="#475569" tick={{ fontSize: 9 }} unit="J" />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', fontSize: '10px' }} />
                  <Line type="monotone" dataKey="kineticEnergy" stroke="#10b981" strokeWidth={1.5} dot={false} />
                  <Line type="monotone" dataKey="potentialEnergy" stroke="#38bdf8" strokeWidth={1.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Export CSV Button */}
          <button
            onClick={() => alert('Exporting Open Lab multi-sensor dataset (CSV)...')}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 border border-slate-700 transition"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Export Multi-Sensor CSV Data</span>
          </button>
        </aside>
      </div>

      {/* Invalid Combination Warning Modal */}
      {showInvalidConnectionModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-amber-500/50 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center gap-2 text-amber-400">
              <AlertOctagon className="w-5 h-5" />
              <h3 className="font-bold text-white text-base">Invalid Connection</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Cannot attach heavy bob directly without a hanging thread or support rod. Please add a string or hook first.
            </p>
            <div className="flex justify-end pt-2">
              <button
                onClick={dismissInvalidConnection}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
