
import React from 'react';
import { Language } from '../types';

interface LanguageSelectorProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ currentLang, onLanguageChange }) => {
  return (
    <div className="flex items-center space-x-2">
      <select
        value={currentLang}
        onChange={(e) => onLanguageChange(e.target.value as Language)}
        className="bg-slate-800 text-slate-200 text-sm rounded-lg focus:ring-violet-500 focus:border-violet-500 block w-full p-2 outline-none border border-slate-700"
      >
        <option value={Language.EN}>🇺🇸 English</option>
        <option value={Language.AR}>🇸🇦 العربية</option>
        <option value={Language.FR}>🇫🇷 Français</option>
        <option value={Language.TR}>🇹🇷 Türkçe</option>
      </select>
    </div>
  );
};

export default LanguageSelector;
