
import React from 'react';

const Box: React.FC<{ title: string; subtitle?: string; color: string; active?: boolean }> = ({ title, subtitle, color, active }) => (
  <div className={`p-4 rounded border ${color} ${active ? 'bg-blue-600/10' : 'bg-white/5'} flex flex-col items-center justify-center text-center transition-all hover:scale-105 min-w-[140px]`}>
    <span className={`font-black text-[10px] uppercase tracking-tighter ${active ? 'text-blue-500' : 'text-gray-300'}`}>{title}</span>
    {subtitle && <span className="text-[8px] text-gray-500 mt-1 font-mono uppercase">{subtitle}</span>}
  </div>
);

export const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full bg-white/[0.02] p-10 rounded-xl border border-white/10 relative overflow-hidden backdrop-blur-sm">
      <div className="flex items-center justify-between gap-2 relative z-10">
        
        {/* Step 1: Input */}
        <div className="flex flex-col gap-6">
          <div className="text-[8px] font-mono text-gray-600 mb-[-10px]">01_INPUT_STREAM</div>
          <Box title="User Persona" subtitle="Text Vector" color="border-blue-600/30" />
          <Box title="Multi-Cam" subtitle="Omni-Stitch" color="border-white/10" />
        </div>

        <div className="w-12 h-[1px] bg-blue-900/50"></div>

        {/* Step 2: Foundation */}
        <div className="flex flex-col items-center gap-4 px-10 py-8 bg-blue-600/5 rounded-lg border border-blue-600/20">
          <div className="text-[8px] font-mono text-blue-500 mb-[-5px]">02_SEMANTIC_ENGINE</div>
          <div className="px-6 py-2 border-2 border-blue-600 rounded italic font-black text-sm tracking-widest text-white bg-black">
            MARENGO_3.0
          </div>
          <div className="flex gap-2">
             <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping"></div>
             <div className="text-[8px] font-mono text-gray-400">EMBEDDING_SPACE</div>
          </div>
        </div>

        <div className="w-12 h-[1px] bg-blue-900/50"></div>

        {/* Step 3: Agent */}
        <div className="flex flex-col items-center gap-4">
          <div className="text-[8px] font-mono text-gray-600 mb-[-10px]">03_LOGIC_AGENT</div>
          <div className="p-4 rounded-full border border-blue-500/50 bg-black animate-pulse shadow-[0_0_20px_rgba(59,130,246,0.2)]">
            <span className="text-xl">⚙️</span>
          </div>
          <Box title="Director Agent" subtitle="Cosine Sim" color="border-blue-500" active />
        </div>

        <div className="w-12 h-[1px] bg-blue-900/50"></div>

        {/* Step 4: Final Output */}
        <div className="flex flex-col gap-2">
           <div className="text-[8px] font-mono text-gray-600 mb-2">04_PERSON_FEED</div>
           {[11, 2, 5].map(i => (
             <div key={i} className={`px-4 py-2 rounded border flex items-center justify-between gap-4 ${i === 2 ? 'border-blue-600 bg-blue-600/20' : 'border-white/5 opacity-30'}`}>
                <span className="text-[10px] font-mono">CAM_0{i}</span>
                {i === 2 && <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>}
             </div>
           ))}
        </div>

      </div>
      
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{backgroundImage: 'radial-gradient(#3b82f6 0.5px, transparent 0.5px)', backgroundSize: '20px 20px'}}></div>
    </div>
  );
};
