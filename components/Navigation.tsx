
import React from 'react';
import { Language, User } from '../types';
import { translations } from '../translations';
import LanguageSelector from './LanguageSelector';

interface NavigationProps {
  lang: Language;
  setLang: (lang: Language) => void;
  user: User | null;
  onNavigate: (view: string) => void;
  currentView: string;
}

const Navigation: React.FC<NavigationProps> = ({ lang, setLang, user, onNavigate, currentView }) => {
  const t = translations[lang === Language.AR ? 'ar' : 'en'];
  const isRTL = lang === Language.AR;

  return (
    <nav className={`fixed top-0 w-full z-50 glass-panel border-b border-slate-800 ${isRTL ? 'rtl' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <div 
              className="flex-shrink-0 cursor-pointer flex items-center gap-2" 
              onClick={() => onNavigate('home')}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-lg flex items-center justify-center neon-glow">
                <i className="fas fa-gamepad text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                JoyVegas
              </span>
            </div>
            
            <div className="hidden md:block ml-10">
              <div className={`flex items-baseline ${isRTL ? 'space-x-reverse space-x-8' : 'space-x-8'}`}>
                <button 
                  onClick={() => onNavigate('home')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === 'home' ? 'text-violet-400' : 'text-slate-300 hover:text-white'}`}
                >
                  {t.home}
                </button>
                <button 
                  onClick={() => onNavigate('lobby')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === 'lobby' ? 'text-violet-400' : 'text-slate-300 hover:text-white'}`}
                >
                  {t.games}
                </button>
                <button 
                  onClick={() => onNavigate('promotions')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === 'promotions' ? 'text-violet-400' : 'text-slate-300 hover:text-white'}`}
                >
                  {t.promotions}
                </button>
                <button 
                  onClick={() => onNavigate('leaderboard')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentView === 'leaderboard' ? 'text-violet-400' : 'text-slate-300 hover:text-white'}`}
                >
                  {t.leaderboard}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <LanguageSelector currentLang={lang} onLanguageChange={setLang} />
            
            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex flex-col items-end">
                  <div className="flex items-center gap-2 text-yellow-500 font-bold">
                    <i className="fas fa-coins"></i>
                    <span>{user.balance.gold.toLocaleString()}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Level {user.level}</div>
                </div>
                <div 
                  className="w-10 h-10 rounded-full border-2 border-violet-500 p-0.5 cursor-pointer"
                  onClick={() => onNavigate('profile')}
                >
                  <img src={user.avatar} alt="Profile" className="w-full h-full rounded-full object-cover" />
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button className="text-slate-300 hover:text-white text-sm font-medium px-4 py-2 transition-colors">
                  {t.login}
                </button>
                <button className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold px-5 py-2 rounded-full transition-all neon-glow">
                  {t.register}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
