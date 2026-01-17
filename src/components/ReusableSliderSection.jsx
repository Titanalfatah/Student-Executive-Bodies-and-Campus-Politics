import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectFade, Mousewheel, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const ReusableSliderSection = ({ title, subtitle, slides, language }) => {

    return (
        <section className="h-screen w-full bg-[#0B1120] text-white overflow-hidden relative">
            <Swiper
                modules={[Navigation, Pagination, EffectFade, Mousewheel, Keyboard]}
                effect={'fade'}
                fadeEffect={{ crossFade: true }}
                spaceBetween={0}
                slidesPerView={1}
                navigation={false}
                pagination={{
                    clickable: true,
                    type: 'progressbar'
                }}
                mousewheel={true}
                keyboard={true}
                speed={800}
                className="h-full w-full"
            >
                {/* Intro / Section Title Slide */}
                <SwiperSlide>
                    <div className="h-full w-full flex flex-col items-center justify-center relative overflow-hidden select-none bg-[#0B1120]">
                        {/* Background Effects */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-[#0B1120] to-[#0B1120] z-0" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] max-w-[800px] max-h-[800px] bg-blue-600/10 rounded-full blur-[100px] animate-pulse" />

                        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                            <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold tracking-[0.2em] mb-8 uppercase">
                                {language === 'en' ? 'Section Topic' : 'Topik Bagian'}
                            </span>
                            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 mb-8 leading-tight">
                                {title}
                            </h2>
                            <p className="text-lg md:text-2xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                                {subtitle}
                            </p>

                            <div className="mt-12 animate-bounce text-slate-500 text-sm tracking-widest uppercase opacity-70">
                                {language === 'en' ? 'Navigate: Scroll · Drag · Arrow Keys' : 'Navigasi: Gulir · Tarik · Tombol Panah'}
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

                {/* Content Slides */}
                {slides.map((slide, idx) => (
                    <SwiperSlide key={slide.id}>
                        <div className="h-full w-full flex items-center relative overflow-hidden px-6 md:px-24 select-none bg-[#0B1120]">
                            {/* Decorative BG */}
                            <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-blue-900/5 to-transparent skew-x-12 origin-top-right z-0 pointer-events-none" />
                            <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] z-0 pointer-events-none" />

                            <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 items-center h-full lg:h-auto">
                                {/* Left: Number & Title */}
                                <div className="lg:col-span-5 relative mt-20 lg:mt-0 px-4 md:px-0">
                                    <div className="text-[8rem] lg:text-[12rem] leading-none font-bold text-white/5 absolute -top-16 lg:-top-32 -left-10 lg:-left-20 select-none font-serif z-0">
                                        {String(idx + 1).padStart(2, '0')}
                                    </div>

                                    {/* Icon Display */}
                                    {slide.icons && (
                                        <div className="text-6xl md:text-7xl mb-6 animate-pulse relative z-10 filter drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                                            {slide.icons}
                                        </div>
                                    )}

                                    <h3 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6 relative z-10 drop-shadow-lg">
                                        {slide[language].title}
                                    </h3>
                                    <div className="w-24 h-1 bg-blue-600 mb-8 relative z-10" />
                                </div>

                                {/* Right: Content */}
                                <div className="lg:col-span-7 px-4 md:px-0">
                                    <div
                                        className="bg-white/5 backdrop-blur-md border border-white/10 p-6 md:p-10 lg:p-12 rounded-xl text-base md:text-lg lg:text-xl text-slate-300 leading-relaxed font-light shadow-2xl relative z-10"
                                        dangerouslySetInnerHTML={{ __html: slide[language].description }}
                                    />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default ReusableSliderSection;
