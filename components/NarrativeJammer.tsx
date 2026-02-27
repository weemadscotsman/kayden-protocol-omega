
import React, { useState } from 'react';
import { generateJammingNarrative } from '../services/geminiService';

const NarrativeJammer: React.FC = () => {
  const [situation, setSituation] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleJam = async () => {
    if (!situation.trim()) return;
    setLoading(true);
    const jamResponse = await generateJammingNarrative(situation);
    setResponse(jamResponse);
    setLoading(false);
  };

  return (
    <section className="p-4 md:p-6">
      <div className="max-w-2xl mx-auto border-2 border-yellow-500 p-1">
        <div className="border border-yellow-500 p-6 space-y-6 bg-black/60 relative overflow-hidden">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
            <h2 className="font-orbitron font-bold text-lg text-yellow-500">NARRATIVE JAMMER</h2>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-yellow-500/60 uppercase tracking-widest">Incoming Scheme Description:</label>
            <textarea 
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              placeholder="e.g. Kayden is declaring himself the baby and immunity from cleaning..."
              className="w-full bg-white/5 border border-white/20 p-3 text-sm focus:border-yellow-500 focus:outline-none h-24 resize-none transition-colors"
            />
          </div>

          <button 
            onClick={handleJam}
            disabled={loading || !situation}
            className="w-full bg-yellow-600 hover:bg-yellow-500 disabled:bg-gray-800 disabled:text-gray-500 text-black py-3 font-bold font-orbitron text-sm transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
          >
            {loading ? 'CALCULATING ABSURDITY...' : 'INITIATE TACTICAL DISTRACTION'}
          </button>

          {response && (
            <div className="mt-6 border-t border-yellow-500/30 pt-4 space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
               <p className="text-[10px] font-bold text-red-500 uppercase">GENERATE RESPONSE (LOGGED):</p>
               <div className="bg-white/5 border border-white/10 p-4 text-sm font-mono text-green-400">
                 {response}
               </div>
               <p className="text-[8px] text-gray-500 uppercase italic">Disclaimer: Efficiency may vary based on goblin sugar levels.</p>
            </div>
          )}

          {/* Background decoration */}
          <div className="absolute -top-10 -right-10 w-32 h-32 border-4 border-yellow-500/5 rotate-45 pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default NarrativeJammer;
