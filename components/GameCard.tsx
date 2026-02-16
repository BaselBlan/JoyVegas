
import React from 'react';
import { Game, Language } from '../types';
import { translations } from '../translations';

interface GameCardProps {
  game: Game;
  lang: Language;
  onPlay: (game: Game) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, lang, onPlay }) => {
  const t = translations[lang === Language.AR ? 'ar' : 'en'];
  const isRTL = lang === Language.AR;

  return (
    <div className={`group relative bg-slate-800 rounded-xl overflow-hidden game-card-hover transition-all duration-300 ${isRTL ? 'rtl text-right' : 'text-left'}`}>
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={game.thumbnail} 
          alt={game.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
        <div className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur px-2 py-1 rounded text-xs font-bold text-yellow-500">
          <i className="fas fa-star mr-1"></i> {game.rating}
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onPlay(game)}
            className="bg-violet-600 text-white px-6 py-2 rounded-full font-bold shadow-xl hover:bg-violet-500 transition-colors"
          >
            {t.playNow}
          </button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-1">{game.name}</h3>
        <p className="text-slate-400 text-xs mb-3 line-clamp-1">{game.category}</p>
        <div className="flex items-center justify-between text-xs">
          <div className="text-slate-400">
            Min: <span className="text-yellow-500 font-semibold">{game.minBet}</span>
          </div>
          <div className="text-slate-400">
            {game.popularity}% {isRTL ? 'شعبية' : 'Popularity'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameCard;
