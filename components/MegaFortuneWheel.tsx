
import React, { useState, useRef } from 'react';

interface WheelProps {
  onWin: (amount: number) => void;
  balance: number;
  bet: number;
}

const SECTORS = [
  { label: '0', color: '#1e293b', multiplier: 0 },
  { label: '2x', color: '#8b5cf6', multiplier: 2 },
  { label: '0.5x', color: '#475569', multiplier: 0.5 },
  { label: '5x', color: '#ec4899', multiplier: 5 },
  { label: '0', color: '#1e293b', multiplier: 0 },
  { label: '10x', color: '#eab308', multiplier: 10 },
  { label: '1.5x', color: '#6366f1', multiplier: 1.5 },
  { label: 'JACKPOT', color: '#ef4444', multiplier: 50 },
];

const MegaFortuneWheel: React.FC<WheelProps> = ({ onWin, balance, bet }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef<HTMLDivElement>(null);

  const spinWheel = () => {
    if (isSpinning || balance < bet) return;
    
    setIsSpinning(true);
    const extraDegrees = Math.floor(Math.random() * 360) + 1440; // At least 4 full spins
    const newRotation = rotation + extraDegrees;
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const actualDegrees = newRotation % 360;
      const sectorIndex = Math.floor((360 - actualDegrees) / (360 / SECTORS.length)) % SECTORS.length;
      const winMultiplier = SECTORS[sectorIndex].multiplier;
      onWin(bet * winMultiplier);
    }, 4000);
  };

  return (
    <div className="flex flex-col items-center gap-8 p-4">
      <div className="relative w-80 h-80">
        {/* Pointer */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 w-8 h-10 bg-yellow-500 clip-path-polygon-[0%_0%,100%_0%,50%_100%] shadow-lg">
           <i className="fas fa-caret-down text-white text-2xl absolute left-1/2 -translate-x-1/2 top-0"></i>
        </div>
        
        <div 
          ref={wheelRef}
          className="w-full h-full rounded-full border-8 border-slate-800 shadow-2xl relative transition-transform duration-[4000ms] cubic-bezier(0.15, 0, 0.15, 1) overflow-hidden"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {SECTORS.map((sector, i) => (
            <div 
              key={i}
              className="absolute top-0 left-1/2 w-1/2 h-full origin-left flex items-center justify-center"
              style={{ 
                transform: `rotate(${i * (360 / SECTORS.length)}deg)`,
                backgroundColor: sector.color,
                clipPath: 'polygon(0 50%, 100% 0, 100% 100%)'
              }}
            >
              <span className="transform -rotate-90 translate-x-12 font-black text-white text-lg">
                {sector.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={spinWheel}
        disabled={isSpinning || balance < bet}
        className={`px-12 py-4 rounded-full text-xl font-black uppercase shadow-xl transition-all ${
          isSpinning ? 'bg-slate-700 text-slate-500' : 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:scale-105 active:scale-95'
        }`}
      >
        {isSpinning ? 'Good Luck!' : 'Spin for Fortune'}
      </button>
    </div>
  );
};

export default MegaFortuneWheel;
