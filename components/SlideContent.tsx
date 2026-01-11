
import React from 'react';

interface Slide {
  title: string;
  subtitle: string;
  content: string;
  type: string;
}

export const SlideContent: React.FC<{ slide: Slide }> = ({ slide }) => {
  return (
    <div className="max-w-4xl text-center slide-enter w-full">
      <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-blue-400 mb-4">
        {slide.subtitle}
      </h2>
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight leading-[1.1]">
        {slide.type === 'intro' ? (
          <span className="gradient-text">{slide.title}</span>
        ) : slide.title}
      </h1>
      <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-3xl mx-auto mb-8">
        {slide.content}
      </p>

      {/* Feature Breakdown Visual */}
      {slide.type === 'feature' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10 text-left hover:border-blue-500/50 transition-colors group">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="text-xl">👤</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-blue-400">User Persona</h3>
            <p className="text-gray-400 text-sm">Quantifying visual values: Detail, flow, momentum, and immersion levels.</p>
            <div className="mt-4 flex gap-1 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="w-1/3 bg-blue-500"></div>
                <div className="w-1/2 bg-blue-400"></div>
            </div>
          </div>
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10 text-left hover:border-blue-500/50 transition-colors group">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <span className="text-xl">⚽</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-blue-400">Game Understanding</h3>
            <p className="text-gray-400 text-sm">Real-time analysis of multi-view footage to identify key semantic moments.</p>
            <div className="mt-4 flex gap-2">
                <div className="w-4 h-4 rounded-full bg-blue-500/50 animate-pulse"></div>
                <div className="w-4 h-4 rounded-full bg-blue-500/30 animate-pulse delay-75"></div>
                <div className="w-4 h-4 rounded-full bg-blue-500/10 animate-pulse delay-150"></div>
            </div>
          </div>
        </div>
      )}

      {/* Demo Visual Placeholder - Cleaned up to allow for external demo */}
      {slide.type === 'demo' && (
        <div className="mt-12 p-20 rounded-3xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center bg-white/[0.02]">
          <div className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
            <span className="text-4xl text-blue-500">▶</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2 italic">LIVE DEMO READY</h3>
          <p className="text-gray-500 font-mono text-sm uppercase tracking-widest">Awaiting external source trigger...</p>
        </div>
      )}

      {/* Real-time Agent Visual */}
      {slide.type === 'accomplishment' && (
        <div className="mt-12 flex flex-col items-center">
            <div className="flex gap-4 items-center bg-white/5 p-6 rounded-2xl border border-white/10 w-full max-w-2xl">
                <div className="flex-1 flex flex-col gap-2">
                    <div className="h-2 w-full bg-blue-500/20 rounded relative overflow-hidden">
                        <div className="absolute inset-y-0 left-0 bg-blue-500 w-[85%]"></div>
                    </div>
                    <span className="text-[10px] text-left uppercase opacity-50">Similarity: Detail Junkie</span>
                </div>
                <div className="text-2xl text-blue-500">⇄</div>
                <div className="flex-1 flex flex-col gap-2 text-right">
                    <div className="h-2 w-full bg-blue-900/40 rounded relative overflow-hidden">
                        <div className="absolute inset-y-0 right-0 bg-blue-900 w-[40%]"></div>
                    </div>
                    <span className="text-[10px] text-right uppercase opacity-50">Similarity: Flow Seeker</span>
                </div>
            </div>
            <div className="grid grid-cols-4 gap-4 mt-6 w-full max-w-2xl">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className={`h-24 rounded-lg border flex flex-col items-center justify-center gap-2 ${i === 1 ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 opacity-30'}`}>
                        <div className="w-8 h-8 rounded bg-white/10"></div>
                        <span className="text-[10px] font-bold">CAM {i}</span>
                        {i === 1 && <div className="text-[8px] px-2 bg-blue-600 rounded-full text-white font-black">MATCH</div>}
                    </div>
                ))}
            </div>
        </div>
      )}

      {/* Technical Insight Visual */}
      {slide.type === 'lessons' && (
        <div className="mt-12 relative h-48 w-full max-w-2xl mx-auto bg-white/5 rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 border border-dashed border-blue-500/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
                <div className="w-40 h-40 border border-dashed border-blue-500/40 rounded-full animate-[spin_10s_linear_infinite_reverse] absolute"></div>
            </div>
            <div className="relative flex gap-12">
                <div className="flex flex-col items-center gap-2">
                    <div className="w-4 h-4 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                    <span className="text-[10px] font-mono">PERSONA VECTOR</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="w-4 h-4 bg-blue-400 rounded-full shadow-[0_0_15px_rgba(96,165,250,0.5)]"></div>
                    <span className="text-[10px] font-mono">FRAME VECTOR</span>
                </div>
            </div>
            <div className="absolute bottom-4 right-4 text-[10px] font-mono opacity-40">DIM: 1536 (MARENGO)</div>
        </div>
      )}

      {/* Vision Visual */}
      {slide.type === 'vision' && (
        <div className="mt-12 flex justify-around items-center w-full max-w-2xl mx-auto">
            <div className="flex flex-col items-center gap-4">
                <div className="p-4 bg-white/5 rounded-full border border-blue-500/30">
                    <span className="text-2xl">📱</span>
                </div>
                <span className="text-[10px] font-bold">USER BEHAVIOR</span>
            </div>
            <div className="w-12 h-[2px] bg-gradient-to-r from-blue-600 to-blue-400"></div>
            <div className="flex flex-col items-center gap-4">
                <div className="p-4 bg-white/5 rounded-full border border-blue-900/30">
                    <span className="text-2xl">🧠</span>
                </div>
                <span className="text-[10px] font-bold">AI REFINEMENT</span>
            </div>
            <div className="w-12 h-[2px] bg-gradient-to-r from-blue-400 to-white/10"></div>
            <div className="flex flex-col items-center gap-4">
                <div className="p-4 bg-white/5 rounded-full border border-white/10">
                    <span className="text-2xl">📺</span>
                </div>
                <span className="text-[10px] font-bold">CUSTOM FEED</span>
            </div>
        </div>
      )}
    </div>
  );
};
