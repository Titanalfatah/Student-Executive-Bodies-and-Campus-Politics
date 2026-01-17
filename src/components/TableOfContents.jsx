import React from 'react';
import { FaBookOpen, FaUsers, FaGavel, FaHandshake } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/locales';

const TableOfContents = () => {
    const { language } = useLanguage();
    const t = translations[language].toc;

    const icons = [<FaBookOpen />, <FaUsers />, <FaGavel />];

    return (
        <section id="table-of-contents" className="min-h-screen bg-slate-900 text-white py-24 px-6 flex flex-col justify-center">
            <div className="max-w-6xl mx-auto w-full">
                {/* Header */}
                <div className="mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">{t.title}</h2>
                    <div className="h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
                    <p className="mt-6 text-slate-400 max-w-2xl mx-auto text-lg pt-4">
                        {t.subtitle}
                    </p>
                </div>

                {/* Grid Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {t.topics.map((topic, index) => (
                        <Link
                            key={index}
                            to={`/section/${index + 1}`}
                            className="bg-slate-800/50 border border-slate-700 p-8 rounded-lg hover:bg-slate-800 transition-all duration-300 group hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/20 block cursor-pointer"
                        >
                            <div className="text-blue-500 text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                {icons[index]}
                            </div>
                            <h3 className="text-xl font-bold font-serif mb-3 text-slate-100 flex items-center gap-3">
                                <span className="text-slate-500 text-sm font-sans font-normal opacity-50">0{index + 1}</span>
                                {topic.title}
                            </h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-4">
                                {topic.desc}
                            </p>
                            <span className="text-xs font-bold text-blue-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                                {t.viewSlides} &rarr;
                            </span>
                        </Link>
                    ))}
                </div>

                {/* Intro Text Block */}
                <div className="mt-20 bg-white/5 rounded-2xl p-8 md:p-12 border border-white/10">
                    <h3 className="text-2xl font-serif font-bold mb-4">{t.prefaceTitle}</h3>
                    <p className="text-slate-300 leading-loose text-justify md:text-left">
                        {t.prefaceText}
                    </p>
                </div>

            </div>
        </section>
    );
};

export default TableOfContents;
