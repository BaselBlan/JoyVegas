
import React, { useState, useEffect, useCallback } from 'react';

interface SlotMachineProps {
  onWin: (amount: number) => void;
  onSpin: () => void;
  balance: number;
}

const SYMBOLS = ['🍒', '🍋', '🍇', '💎', '7️⃣', '🔔'];

const SlotMachine: React.FC<SlotMachineProps> = ({ onWin, onSpin, balance }) => {
  const [reels, setReels] = useState(['💎', '💎', '💎']);
  const [isSpinning, setIsSpinning] = useState(false);
  const [bet, setBet] = useState(100);

  const spin = () => {
    if (isSpinning || balance < bet) return;
    
    onSpin();
    setIsSpinning(true);
    
    let iterations = 0;
    const interval = setInterval(() => {
      setReels([
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      ]);
      iterations++;
      if (iterations > 20) {
        clearInterval(interval);
        finalizeSpin();
      }
    }, 50);
  };

  const finalizeSpin = () => {
    const result = [
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    ];
    setReels(result);
    setIsSpinning(false);

    // Simple win logic
    if (result[0] === result[1] && result[1] === result[2]) {
      onWin(bet * 10);
    } else if (result[0] === result[1] || result[1] === result[2]) {
      onWin(bet * 2);
    }
  };

  return (
    <div className="bg-slate-900 p-8 rounded-3xl border-4 border-slate-700 shadow-2xl max-w-md w-full mx-auto">
      <div className="flex justify-center gap-4 mb-8">
        {reels.map((symbol, i) => (
          <div key={i} className="w-24 h-32 bg-slate-800 rounded-xl flex items-center justify-center text-5xl shadow-inner border border-slate-700">
            {symbol}
          </div>
        ))}
      </div>
      
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between bg-slate-800 p-4 rounded-xl">
          <div className="text-slate-400 font-bold text-xs uppercase">Your Bet</div>
          <div className="flex items-center gap-4">
            <button onClick={() => setBet(Math.max(10, bet - 10))} className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">-</button>
            <span className="text-xl font-bold text-yellow-500">{bet}</span>
            <button onClick={() => setBet(bet + 10)} className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">+</button>
          </div>
        </div>
        
        <button 
          onClick={spin}
          disabled={isSpinning || balance < bet}
          className={`w-full py-4 rounded-xl text-2xl font-black uppercase tracking-widest transition-all ${
            isSpinning || balance < bet 
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg hover:brightness-110 active:scale-95'
          }`}
        >
          {isSpinning ? 'Spinning...' : 'Spin'}
        </button>
      </div>
    </div>
  );
};

export default SlotMachine;
