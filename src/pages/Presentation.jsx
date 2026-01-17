import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import ReusableSliderSection from '../components/ReusableSliderSection';
import { section1Data, section2Data, section3Data, section4Data } from '../data/contentData';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';

const Presentation = () => {
    const { id } = useParams();
    const { language } = useLanguage();
    const t = translations[language].nav;

    // Map IDs to Data
    const dataMap = {
        '1': section1Data,
        '2': section2Data,
        '3': section3Data,
        '4': section4Data
    };

    const currentData = dataMap[id];

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!currentData) {
        return <div className="min-h-screen flex items-center justify-center text-white bg-slate-900">Section not found.</div>;
    }

    return (
        <div className="h-screen w-full overflow-hidden bg-[#0B1120]">
            {/* Navigation Bar (Floating) */}
            <nav className="fixed top-0 left-0 w-full p-6 z-50 flex items-center justify-between pointer-events-none">
                <Link to="/" className="pointer-events-auto hidden md:flex items-center gap-3 text-white/50 hover:text-white transition-colors bg-black/20 hover:bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/5">
                    <FaArrowLeft />
                    <span className="text-xs font-bold uppercase tracking-widest">{t.back}</span>
                </Link>
                <div className="text-white/30 text-xs font-bold uppercase tracking-[0.2em] hidden md:block">
                    {currentData.title[language]}
                </div>
            </nav>

            {/* Content Slider - Full Screen */}
            <ReusableSliderSection
                title={currentData.title[language]}
                subtitle={currentData.subtitle[language]}
                slides={currentData.slides}
                language={language}
            />
        </div>
    );
};

export default Presentation;
