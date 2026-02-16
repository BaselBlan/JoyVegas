
import React, { useEffect, useState } from 'react';
import { Language, Game } from '../types';
import { translations } from '../translations';
import { MOCK_GAMES } from '../constants';
import GameCard from '../components/GameCard';

interface HomeProps {
  lang: Language;
  onPlay: (game: Game) => void;
  onNavigate: (view: string) => void;
}

const Home: React.FC<HomeProps> = ({ lang, onPlay, onNavigate }) => {
  const t = translations[lang === Language.AR ? 'ar' : 'en'];
  const isRTL = lang === Language.AR;
  const [sparkles, setSparkles] = useState<{id: number, top: string, left: string}[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSparkles(prev => [
        ...prev.slice(-15),
        { id: Date.now(), top: Math.random() * 100 + '%', left: Math.random() * 100 + '%' }
      ]);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`pt-20 bg-slate-950 overflow-hidden ${isRTL ? 'rtl' : ''}`}>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        {/* Glitter Particles */}
        {sparkles.map(s => (
          <div key={s.id} className="sparkle-particle" style={{ top: s.top, left: s.left }}></div>
        ))}
        
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1596743449222-a15fb3e3ec20?q=80&w=2070&auto=format&fit=crop" 
            alt="Luxury Casino" 
            className="w-full h-full object-cover opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent"></div>
          {/* Overlay for "Glamour" figure */}
          <div className={`absolute bottom-0 ${isRTL ? 'left-0' : 'right-0'} w-1/2 h-full hidden lg:flex items-end justify-center pointer-events-none`}>
             <img 
               src="https://www.transparentpng.com/download/women/PzL8Wj-women-hd-images.png" 
               alt="Prestige Figure" 
               className="h-[90%] object-contain drop-shadow-[0_0_30px_rgba(234,179,8,0.4)]"
             />
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`max-w-2xl ${isRTL ? 'text-right' : 'text-left'}`}>
            <div className="inline-block px-4 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-bold uppercase tracking-widest mb-6 animate-pulse">
               ✨ VIP Experience 2024
            </div>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight drop-shadow-2xl">
              {t.heroTitle} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-600">PRESTIGE</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-lg">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onNavigate('lobby')}
                className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-400 hover:to-orange-500 text-slate-950 px-12 py-5 rounded-2xl font-black text-xl transition-all shadow-[0_0_30px_rgba(234,179,8,0.4)] flex items-center justify-center gap-3 transform hover:-translate-y-1"
              >
                <i className="fas fa-crown"></i> {t.playNow}
              </button>
              <button 
                onClick={() => onNavigate('promotions')}
                className="bg-slate-900/80 backdrop-blur hover:bg-slate-800 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all border border-slate-700 shadow-xl"
              >
                {t.promotions}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games Section with Glitter background */}
      <section className="py-24 relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center justify-between mb-16">
            <div>
              <h2 className="text-4xl font-black text-white mb-4 flex items-center gap-3">
                <i className="fas fa-fire text-orange-500"></i> {t.popularGames}
              </h2>
              <div className="h-1.5 w-32 bg-gradient-to-r from-yellow-500 to-transparent rounded-full"></div>
            </div>
            <button 
              onClick={() => onNavigate('lobby')}
              className="px-6 py-2 rounded-full border border-slate-700 text-slate-300 hover:text-white hover:border-yellow-500 transition-all font-bold"
            >
              {t.seeAll}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {MOCK_GAMES.slice(0, 4).map(game => (
              <GameCard key={game.id} game={game} lang={lang} onPlay={onPlay} />
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Promo Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="glass-panel rounded-[2rem] p-12 flex flex-col lg:flex-row items-center gap-12 border-yellow-500/20 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <div className="lg:w-1/2">
                 <img src="https://picsum.photos/seed/lux-reward/800/600" className="rounded-2xl shadow-2xl border-2 border-yellow-500/30" alt="" />
              </div>
              <div className={`lg:w-1/2 ${isRTL ? 'text-right' : 'text-left'}`}>
                 <h2 className="text-4xl font-black text-white mb-6 uppercase tracking-tight">Luxury Daily Rewards</h2>
                 <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                   Join our VIP club today and receive a starter pack of 10,000 Gold Coins. Experience the finest slot machines and table games with high-end graphics and immersive soundscapes.
                 </p>
                 <button className="bg-white text-slate-950 px-10 py-4 rounded-xl font-black text-lg hover:bg-yellow-500 transition-all shadow-xl">
                   {t.register} FREE
                 </button>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
