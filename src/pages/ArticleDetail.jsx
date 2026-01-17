import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { articles } from '../data/articleData';

const ArticleDetail = () => {
    const { id } = useParams();
    const { language } = useLanguage();

    // Find article
    const article = articles.find(a => a.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!article) return <div className="min-h-screen grid place-items-center bg-[#0B1120] text-slate-400">Article not found</div>;

    return (
        <article className="min-h-screen bg-[#0B1120] text-slate-300 pb-20">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 w-full bg-[#0B1120]/90 backdrop-blur-md border-b border-white/5 p-4 z-50">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-bold uppercase tracking-wider">
                        <FaArrowLeft />
                        {language === 'en' ? 'Back to Home' : 'Kembali ke Beranda'}
                    </Link>
                </div>
            </nav>

            {/* Title Header (Text Only, No Image) */}
            <div className="pt-32 pb-12 px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold tracking-[0.2em] mb-6 uppercase">
                        {language === 'en' ? 'In-Depth Article' : 'Artikel Mendalam'}
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 leading-tight">
                        {article.title[language]}
                    </h1>
                    <div className="h-1 w-24 bg-blue-600 mx-auto rounded-full"></div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-3xl mx-auto px-6">
                <div
                    className="prose prose-lg prose-invert prose-headings:font-serif prose-headings:font-bold prose-blue mx-auto text-slate-300 selection:bg-blue-500/30"
                    dangerouslySetInnerHTML={{ __html: article.content[language] }}
                />
            </div>
        </article>
    );
};

export default ArticleDetail;
