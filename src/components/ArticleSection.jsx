import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { articles } from '../data/articleData';
import { FaArrowRight } from 'react-icons/fa';

const ArticleSection = () => {
    const { language } = useLanguage();

    const title = language === 'en' ? "In-Depth Articles" : "Artikel Mendalam";
    const subtitle = language === 'en'
        ? "Explore comprehensive readings on leadership, governance, and political dynamics."
        : "Jelajahi bacaan komprehensif tentang kepemimpinan, tata kelola, dan dinamika politik.";

    return (
        <section className="py-24 px-6 bg-[#0B1120] border-t border-white/5">
            <div className="max-w-6xl mx-auto">
                <div className="mb-12">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
                        {title}
                    </h2>
                    <p className="text-slate-400 max-w-2xl text-lg">
                        {subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {articles.map((article) => (
                        <div key={article.id} className="group bg-slate-800/30 rounded-xl overflow-hidden hover:bg-slate-800/60 transition-all duration-300 border border-white/10 flex flex-col h-full hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/20">
                            {/* No Image Header */}

                            <div className="p-8 flex flex-col flex-grow relative">
                                <span className="absolute top-8 right-8 text-xs font-bold text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full uppercase tracking-wider">
                                    {language === 'en' ? 'Article' : 'Artikel'}
                                </span>

                                <h3 className="text-2xl font-bold font-serif text-slate-100 mb-4 group-hover:text-blue-400 transition-colors pr-12 mt-2">
                                    {article.title[language]}
                                </h3>
                                <div className="h-1 w-12 bg-blue-600/50 mb-6 group-hover:w-24 transition-all duration-300"></div>
                                <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                                    {article.summary[language]}
                                </p>

                                <Link
                                    to={`/article/${article.id}`}
                                    className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 uppercase tracking-wider group-hover:text-blue-400 transition-colors"
                                >
                                    {language === 'en' ? 'Read Now' : 'Baca Sekarang'}
                                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ArticleSection;
