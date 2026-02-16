
import React, { useState, useEffect, useRef } from 'react';

interface CrashGameProps {
  onWin: (amount: number) => void;
  balance: number;
}

const CrashGame: React.FC<CrashGameProps> = ({ onWin, balance }) => {
  const [multiplier, setMultiplier] = useState(1.0);
  const [isFlying, setIsFlying] = useState(false);
  const [bet, setBet] = useState(100);
  const [hasCashedOut, setHasCashedOut] = useState(false);
  const [crashPoint, setCrashPoint] = useState(0);
  const [status, setStatus] = useState<'idle' | 'flying' | 'crashed'>('idle');
  
  const timerRef = useRef<number | null>(null);

  const startFlight = () => {
    if (balance < bet) return;
    setIsFlying(true);
    setHasCashedOut(false);
    setMultiplier(1.0);
    setStatus('flying');
    
    // Determine crash point randomly but favoring lower numbers
    const point = 1 + (Math.random() * Math.random() * 10);
    setCrashPoint(point);

    timerRef.current = window.setInterval(() => {
      setMultiplier(prev => {
        const next = prev + 0.01 + (prev * 0.005);
        if (next >= point) {
          clearInterval(timerRef.current!);
          setStatus('crashed');
          setIsFlying(false);
          return point;
        }
        return next;
      });
    }, 100);
  };

  const cashOut = () => {
    if (status !== 'flying' || hasCashedOut) return;
    setHasCashedOut(true);
    onWin(Math.floor(bet * multiplier));
  };

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 p-6 w-full max-w-lg">
      <div className="w-full aspect-video bg-slate-950 rounded-2xl relative overflow-hidden border border-slate-800">
        {/* Starfield effect */}
        <div className="absolute inset-0 opacity-20">
            {[...Array(20)].map((_, i) => (
                <div key={i} className="absolute bg-white rounded-full" style={{
                    width: Math.random() * 3,
                    height: Math.random() * 3,
                    top: Math.random() * 100 + '%',
                    left: Math.random() * 100 + '%'
                }}></div>
            ))}
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className={`text-6xl font-black mb-4 transition-colors ${status === 'crashed' ? 'text-red-500 animate-pulse' : 'text-emerald-400'}`}>
                {multiplier.toFixed(2)}x
            </div>
            {status === 'crashed' && <div className="text-2xl font-bold text-red-600 uppercase">Rocket Crashed!</div>}
            {hasCashedOut && status === 'flying' && <div className="text-xl font-bold text-emerald-500">Cashed Out!</div>}
        </div>

        {/* Rocket Icon */}
        <div 
            className="absolute bottom-10 left-10 text-4xl text-orange-500 transition-all duration-100"
            style={{ 
                transform: status === 'flying' ? `translate(${multiplier * 20}px, -${multiplier * 20}px) rotate(-45deg)` : 'none',
                opacity: status === 'crashed' ? 0 : 1
            }}
        >
            <i className="fas fa-rocket"></i>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="bg-slate-800 p-4 rounded-xl flex flex-col gap-2">
            <span className="text-xs text-slate-400 uppercase font-bold">Bet Amount</span>
            <input 
                type="number" 
                value={bet} 
                onChange={(e) => setBet(Number(e.target.value))}
                disabled={isFlying}
                className="bg-transparent text-xl font-bold text-yellow-500 focus:outline-none"
            />
        </div>
        
        {status === 'flying' && !hasCashedOut ? (
            <button 
                onClick={cashOut}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-xl text-xl uppercase shadow-lg shadow-emerald-900/20"
            >
                Cash Out
            </button>
        ) : (
            <button 
                onClick={startFlight}
                disabled={isFlying}
                className="bg-violet-600 hover:bg-violet-500 disabled:bg-slate-700 text-white font-black rounded-xl text-xl uppercase"
            >
                Launch
            </button>
        )}
      </div>
    </div>
  );
};

export default CrashGame;
