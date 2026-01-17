import React from 'react';
import { FaUniversity } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';

const Footer = () => {
    const { language } = useLanguage();
    const t = translations[language].cover; // Uses cover translations for common footer items

    return (
        <footer className="w-full border-t border-white/5 bg-[#0B1120] py-6 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 relative z-50">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3 mb-4 md:mb-0">
                <FaUniversity className="text-xl text-blue-500 flex-shrink-0" />
                <span className="text-center md:text-left leading-tight max-w-[250px] md:max-w-none">{t.university}</span>
            </div>
            <div className="flex items-center gap-4">
                <span>{t.copyright}</span>
                <span className="hidden md:inline text-slate-700">|</span>
                <span className="text-slate-400 font-semibold">{t.credit}</span>
            </div>
        </footer>
    );
};

export default Footer;
