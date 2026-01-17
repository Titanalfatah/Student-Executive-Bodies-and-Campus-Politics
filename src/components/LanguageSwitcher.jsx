import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MdLanguage } from 'react-icons/md';

const LanguageSwitcher = () => {
    const { language, toggleLanguage } = useLanguage();

    return (
        <button
            onClick={toggleLanguage}
            className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full hover:bg-white/20 transition-all shadow-lg group"
        >
            <MdLanguage className="text-xl group-hover:scale-110 transition-transform" />
            <span className="text-sm font-bold tracking-wider uppercase">
                {language === 'en' ? 'EN' : 'ID'}
            </span>
            <span className="w-px h-4 bg-white/20 mx-1"></span>
            <span className="text-xs text-slate-400 group-hover:text-white transition-colors">
                {language === 'en' ? 'Switch to ID' : 'Ganti ke EN'}
            </span>
        </button>
    );
};

export default LanguageSwitcher;
