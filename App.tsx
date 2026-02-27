
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProtocolList from './components/ProtocolList';
import GoblinScanner from './components/GoblinScanner';
import NarrativeJammer from './components/NarrativeJammer';
import Sanitizer from './components/Sanitizer';
import { ContainmentLevel } from './types';

const App: React.FC = () => {
  const [status, setStatus] = useState<ContainmentLevel>(ContainmentLevel.STABLE);

  // Randomly simulate status changes for atmosphere
  useEffect(() => {
    const interval = setInterval(() => {
      const rand = Math.random();
      if (rand > 0.95) setStatus(ContainmentLevel.OMEGA);
      else if (rand > 0.8) setStatus(ContainmentLevel.BREACH);
      else if (rand > 0.7) setStatus(ContainmentLevel.REBIRTH);
      else setStatus(ContainmentLevel.STABLE);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen pb-24 relative selection:bg-yellow-500 selection:text-black">
      <Header status={status} />
      
      <main className="max-w-7xl mx-auto space-y-12">
        {/* Hero Alert */}
        <section className="px-4 pt-8 text-center space-y-4">
          <div className="inline-block px-4 py-1 border border-yellow-500 text-yellow-500 text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
            Warning: High Chaos Proximity
          </div>
          <h2 className="font-orbitron text-4xl md:text-6xl font-black text-white leading-none tracking-tighter">
            CONTAINMENT IS <span className="text-yellow-500">TEMPORARY</span>
          </h2>
          <p className="max-w-2xl mx-auto text-gray-400 text-sm md:text-base font-medium">
            Deploying Omega-level countermeasures against Kayden-class sprites. 
            Survival through humor is no longer optional. It is mandatory.
          </p>
        </section>

        {/* Core Tools */}
        <GoblinScanner />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4">
          <NarrativeJammer />
          
          <div className="p-6 border border-white/10 bg-white/5 space-y-4">
             <h2 className="font-orbitron font-bold text-xl text-white/80 border-l-4 border-white/40 pl-3">SYSTEM LOGS</h2>
             <div className="space-y-3 font-mono text-[11px]">
               <div className="flex gap-3 text-green-500">
                 <span className="opacity-50">[09:22:11]</span>
                 <span>Perimeter sensors active. Shark baby presence detected in living zone.</span>
               </div>
               <div className="flex gap-3 text-yellow-500">
                 <span className="opacity-50">[09:45:04]</span>
                 <span>Unauthorized matrimony initiated. Financial liability redirected.</span>
               </div>
               <div className="flex gap-3 text-red-500 animate-pulse">
                 <span className="opacity-50">[10:12:55]</span>
                 <span>CRITICAL BREACH: Fingerprint shank successful. Rotating credentials.</span>
               </div>
               <div className="flex gap-3 text-gray-500 italic">
                 <span className="opacity-50">[11:00:00]</span>
                 <span>Sanitization procedure complete. Vibing at 100%.</span>
               </div>
               <div className="flex gap-3 text-blue-400">
                 <span className="opacity-50">[11:15:30]</span>
                 <span>New form detected: 'The Hungry Jester'. Deploying biscuit decoy.</span>
               </div>
             </div>
          </div>
        </div>

        <ProtocolList />

        {/* Footer Lore */}
        <footer className="px-4 py-12 text-center opacity-30 hover:opacity-100 transition-opacity">
           <div className="w-16 h-1 border-t-2 border-yellow-500 mx-auto mb-4"></div>
           <p className="text-[10px] font-bold uppercase tracking-widest text-yellow-500">End Transmission // Omega Protocol // 2024</p>
        </footer>
      </main>

      <Sanitizer />

      {/* Persistent Controls Backdrop */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </div>
  );
};

export default App;
