import React from 'react';
// Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Swiper modules
import { Navigation, Pagination, EffectCoverflow } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const slideData = [
    {
        id: 1,
        title: "Innovative Design",
        desc: "Pushing boundaries with modern aesthetics and fluid layouts.",
        color: "from-pink-500 to-rose-500"
    },
    {
        id: 2,
        title: "Seamless Flow",
        desc: "Experience smooth transitions that keep the audience engaged.",
        color: "from-blue-500 to-cyan-500"
    },
    {
        id: 3,
        title: "Interactive",
        desc: "Engage your users with reactive elements and hover effects.",
        color: "from-violet-500 to-purple-500"
    },
    {
        id: 4,
        title: "Responsive",
        desc: "Looks stunning on large screens, laptops, and mobile devices.",
        color: "from-emerald-500 to-teal-500"
    },
    {
        id: 5,
        title: "Fast Performance",
        desc: "Lightning fast loads thanks to Vite and static optimization.",
        color: "from-orange-500 to-amber-500"
    }
];

const SliderSection = () => {
    return (
        <section className="min-h-screen py-20 flex flex-col justify-center bg-dark/50 overflow-hidden">
            <div className="text-center mb-12 px-6">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Core <span className="text-primary">Highlights</span></h2>
                <p className="text-gray-400 max-w-xl mx-auto">Swipe through the key features of this presentation system.</p>
            </div>

            <div className="w-full max-w-7xl mx-auto px-4">
                <Swiper
                    modules={[Navigation, Pagination, EffectCoverflow]}
                    effect={'coverflow'}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={'auto'}
                    coverflowEffect={{
                        rotate: 0,
                        stretch: 0,
                        depth: 100,
                        modifier: 2.5,
                        slideShadows: true,
                    }}
                    pagination={{ clickable: true }}
                    navigation={true}
                    initialSlide={1}
                    className="w-full py-12"
                    breakpoints={{
                        640: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                >
                    {slideData.map((slide) => (
                        <SwiperSlide key={slide.id} className="!w-[300px] md:!w-[350px] !h-[450px]">
                            <div className="w-full h-full bg-[#1e293b] rounded-3xl border border-white/10 p-8 flex flex-col justify-between relative overflow-hidden group">
                                {/* Decorative background gradient */}
                                <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${slide.color} rounded-full blur-[60px] opacity-40 group-hover:opacity-60 transition-opacity`} />

                                <div className="z-10">
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${slide.color} flex items-center justify-center text-xl font-bold mb-6 shadow-lg`}>
                                        {slide.id}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3">{slide.title}</h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        {slide.desc}
                                    </p>
                                </div>

                                <div className="z-10 pt-6">
                                    <button className="text-sm font-semibold text-white/50 group-hover:text-white transition-colors flex items-center gap-2">
                                        Learn more <span className="group-hover:translate-x-1 transition-transform">→</span>
                                    </button>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default SliderSection;
