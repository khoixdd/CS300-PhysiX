import React, { useState } from 'react';
import { LibraryPage } from './pages/LibraryPage';
import { GuidedExperimentPage } from './pages/GuidedExperimentPage';
import { OpenLabPage } from './pages/OpenLabPage';
import { ResultsPage } from './pages/ResultsPage';

type ViewMode = 'library' | 'guided' | 'openlab' | 'results';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('library');
  const [selectedExperimentId, setSelectedExperimentId] = useState<string>('pendulum');

  const handleSelectExperiment = (expId: string) => {
    setSelectedExperimentId(expId);
    setCurrentView('guided');
  };

  const handleEnterOpenLab = () => {
    setCurrentView('openlab');
  };

  const handleBackToLibrary = () => {
    setCurrentView('library');
  };

  const handleViewResults = () => {
    setCurrentView('results');
  };

  const handleBackToWorkspace = () => {
    setCurrentView('guided');
  };

  return (
    <div className="w-screen h-screen overflow-hidden bg-[#070b14]">
      {currentView === 'library' && (
        <LibraryPage
          onSelectExperiment={handleSelectExperiment}
          onEnterOpenLab={handleEnterOpenLab}
        />
      )}

      {currentView === 'guided' && (
        <GuidedExperimentPage
          onBackToLibrary={handleBackToLibrary}
          onViewResults={handleViewResults}
        />
      )}

      {currentView === 'openlab' && (
        <OpenLabPage onBackToLibrary={handleBackToLibrary} />
      )}

      {currentView === 'results' && (
        <ResultsPage
          onBackToWorkspace={handleBackToWorkspace}
          onBackToLibrary={handleBackToLibrary}
        />
      )}
    </div>
  );
};

export default App;
