
import React, { useState } from 'react';
import { OMEGA_PROTOCOLS } from '../constants';
import { Protocol } from '../types';

const ProtocolList: React.FC = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="p-4 md:p-6 space-y-4">
      <h2 className="font-orbitron font-bold text-xl text-yellow-500 border-l-4 border-yellow-500 pl-3 mb-6">ACTIVE DIRECTIVES</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {OMEGA_PROTOCOLS.map((p) => (
          <div 
            key={p.id}
            onClick={() => setSelected(selected === p.id ? null : p.id)}
            className={`cursor-pointer transition-all duration-300 border ${selected === p.id ? 'border-yellow-500 bg-yellow-500/10' : 'border-white/10 bg-white/5 hover:border-white/30'} p-4 relative overflow-hidden group`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-yellow-500/50">#0{p.id}</span>
              <div className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_5px_rgba(234,179,8,1)]"></div>
            </div>
            <h3 className="font-bold text-sm md:text-base mb-1 group-hover:text-yellow-400">{p.title}</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-2">{p.objective}</p>
            
            {selected === p.id && (
              <div className="mt-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="border-t border-yellow-500/20 pt-3">
                  <p className="text-xs font-bold text-yellow-500 mb-1 italic">CONDITION:</p>
                  <p className="text-xs text-white/80">{p.condition}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-yellow-500 mb-1 italic">RESPONSE PROCEDURE:</p>
                  <ul className="list-disc list-inside space-y-1">
                    {p.response.map((r, i) => (
                      <li key={i} className="text-xs text-white/80">{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"/></svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProtocolList;
