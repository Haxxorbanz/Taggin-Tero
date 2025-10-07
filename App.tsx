import React, { useState } from 'react';
import Game from './components/Game';
import { Difficulty } from './types';
import { initializeAudio } from './services/audioService';
import { ReplayIcon } from './components/icons/ReplayIcon';

const App: React.FC = () => {
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);

  const selectDifficulty = (level: Difficulty) => {
    // Initialize audio context on the first user gesture.
    initializeAudio(); 
    // Unmount and remount the Game component to ensure a clean state reset
    setDifficulty(null);
    setTimeout(() => setDifficulty(level), 50);
  };

  const replayGame = () => {
    if (difficulty) {
      const currentDifficulty = difficulty;
      setDifficulty(null);
      setTimeout(() => setDifficulty(currentDifficulty), 50);
    }
  };

  return (
    <div className="min-h-screen bg-base-100 font-sans flex flex-col justify-center items-center p-4">
      <main className="container mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
            Taggin'Tero
          </h1>
          <p className="mt-4 text-lg text-text-secondary max-w-3xl mx-auto">
            Try to cross the lines without getting tagged by the defenders!
          </p>
        </header>

        <div className="flex justify-center items-center gap-4 mb-8">
          {(['Easy', 'Medium', 'Hard'] as Difficulty[]).map(level => (
            <button
              key={level}
              onClick={() => selectDifficulty(level)}
              className={`px-6 py-2 text-lg font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-100 focus:ring-brand-primary ${
                difficulty === level
                  ? 'bg-brand-primary text-white shadow-lg'
                  : 'bg-base-200 hover:bg-base-300 text-text-secondary hover:text-text-primary'
              }`}
              aria-pressed={difficulty === level}
            >
              {level}
            </button>
          ))}
        </div>
        
        <div className="relative w-full max-w-[600px] mx-auto">
            {difficulty && (
             <button
              onClick={replayGame}
              className="absolute -top-12 right-0 p-2 rounded-full transition-colors bg-base-200 hover:bg-base-300 text-text-secondary hover:text-text-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-100 focus:ring-brand-primary z-10"
              aria-label="Replay current level"
            >
              <ReplayIcon />
            </button>
          )}

          {difficulty ? (
            <Game key={difficulty} difficulty={difficulty} />
          ) : (
            <div className="text-center text-text-secondary h-[400px] flex items-center justify-center border-4 border-dashed border-base-300 rounded-lg">
              <p className="text-xl">Please select a difficulty level to start.</p>
            </div>
          )}
        </div>
        
        <footer className="text-center mt-12 text-sm text-base-300">
          <p>@encredvx games</p>
        </footer>
      </main>
    </div>
  );
};

export default App;