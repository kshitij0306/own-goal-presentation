
import React from 'react';

interface Props {
  children: React.ReactNode;
  current: number;
  total: number;
  onNext: () => void;
  onPrev: () => void;
}

export const PresentationLayout: React.FC<Props> = ({ children, current, total, onNext, onPrev }) => {
  return (
    <div className="relative h-screen w-screen bg-[#050505] flex flex-col overflow-hidden">
      {/* Blue Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
      
      {/* Header */}
      <header className="flex justify-between items-center p-8 z-10 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-[#ff0000] rounded flex items-center justify-center font-black text-white text-sm tracking-tighter italic">
            OWN GOAL
          </div>
          <span className="text-[10px] font-mono text-gray-500 tracking-[0.3em] uppercase hidden md:block">
            System_Operator_Compare
          </span>
        </div>
        <div className="text-sm font-mono text-gray-500">
          SLIDE {current + 1} / {total}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 z-10 relative flex items-center justify-center">
        {children}
      </main>

      {/* Footer Navigation */}
      <footer className="p-8 z-10 flex justify-between items-center bg-black/50 backdrop-blur-md">
        <div className="flex gap-4 nav-buttons">
          <button 
            onClick={onPrev}
            disabled={current === 0}
            className={`px-6 py-2 rounded-full border border-white/10 text-xs font-bold uppercase tracking-widest transition-all ${current === 0 ? 'opacity-30' : 'hover:bg-white/10'}`}
          >
            Previous
          </button>
        </div>
        
        <div className="flex-1 max-w-md mx-10 h-1 bg-white/5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-all duration-300" 
            style={{ width: `${((current + 1) / total) * 100}%` }}
          />
        </div>

        <button 
          onClick={onNext}
          disabled={current === total - 1}
          className={`px-6 py-2 rounded-full bg-white text-black text-xs font-bold uppercase tracking-widest transition-all nav-buttons ${current === total - 1 ? 'opacity-30' : 'hover:bg-gray-200'}`}
        >
          Next
        </button>
      </footer>
    </div>
  );
};
