
import React, { useState } from 'react';

interface MenuProps {
  onStart: () => void;
  onUpgrades: () => void;
  shards: number;
}

const Menu: React.FC<MenuProps> = ({ onStart, onUpgrades, shards }) => {
  const [showCopyAssistant, setShowCopyAssistant] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-sm p-6 text-white h-full relative">
      <div className="mb-12 text-center">
        <div className="relative inline-block">
            <h1 className="text-5xl font-black italic tracking-tighter glow-text text-cyan-400 mb-0 leading-none">
              NEON<br/>DEFENSE
            </h1>
            <div className="absolute -right-4 -top-2 bg-pink-600 text-[8px] font-black px-1.5 py-0.5 rounded rotate-12 shadow-lg">PRO</div>
        </div>
        <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px] mt-4 opacity-80">Evolution Protocol v2.5</p>
      </div>

      <div className="w-full space-y-4">
        <button 
          onClick={onStart}
          className="w-full py-5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl font-black text-xl shadow-lg active:scale-95 transition-all border-b-4 border-blue-800"
        >
          START MISSION
        </button>
        
        <button 
          onClick={onUpgrades}
          className="w-full py-5 bg-slate-800/80 hover:bg-slate-700 rounded-2xl font-bold text-xl border border-slate-600 active:scale-95 transition-all flex items-center justify-center gap-3 backdrop-blur-sm"
        >
          <i className="fas fa-microchip text-pink-500"></i>
          UPGRADES
        </button>

        <button 
          onClick={() => setShowCopyAssistant(!showCopyAssistant)}
          className="w-full py-2 text-slate-500 font-bold text-[10px] uppercase tracking-widest hover:text-cyan-400 transition-colors"
        >
          {showCopyAssistant ? 'CLOSE ASSISTANT' : 'HELP: COPYING FILES'}
        </button>
      </div>

      {showCopyAssistant && (
        <div className="fixed inset-0 z-[100] bg-slate-950 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-black italic text-cyan-400">MOBILE ASSISTANT</h2>
                <button onClick={() => setShowCopyAssistant(false)} className="text-slate-500 text-3xl">&times;</button>
            </div>
            <div className="flex-1 bg-slate-900 rounded-2xl p-5 border border-white/10 overflow-y-auto">
                <p className="text-xs text-slate-300 mb-4">Twój projekt musi składać się z tych plików na GitHubie:</p>
                <div className="space-y-2 text-[10px] font-mono text-cyan-300 bg-black/40 p-3 rounded-lg mb-4">
                    <div>/ index.html</div>
                    <div>/ index.tsx</div>
                    <div>/ types.ts</div>
                    <div>/ constants.ts</div>
                    <div>/ utils/math.ts</div>
                    <div>/ components/App.tsx</div>
                    <div>/ components/Game.tsx</div>
                    <div>/ components/Menu.tsx</div>
                    <div>/ components/Upgrades.tsx</div>
                </div>
                <p className="text-[10px] text-slate-500 italic">
                    Wskazówka: Jeśli nie możesz skopiować kodu przyciskiem, spróbuj zaznaczyć tekst od góry do dołu.
                </p>
            </div>
            <button onClick={() => setShowCopyAssistant(false)} className="mt-4 py-4 bg-slate-800 rounded-xl font-bold">BACK</button>
        </div>
      )}

      <div className="mt-auto mb-10">
          <div className="flex items-center gap-2 bg-slate-900/80 px-6 py-3 rounded-full border border-slate-700 shadow-inner">
            <i className="fas fa-gem text-cyan-400"></i>
            <span className="font-black text-2xl tracking-tight">{shards}</span>
            <span className="text-slate-500 text-[10px] font-black ml-1 uppercase">Shards</span>
          </div>
      </div>
    </div>
  );
};

export default Menu;
