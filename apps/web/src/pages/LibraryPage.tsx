import React, { useState } from 'react';
import { GradeLevel, TopicCategory, ExperimentMetadata } from '../features/experiments/types';
import { 
  Atom, 
  Search, 
  Sparkles, 
  Compass, 
  BookOpen, 
  ArrowRight, 
  Star, 
  CheckCircle2, 
  ArrowLeft,
  Heart,
  FileText,
  Boxes,
  Clock,
  Target
} from 'lucide-react';

interface LibraryPageProps {
  onSelectExperiment: (expId: string) => void;
  onEnterOpenLab: () => void;
}

type TabCategory = 'All' | 'My Favorites' | 'Grade 10' | 'Grade 11' | 'Grade 12';

const sampleExperiments: (ExperimentMetadata & {
  isFavorite?: boolean;
  formulaOverview: { formula: string; description: string }[];
  methodologyOverview: string[];
})[] = [
  {
    id: 'pendulum',
    title: 'Investigation of Simple Pendulum Motion',
    gradeLevel: 'Grade 10',
    topic: 'Mechanics',
    shortDescription: 'Examine period dependence on string length, test small-angle (15°) vs large-angle (20°-30°) oscillations.',
    difficulty: 2,
    isFavorite: true,
    learningObjectives: [
      'Investigate period (T) vs string length (l) relationship',
      'Verify small-angle formula T = 2π√(l/g) at α₀ ≤ 15°',
      'Measure non-linear deviation at larger angles (20°, 30°+)',
    ],
    includedApparatus: [
      'Retort Stand & Clamp',
      'Slotted Mass (200g)',
      'Suspension Thread (0.3-1.8m)',
      'Millimeter Scale',
      'Digital Stopwatch',
      'Optical Protractor (0°-90°)',
    ],
    formulaOverview: [
      {
        formula: 'T = 2π √(l / g)',
        description: 'Small-angle formula (α₀ ≤ 15°, sin α ≈ α)',
      },
      {
        formula: 'f = 1 / T = (1 / 2π) √(g / l)',
        description: 'Natural frequency of oscillation (Hz)',
      },
      {
        formula: 'T ≈ 2π √(l / g) [ 1 + (1/16) α₀² ]',
        description: 'Taylor expansion: period elongates at larger angles',
      },
      {
        formula: 'W = ½ m v² + m g l (1 - cos α)',
        description: 'Total mechanical energy conservation',
      },
    ],
    methodologyOverview: [
      'Set thread length l = 1.00m on the graduated stand clamp.',
      'Test small angle 15°, then test larger angles 20° and 30°.',
      'Record trials into table and review final evaluation report.',
    ],
  },
  {
    id: 'free-fall',
    title: 'Free Fall & Gravitational Acceleration',
    gradeLevel: 'Grade 10',
    topic: 'Mechanics',
    shortDescription: 'Measure transit time intervals with dual optical gates to verify constant acceleration g.',
    difficulty: 2,
    isFavorite: false,
    learningObjectives: [
      'Measure vertical free-fall velocity with dual photogates',
      'Plot distance versus squared time (s ~ t²)',
    ],
    includedApparatus: ['Electromagnetic Release', 'Vertical Column', 'Dual Photogates'],
    formulaOverview: [
      { formula: 's = ½ g t²', description: 'Displacement under constant gravity' },
      { formula: 'v = g t', description: 'Instantaneous fall velocity' },
    ],
    methodologyOverview: ['Release sphere from varying heights and record transit times.'],
  },
  {
    id: 'ohms-law',
    title: "Verification of Ohm's Law in DC Circuits",
    gradeLevel: 'Grade 11',
    topic: 'Electricity',
    shortDescription: 'Analyze voltage-current characteristics across precision carbon-film resistors.',
    difficulty: 3,
    isFavorite: true,
    learningObjectives: [
      'Determine the V-I linear relationship (I = U/R)',
      'Measure circuit internal resistance',
    ],
    includedApparatus: ['DC Power Supply', 'Digital Multimeter', 'Resistor Decade Box'],
    formulaOverview: [{ formula: 'I = U / R', description: "Ohm's primary law equation" }],
    methodologyOverview: ['Vary DC input voltage from 1V to 12V and record ammeter readings.'],
  },
  {
    id: 'optics-refraction',
    title: 'Refraction & Total Internal Reflection',
    gradeLevel: 'Grade 11',
    topic: 'Optics',
    shortDescription: 'Trace laser beam paths through semicircular acrylic prisms and find critical angle.',
    difficulty: 2,
    isFavorite: false,
    learningObjectives: [
      "Verify Snell's law of refraction (n₁ sin i = n₂ sin r)",
      'Determine the critical angle for total internal reflection',
    ],
    includedApparatus: ['Laser Diode (650nm)', 'Semicircular Acrylic Block', 'Protractor Stage'],
    formulaOverview: [
      { formula: 'n₁ sin(i) = n₂ sin(r)', description: "Snell's Law of refraction" },
      { formula: 'sin(i_gh) = 1 / n', description: 'Critical angle for total reflection' },
    ],
    methodologyOverview: ['Align beam to prism normal and measure refracted angles from 0° to 90°.'],
  },
];

export const LibraryPage: React.FC<LibraryPageProps> = ({
  onSelectExperiment,
  onEnterOpenLab,
}) => {
  const [activeTab, setActiveTab] = useState<TabCategory>('Grade 10');
  const [selectedTopic, setSelectedTopic] = useState<TopicCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailedExp, setDetailedExp] = useState<typeof sampleExperiments[0] | null>(null);
  const [favorites, setFavorites] = useState<string[]>(['pendulum', 'ohms-law']);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredExperiments = sampleExperiments.filter((exp) => {
    const matchesSearch =
      exp.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTopic = selectedTopic === 'All' || exp.topic === selectedTopic;

    if (activeTab === 'All') return matchesSearch && matchesTopic;
    if (activeTab === 'My Favorites') return favorites.includes(exp.id) && matchesSearch && matchesTopic;
    return exp.gradeLevel === activeTab && matchesSearch && matchesTopic;
  });

  // Dedicated Detailed Overview Page (Screen 1.2) - 100% fits in 1 single screen frame without body scroll!
  if (detailedExp) {
    return (
      <div className="h-screen w-screen bg-[#070b14] text-slate-100 flex flex-col overflow-hidden select-none">
        {/* Compact Header */}
        <header className="h-14 border-b border-slate-800 bg-slate-900/90 backdrop-blur px-5 flex items-center justify-between shrink-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDetailedExp(null)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition border border-slate-700"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Library</span>
            </button>
            <div className="h-4 w-px bg-slate-700" />
            <span className="text-xs font-bold text-white truncate max-w-md">
              {detailedExp.title}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={(e) => toggleFavorite(detailedExp.id, e)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                favorites.includes(detailedExp.id)
                  ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${favorites.includes(detailedExp.id) ? 'fill-current' : ''}`} />
              <span>{favorites.includes(detailedExp.id) ? 'Favorited' : 'Favorite'}</span>
            </button>

            <button
              onClick={() => onSelectExperiment(detailedExp.id)}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs transition shadow-lg shadow-blue-500/25 flex items-center gap-2"
            >
              <span>Launch Guided Laboratory</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* 1-Frame Dashboard Layout (No Body Scrolling, Clean & High Info Density) */}
        <main className="flex-1 p-5 grid grid-cols-12 gap-5 overflow-hidden">
          {/* Left Column (5 Cols): Poster, Metadata, Apparatus */}
          <div className="col-span-5 flex flex-col gap-4 overflow-hidden">
            {/* Visual 3D Simulation Poster Art */}
            <div className="relative h-48 rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950/60 to-slate-900 border border-blue-500/30 p-5 flex flex-col justify-between overflow-hidden shadow-xl shrink-0">
              <div className="flex items-center justify-between z-10">
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40 text-[10px] font-bold uppercase tracking-wider">
                  {detailedExp.gradeLevel} • {detailedExp.topic}
                </span>
                <span className="text-[10.5px] font-mono text-cyan-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  20 Min Lab
                </span>
              </div>

              {/* Graphic Icon Artwork */}
              <div className="flex items-center gap-4 z-10">
                <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center shrink-0">
                  <Atom className="w-9 h-9 text-cyan-400 animate-spin-slow" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-white leading-tight">{detailedExp.title}</h2>
                  <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">{detailedExp.shortDescription}</p>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 font-mono z-10 flex items-center justify-between border-t border-slate-800/60 pt-1.5">
                <span>Standard: GDPT 2018</span>
                <span>Physics Solver: ODE Numerical</span>
              </div>
            </div>

            {/* Required Apparatus Box */}
            <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col overflow-hidden">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider mb-2.5 shrink-0">
                <Boxes className="w-4 h-4 text-cyan-400" />
                <span>Pre-arranged Apparatus</span>
              </div>
              <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 text-xs text-slate-300">
                {detailedExp.includedApparatus.map((app, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span className="truncate">{app}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (7 Cols): Theoretical Formulas, Missions & Objectives */}
          <div className="col-span-7 flex flex-col gap-4 overflow-hidden">
            {/* Theoretical Formulas Matrix */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 space-y-2.5 shrink-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span>Theoretical Formulas & Scientific Laws</span>
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Reference Physics Model</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {detailedExp.formulaOverview.map((f, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl border border-slate-800/80 bg-slate-950/80 space-y-1"
                  >
                    <div className="font-mono text-xs font-bold text-cyan-300">{f.formula}</div>
                    <div className="text-[10.5px] text-slate-400 leading-snug line-clamp-1">{f.description}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Objectives & Lab Missions */}
            <div className="flex-1 grid grid-cols-2 gap-4 overflow-hidden">
              {/* Objectives */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col overflow-hidden">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Learning Objectives</span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-2 pr-1 text-xs text-slate-300">
                  {detailedExp.learningObjectives.map((obj, idx) => (
                    <div key={idx} className="flex items-start gap-2 leading-relaxed">
                      <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold">
                        {idx + 1}
                      </span>
                      <span>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lab Missions */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 flex flex-col overflow-hidden">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 shrink-0">
                  <Target className="w-4 h-4 text-cyan-400" />
                  <span>Lab Practical Tasks</span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-2 pr-1 text-xs text-slate-300">
                  <div className="p-2 rounded-xl bg-slate-950/70 border border-slate-800 space-y-0.5">
                    <div className="font-bold text-white text-[11px]">Task 1: Small Angle 15°</div>
                    <div className="text-[10.5px] text-slate-400">Verify T = 2π√(l/g) with thread length l = 1.00m.</div>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950/70 border border-slate-800 space-y-0.5">
                    <div className="font-bold text-white text-[11px]">Task 2: Transitional Angle 20°</div>
                    <div className="text-[10.5px] text-slate-400">Observe slight period elongation as angle expands.</div>
                  </div>
                  <div className="p-2 rounded-xl bg-slate-950/70 border border-slate-800 space-y-0.5">
                    <div className="font-bold text-white text-[11px]">Task 3: Large Angle 30°+</div>
                    <div className="text-[10.5px] text-slate-400">Test non-linear behavior and complete evaluation.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Launch Banner (Compact) */}
            <div className="p-3.5 rounded-2xl border border-blue-500/40 bg-blue-950/25 flex items-center justify-between shrink-0">
              <div>
                <span className="text-xs font-bold text-white block">Ready to start the experiment?</span>
                <span className="text-[10.5px] text-slate-300">
                  Step-by-step guidance will assist you in collecting and comparing trials.
                </span>
              </div>
              <button
                onClick={() => onSelectExperiment(detailedExp.id)}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs transition shadow-md shadow-blue-500/30 flex items-center gap-1.5 shrink-0"
              >
                <span>Launch Laboratory</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Main Catalog View (Screen 1.1)
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur px-6 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
            <Atom className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg tracking-wider text-white">
              Physi<span className="text-cyan-400">X</span>
            </h1>
            <p className="text-[10px] text-slate-400 -mt-1 font-mono">Virtual Physics Laboratory</p>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="relative w-80 hidden md:block">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search experiments by topic or formula..."
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="text-xs font-semibold text-slate-200">Phy6 Student</div>
            <div className="text-[10px] text-slate-500">CS300 Group 04</div>
          </div>
          <div className="w-8 h-8 rounded-full bg-blue-600/30 border border-blue-500/40 flex items-center justify-center font-bold text-xs text-blue-300">
            P6
          </div>
        </div>
      </header>

      {/* Main Catalog View */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8 space-y-8">
        {/* Open Laboratory Dedicated Hero Portal */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/50 border border-cyan-500/40 p-6 md:p-8 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Free-form Sandbox Studio</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Open Laboratory Playground
            </h2>
            <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
              Step into an unconstrained 3D workbench. Browse apparatus cabinets, assemble custom pendulum or optical assemblies, attach photogates, and visualize real-time energy conservation graphs.
            </p>
          </div>

          <button
            onClick={onEnterOpenLab}
            className="px-6 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs tracking-wider uppercase transition shadow-xl shadow-cyan-500/25 active:scale-95 flex items-center gap-2 whitespace-nowrap"
          >
            <Compass className="w-4 h-4" />
            <span>Enter Open Lab Studio</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>

        {/* Catalog Section */}
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-400" />
                <span>Curriculum Experiment Library</span>
              </h2>
              <p className="text-xs text-slate-400">Select an experiment to view theoretical posters, formulas, and missions</p>
            </div>

            {/* 5 Tabs: All, My Favorites, Grade 10, Grade 11, Grade 12 */}
            <div className="flex items-center gap-1 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 overflow-x-auto self-start">
              {(['All', 'My Favorites', 'Grade 10', 'Grade 11', 'Grade 12'] as TabCategory[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab === 'My Favorites' && <Heart className="w-3.5 h-3.5 text-rose-400 fill-current" />}
                  <span>{tab}</span>
                  {tab === 'My Favorites' && (
                    <span className="px-1.5 py-0.2 rounded-full bg-rose-500/30 text-rose-200 text-[10px]">
                      {favorites.length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Sub Topic Filter Tags */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(['All', 'Mechanics', 'Thermodynamics', 'Optics', 'Electricity'] as TopicCategory[]).map((topic) => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`px-3 py-1 rounded-xl text-xs font-semibold border transition ${
                  selectedTopic === topic
                    ? 'bg-slate-800 text-cyan-300 border-cyan-500/50 shadow-sm'
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          {/* Experiments Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredExperiments.map((exp) => (
              <div
                key={exp.id}
                onClick={() => setDetailedExp(exp)}
                className="rounded-3xl border border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900/90 transition flex flex-col justify-between p-6 group shadow-lg cursor-pointer relative"
              >
                {/* Favorite Heart Button */}
                <button
                  onClick={(e) => toggleFavorite(exp.id, e)}
                  className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-rose-400 transition z-10"
                >
                  <Heart
                    className={`w-4 h-4 ${favorites.includes(exp.id) ? 'fill-rose-500 text-rose-500' : ''}`}
                  />
                </button>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {exp.gradeLevel} • {exp.topic}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition leading-snug">
                    {exp.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {exp.shortDescription}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-800/80 mt-6 flex items-center justify-between">
                  <span className="text-[11px] text-cyan-400 font-mono font-semibold">
                    Interactive 3D Lab
                  </span>
                  <div className="px-4 py-2 rounded-xl bg-blue-600/20 group-hover:bg-blue-600 text-blue-300 group-hover:text-white font-bold text-xs transition border border-blue-500/30 flex items-center gap-1.5">
                    <span>View Poster & Formulas</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
