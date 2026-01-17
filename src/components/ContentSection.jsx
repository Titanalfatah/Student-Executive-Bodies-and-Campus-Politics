import React from 'react';

const ContentSection = () => {
    return (
        <section className="min-h-screen flex items-center justify-center py-20 px-6 relative">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Left Side: Text */}
                <div className="space-y-8">
                    <div className="inline-block px-4 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-semibold mb-2">
                        Key Concepts
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                        Redoubling Our <span className="text-secondary">Efforts</span> on Quality
                    </h2>
                    <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
                        <p>
                            In a world where speed often compromises quality, we stand firmly on the side of excellence.
                            Our approach ensures that every pixel serves a purpose and every interaction feels significant.
                        </p>
                        <p>
                            By leveraging component-based architecture, we ensure modularity and reusability,
                            making your presentation not just a visual treat but a maintainable codebase.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-secondary/50 transition-colors">
                            <h3 className="text-xl font-semibold text-white mb-2">Performance</h3>
                            <p className="text-sm text-gray-400">Optimized for speed and fluid animations.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-secondary/50 transition-colors">
                            <h3 className="text-xl font-semibold text-white mb-2">Scalability</h3>
                            <p className="text-sm text-gray-400">Built to grow with your content needs.</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Visual/Abstract */}
                <div className="relative">
                    {/* Decorative blob */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-600/20 rounded-full blur-[80px] -z-10" />

                    <div className="bg-gradient-to-br from-white/10 to-transparent p-8 rounded-3xl border border-white/10 backdrop-blur-sm shadow-2xl skew-y-3 transform hover:skew-y-0 transition-transform duration-700 ease-out">
                        <div className="h-64 md:h-80 bg-gradient-to-tr from-slate-800 to-slate-900 rounded-xl flex items-center justify-center border border-white/5 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:20px_20px]" />
                            <div className="z-10 text-center p-6">
                                <div className="w-16 h-16 bg-blue-500 rounded-lg mx-auto mb-4 flex items-center justify-center text-2xl font-bold shadow-lg shadow-blue-500/50 group-hover:scale-110 transition-transform">
                                    Aa
                                </div>
                                <div className="space-y-2">
                                    <div className="h-2 w-24 bg-white/10 rounded mx-auto" />
                                    <div className="h-2 w-16 bg-white/10 rounded mx-auto" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ContentSection;
