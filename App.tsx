
import React, { useState, useEffect } from 'react';
import { Language, User, Game, GameCategory } from './types';
import { translations } from './translations';
import Navigation from './components/Navigation';
import Home from './views/Home';
import GameCard from './components/GameCard';
import SlotMachine from './components/SlotMachine';
import MegaFortuneWheel from './components/MegaFortuneWheel';
import CrashGame from './components/CrashGame';
import { MOCK_GAMES } from './constants';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.EN);
  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  
  const [user, setUser] = useState<User | null>({
    id: 'user_1',
    username: 'VIP_Player',
    email: 'gold@joyvegas.com',
    balance: {
      gold: 25000,
      silver: 5000,
      xp: 2400
    },
    level: 'Diamond',
    avatar: 'https://i.pravatar.cc/150?u=vip',
    joinedAt: new Date().toISOString()
  });

  const t = translations[lang === Language.AR ? 'ar' : 'en'];
  const isRTL = lang === Language.AR;

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRTL]);

  const handlePlayGame = (game: Game) => {
    setSelectedGame(game);
    setCurrentView('game-view');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateBalance = (amount: number) => {
    if (!user) return;
    setUser(prev => prev ? {
      ...prev,
      balance: {
        ...prev.balance,
        gold: Math.max(0, prev.balance.gold + amount)
      }
    } : null);

    if (amount > 0) {
      // Small visual feedback logic could go here
    }
  };

  const renderGameModule = () => {
    if (!selectedGame) return null;

    // Use specific components based on IDs or Categories
    if (selectedGame.id === '1' || selectedGame.id === '6') {
      return (
        <SlotMachine 
          balance={user?.balance.gold || 0}
          onSpin={() => updateBalance(-100)}
          onWin={(amt) => updateBalance(amt)}
        />
      );
    }
    
    if (selectedGame.id === '8') {
      return (
        <MegaFortuneWheel 
          balance={user?.balance.gold || 0}
          bet={500}
          onWin={(amt) => updateBalance(amt)}
        />
      );
    }

    if (selectedGame.id === '5') {
        return (
            <CrashGame 
                balance={user?.balance.gold || 0}
                onWin={(amt) => updateBalance(amt)}
            />
        );
    }

    return (
      <div className="text-center p-10">
        <i className="fas fa-tools text-6xl text-slate-700 mb-6"></i>
        <h3 className="text-2xl font-bold text-slate-400">Game Integration Pending</h3>
        <p className="text-slate-500 mt-2">The full version of {selectedGame.name} is coming in the next update!</p>
        <button 
          onClick={() => setCurrentView('lobby')}
          className="mt-8 bg-yellow-500 text-slate-950 px-8 py-3 rounded-full font-bold hover:brightness-110 transition-all"
        >
          Back to Lobby
        </button>
      </div>
    );
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <Home lang={lang} onPlay={handlePlayGame} onNavigate={setCurrentView} />;
      
      case 'lobby':
        return (
          <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
              <h2 className="text-5xl font-black text-white neon-text-purple">Premium Lobby</h2>
              <div className="relative w-full max-w-md">
                <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-slate-500"></i>
                <input 
                  type="text" 
                  placeholder={t.searchPlaceholder}
                  className="w-full bg-slate-900/50 backdrop-blur border border-slate-700 rounded-2xl py-4 pl-14 pr-6 text-slate-200 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all"
                />
              </div>
            </div>
            
            <div className="flex gap-4 mb-10 overflow-x-auto pb-4 no-scrollbar">
              {['All Games', 'High Roller Slots', 'VIP Cards', 'Interactive Tables', 'Jackpots'].map(cat => (
                <button 
                  key={cat}
                  className="whitespace-nowrap px-8 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-yellow-500 hover:border-yellow-500/50 transition-all font-bold text-sm shadow-lg"
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {MOCK_GAMES.map(game => (
                <GameCard key={game.id} game={game} lang={lang} onPlay={handlePlayGame} />
              ))}
            </div>
          </div>
        );

      case 'game-view':
        if (!selectedGame) return null;
        return (
          <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-6 mb-10">
              <button 
                onClick={() => setCurrentView('lobby')}
                className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-yellow-500 hover:border-yellow-500 transition-all shadow-xl"
              >
                <i className={`fas ${isRTL ? 'fa-arrow-right' : 'fa-arrow-left'} text-xl`}></i>
              </button>
              <div>
                <h2 className="text-4xl font-black text-white drop-shadow-lg">{selectedGame.name}</h2>
                <div className="flex items-center gap-2 text-yellow-500 text-xs font-bold uppercase tracking-widest mt-1">
                    <i className="fas fa-star"></i> {selectedGame.category} • VIP Access
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3 space-y-8">
                <div className="aspect-video bg-slate-950 rounded-[2.5rem] flex items-center justify-center overflow-hidden border-8 border-slate-900 shadow-[0_0_100px_rgba(0,0,0,0.8)] relative shimmer">
                   {renderGameModule()}
                </div>
                
                <div className="glass-panel rounded-3xl p-10 border-slate-800/50 shadow-2xl">
                  <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tight flex items-center gap-3">
                     <i className="fas fa-info-circle text-yellow-500"></i> Rules & Gameplay
                  </h3>
                  <p className="text-slate-400 text-lg leading-relaxed mb-6">
                    {selectedGame.description}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                     {[
                       { label: 'RTP', val: '97.2%' },
                       { label: 'Volatility', val: 'High' },
                       { label: 'Max Win', val: '5,000x' },
                       { label: 'Bet Type', val: 'Virtual Gold' }
                     ].map(item => (
                       <div key={item.label} className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800">
                          <div className="text-[10px] text-slate-500 uppercase font-black mb-1">{item.label}</div>
                          <div className="text-white font-bold">{item.val}</div>
                       </div>
                     ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="glass-panel rounded-3xl p-8 border-emerald-500/20 shadow-2xl">
                  <h3 className="text-xl font-black text-white mb-6 uppercase tracking-tight border-b border-slate-800 pb-4">Live Winners</h3>
                  <div className="space-y-6">
                    {[
                      { user: 'GoldDigger', amount: 12400, color: 'text-yellow-500' },
                      { user: 'SlotQueen', amount: 45000, color: 'text-fuchsia-500' },
                      { user: 'VIP_Boss', amount: 8200, color: 'text-blue-500' },
                      { user: 'LadyLuck', amount: 3100, color: 'text-emerald-500' },
                    ].map((win, i) => (
                      <div key={i} className="flex items-center justify-between group cursor-default">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-sm border border-slate-700 group-hover:border-yellow-500/50 transition-all">
                            <i className="fas fa-user-ninja"></i>
                          </div>
                          <span className="text-slate-200 font-bold text-sm">{win.user}</span>
                        </div>
                        <span className={`${win.color} font-black text-sm`}>+{win.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-500/10 to-orange-600/10 rounded-3xl p-8 border border-yellow-500/30 shadow-2xl relative overflow-hidden group">
                  <div className="absolute -right-4 -bottom-4 text-7xl text-yellow-500/10 rotate-12 group-hover:scale-110 transition-transform">
                      <i className="fas fa-gem"></i>
                  </div>
                  <h3 className="text-xl font-black text-white mb-3 uppercase">VIP Support</h3>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">Dedicated account manager available 24/7 for our premium members.</p>
                  <button className="w-full bg-yellow-500 text-slate-950 font-black py-4 rounded-2xl transition-all hover:bg-yellow-400 shadow-xl shadow-yellow-500/10">
                    Contact Agent
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'leaderboard':
        return (
          <div className="pt-28 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-6xl font-black text-white mb-4 neon-text-purple">Hall of Fame</h2>
                <p className="text-slate-400 text-lg">Top earners of the week in JoyVegas Prestige.</p>
            </div>
            
            <div className="glass-panel rounded-[2.5rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.4)] border-slate-800">
              <div className="grid grid-cols-12 gap-4 p-8 bg-slate-900/50 text-slate-500 text-xs font-black uppercase tracking-widest border-b border-slate-800">
                <div className="col-span-1">Rank</div>
                <div className="col-span-6">Distinguished Player</div>
                <div className="col-span-2 text-center">Status</div>
                <div className="col-span-3 text-right">Fortune</div>
              </div>
              {[
                { rank: 1, user: 'SultanOfSlots', level: 99, balance: 25800000, avatar: 'https://i.pravatar.cc/150?u=1' },
                { rank: 2, user: 'CasinoLady', level: 85, balance: 14200000, avatar: 'https://i.pravatar.cc/150?u=2' },
                { rank: 3, user: 'PokerPrince', level: 72, balance: 9100000, avatar: 'https://i.pravatar.cc/150?u=3' },
                { rank: 4, user: 'JackpotJack', level: 68, balance: 5200000, avatar: 'https://i.pravatar.cc/150?u=4' },
                { rank: 5, user: 'VIP_Player', level: 24, balance: 25000, avatar: 'https://i.pravatar.cc/150?u=vip' },
              ].map((row, i) => (
                <div 
                  key={i} 
                  className={`grid grid-cols-12 gap-4 p-8 items-center border-b border-slate-800/50 last:border-0 hover:bg-slate-800/20 transition-all ${row.user === 'VIP_Player' ? 'bg-yellow-500/5' : ''}`}
                >
                  <div className={`col-span-1 font-black text-xl ${row.rank === 1 ? 'text-yellow-500' : row.rank === 2 ? 'text-slate-400' : row.rank === 3 ? 'text-amber-700' : 'text-slate-600'}`}>
                    #{row.rank}
                  </div>
                  <div className="col-span-6 flex items-center gap-5">
                    <img src={row.avatar} className={`w-12 h-12 rounded-2xl border-2 ${row.rank === 1 ? 'border-yellow-500' : 'border-slate-700'} p-0.5 shadow-lg`} alt="" />
                    <span className="text-white font-black text-lg">{row.user}</span>
                  </div>
                  <div className="col-span-2 text-center">
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${row.rank === 1 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-slate-800 text-slate-400'}`}>
                        {row.rank === 1 ? 'Grand Master' : 'Elite Player'}
                    </span>
                  </div>
                  <div className="col-span-3 text-right text-2xl font-black text-yellow-500 tracking-tight">
                    {row.balance.toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return <Home lang={lang} onPlay={handlePlayGame} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col bg-[#020617] transition-all duration-700 ${isRTL ? 'rtl' : ''}`}>
      <Navigation 
        lang={lang} 
        setLang={setLang} 
        user={user} 
        onNavigate={setCurrentView} 
        currentView={currentView}
      />

      <main className="flex-grow">
        {renderContent()}
      </main>

      <footer className="bg-slate-950 pt-32 pb-16 border-t border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center shadow-2xl">
                  <i className="fas fa-crown text-slate-950 text-2xl"></i>
                </div>
                <span className="text-3xl font-black text-white tracking-tighter">JoyVegas <span className="text-yellow-500">PRESTIGE</span></span>
              </div>
              <p className="text-slate-500 max-w-sm mb-10 leading-relaxed text-lg">
                Setting the gold standard for virtual gaming. Experience the luxury of a private club from the comfort of your screen.
              </p>
              <div className="flex gap-6">
                {['facebook-f', 'twitter', 'instagram', 'discord'].map(icon => (
                    <a key={icon} href="#" className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-500 hover:text-yellow-500 hover:border-yellow-500 border border-slate-800 transition-all">
                        <i className={`fab fa-${icon} text-lg`}></i>
                    </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-black mb-8 uppercase tracking-widest text-xs border-l-2 border-yellow-500 pl-4">Discover</h4>
              <ul className="space-y-4 text-slate-500 font-bold">
                <li><a href="#" onClick={() => setCurrentView('lobby')} className="hover:text-yellow-500 transition-all">Slot Machines</a></li>
                <li><a href="#" onClick={() => setCurrentView('lobby')} className="hover:text-yellow-500 transition-all">Elite Poker</a></li>
                <li><a href="#" onClick={() => setCurrentView('lobby')} className="hover:text-yellow-500 transition-all">Blackjack VIP</a></li>
                <li><a href="#" onClick={() => setCurrentView('leaderboard')} className="hover:text-yellow-500 transition-all">Leaderboards</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-black mb-8 uppercase tracking-widest text-xs border-l-2 border-yellow-500 pl-4">Support</h4>
              <ul className="space-y-4 text-slate-500 font-bold">
                <li><a href="#" className="hover:text-yellow-500 transition-all">Concierge Desk</a></li>
                <li><a href="#" className="hover:text-yellow-500 transition-all">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-yellow-500 transition-all">Terms of Service</a></li>
                <li><a href="#" className="hover:text-yellow-500 transition-all">Affiliates</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-8">
              <p className="text-slate-600 font-medium">
                &copy; 2024 JoyVegas International. An Elite Entertainment Entity.
              </p>
              <div className="px-8 py-3 rounded-2xl border border-red-500/20 bg-red-500/5 text-red-500/60 text-xs font-black uppercase tracking-widest">
                <i className="fas fa-shield-alt mr-3"></i>
                {t.responsibleGaming}
              </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
