
import React, { useState } from 'react';

const Sanitizer: React.FC = () => {
  const [purifying, setPurifying] = useState(false);

  const handlePurify = () => {
    setPurifying(true);
    setTimeout(() => setPurifying(false), 1500);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-[60]">
        <button 
          onClick={handlePurify}
          className="w-16 h-16 rounded-full bg-blue-600 border-4 border-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
          title="DECONTAMINATE AREA"
        >
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </button>
      </div>

      {purifying && (
        <div className="fixed inset-0 z-[100] pointer-events-none animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-blue-400/20 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="font-orbitron font-black text-4xl md:text-8xl text-blue-400 opacity-50 select-none animate-pulse">
               PURIFYING AREA...
             </div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className="absolute w-2 h-2 bg-blue-200 rounded-full animate-ping"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`
                }}
              ></div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default Sanitizer;
