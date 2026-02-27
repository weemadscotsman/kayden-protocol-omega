
import React from 'react';
import { ContainmentLevel } from '../types';

interface HeaderProps {
  status: ContainmentLevel;
}

const Header: React.FC<HeaderProps> = ({ status }) => {
  const getStatusColor = () => {
    switch (status) {
      case ContainmentLevel.STABLE: return 'text-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]';
      case ContainmentLevel.BREACH: return 'text-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)] animate-pulse';
      case ContainmentLevel.OMEGA: return 'text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.7)] animate-bounce';
      case ContainmentLevel.REBIRTH: return 'text-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]';
      default: return 'text-gray-500';
    }
  };

  return (
    <header className="border-b border-yellow-500/30 bg-black/80 backdrop-blur-md p-4 sticky top-0 z-50 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 border-2 border-yellow-500 flex items-center justify-center font-orbitron font-black text-xl text-yellow-500 bg-yellow-900/20">
          Ω
        </div>
        <div>
          <h1 className="font-orbitron font-bold text-lg md:text-2xl tracking-tighter text-yellow-500">
            KAYDEN PROTOCOL <span className="text-xs align-top bg-yellow-500 text-black px-1">OMEGA</span>
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-yellow-500/60 font-bold">Dad-Grade Goblin Containment v5.0</p>
        </div>
      </div>

      <div className="text-right">
        <div className={`font-orbitron text-xs md:text-sm font-bold uppercase ${getStatusColor()}`}>
          SYSTEM STATUS: {status}
        </div>
        <div className="text-[10px] text-gray-500 font-mono">
          SECURE_NODE_07 // {new Date().toLocaleTimeString()}
        </div>
      </div>
    </header>
  );
};

export default Header;
