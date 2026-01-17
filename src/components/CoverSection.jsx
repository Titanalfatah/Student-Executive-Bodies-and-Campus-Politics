import React from 'react';
import { FaUniversity, FaChevronRight } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';

const CoverSection = () => {
    const { language } = useLanguage();
    const t = translations[language].cover;

    const scrollToContent = () => {
        const nextSection = document.getElementById('table-of-contents');
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative min-h-screen w-full flex items-center bg-[#0B1120] text-white overflow-hidden">

            {/* Image Background (Right Side) */}
            {/* Image Background (Right Side on Desktop, Full on Mobile) */}
            <div className="absolute top-0 right-0 w-full md:w-1/2 h-full block">
                {/* Mobile Gradient (Bottom-up + Heavy overlay) / Desktop Gradient (Left-to-Right fade) */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120] via-[#0B1120]/80 to-transparent md:bg-gradient-to-l md:from-[#0B1120]/80 md:via-[#0B1120]/50 md:to-[#0B1120] z-20"></div>

                {/* Additional Mobile Overlay for text readability */}
                <div className="absolute inset-0 bg-[#0B1120]/60 md:hidden z-20"></div>

                <img
                    src="/foto.jpeg"
                    alt="Cover Background"
                    className="w-full h-full object-cover object-top z-10 opacity-60 md:opacity-70"
                />

                {/* Decorative Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] z-30 pointer-events-none"></div>
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-20">
                <div className="max-w-3xl">



                    {/* Main Headline */}
                    <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6 md:mb-8">
                        {t.title1} <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-blue-600">
                            {t.title2}
                        </span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-lg md:text-xl text-slate-400 mb-12 leading-relaxed max-w-2xl border-l-4 border-blue-900 pl-6">
                        {t.subtitle}
                    </p>

                    {/* Action Area */}
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                        <button
                            onClick={scrollToContent}
                            className="group flex items-center gap-4 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-sm transition-all shadow-lg shadow-blue-900/50"
                        >
                            <span className="font-semibold tracking-wide">{t.cta}</span>
                            <FaChevronRight className="group-hover:translate-x-1 transition-transform" />
                        </button>

                        {/* Session Info */}
                        <div className="text-sm text-slate-500 flex gap-6">
                            <div>
                                <span className="block text-slate-300 font-bold uppercase text-xs mb-1">{t.session}</span>
                                {t.sessionValue}
                            </div>
                            <div>
                                <span className="block text-slate-300 font-bold uppercase text-xs mb-1">{t.date}</span>
                                {new Date().toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', { month: 'short', year: 'numeric' })}
                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </section>
    );
};

export default CoverSection;
