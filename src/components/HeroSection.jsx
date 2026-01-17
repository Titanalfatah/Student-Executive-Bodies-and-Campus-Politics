import React from 'react';

const HeroSection = () => {
    return (
        <section className="h-screen w-full flex items-center justify-center bg-slate-900 text-white relative overflow-hidden">
            {/* Abstract Academic Background */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-700 via-slate-900 to-black"></div>

            <div className="max-w-5xl mx-auto px-6 text-center z-10 space-y-8">
                <div className="inline-block px-3 py-1 border border-slate-500 rounded text-xs tracking-[0.2em] uppercase text-slate-400 mb-4">
                    Academic Presentation
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight tracking-tight shadow-black drop-shadow-lg">
                    Leadership in <br />
                    <span className="text-primary italic">Campus Institutions</span>
                </h1>

                <div className="h-1 w-24 bg-primary mx-auto my-8"></div>

                <h2 className="text-xl md:text-2xl font-light text-slate-300 max-w-3xl mx-auto leading-relaxed">
                    A Comprehensive Analysis of Student Political Governance, Executive Roles, and Ethical Leadership within the University Framework.
                </h2>

                <div className="pt-12 animate-bounce">
                    <p className="text-xs text-slate-500 uppercase tracking-widest">Scroll to Begin</p>
                    <div className="w-[1px] h-12 bg-slate-500 mx-auto mt-2"></div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
