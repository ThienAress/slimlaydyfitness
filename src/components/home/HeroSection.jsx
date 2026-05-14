// src/components/home/HeroSection.jsx
import { useState } from "react";
import Button from "../ui/Button";
import VideoModal from "../ui/VideoModal";
import { ArrowRight, Play, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const HeroSwiperNav = () => {
  const swiper = useSwiper();
  return (
    <>
      <button onClick={() => swiper.slidePrev()} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 hover:bg-primary/50 text-white backdrop-blur-md border border-primary/50 transition-all cursor-pointer">
        <ChevronLeft size={24} />
      </button>
      <button onClick={() => swiper.slideNext()} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 hover:bg-primary/50 text-white backdrop-blur-md border border-primary/50 transition-all cursor-pointer">
        <ChevronRight size={24} />
      </button>
    </>
  );
};

const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image Swiper */}
        <div className="absolute inset-0 z-0">
          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectFade]}
            effect="fade"
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop={true}
            className="w-full h-full hero-swiper"
          >
            {[
              "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=90",
              "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=90",
              "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=90"
            ].map((imgSrc, index) => (
              <SwiperSlide key={index}>
                <img
                  src={imgSrc}
                  alt={`Phòng gym nữ ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
            ))}
            <HeroSwiperNav />
          </Swiper>
          <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="container-custom relative z-10">
          <div className="max-w-2xl text-left">
            <h1 className="h1 mb-4 text-white" data-aos="fade-up">Private Gym</h1>
            <h2 className="text-gradient-pink text-4xl md:text-5xl font-display font-bold mb-6" data-aos="fade-up" data-aos-delay="100">
              Dành Riêng Cho Nữ
            </h2>
            <p className="text-white/80 text-lg max-w-xl mb-8" data-aos="fade-up" data-aos-delay="200">
              Không gian riêng tư, huấn luyện 1:1, tôn vinh vẻ đẹp và sự tự tin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4" data-aos="fade-up" data-aos-delay="300">
              <Button 
                variant="primary" 
                className="gap-2"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                ĐẶT LỊCH NGAY <ArrowRight size={18} />
              </Button>
              <Button
                variant="outline"
                className="gap-2 bg-black/30 backdrop-blur-sm border-white/50 text-white hover:bg-primary/30"
                onClick={() => setIsVideoOpen(true)}
              >
                <Play size={18} /> XEM VIDEO
              </Button>
            </div>
          </div>
        </div>
        {/* Stronger Everyday & Flower art */}
        <div className="absolute bottom-10 left-10 md:left-24 lg:left-32 z-10 pointer-events-none opacity-80 flex flex-col items-start">
          <div className="w-32 h-32 text-primary opacity-30 absolute -left-8 -top-12">
            <svg viewBox="0 0 260 260" fill="none" className="h-full w-full drop-shadow-[0_0_12px_rgba(229,72,122,0.6)]">
              <path
                d="M75 40C105 15 135 42 108 72C145 65 158 105 120 118C150 145 118 178 90 140C68 182 25 150 55 115C15 103 32 55 70 70C48 48 58 25 75 40Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M145 130C175 105 205 132 178 162C215 155 228 195 190 208C220 235 188 268 160 230C138 272 95 240 125 205C85 193 102 145 140 160C118 138 128 115 145 130Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="script-text text-5xl md:text-6xl text-primary/40 -rotate-6 transform translate-y-4 translate-x-12">
            Stronger
          </span>
          <span className="script-text text-5xl md:text-6xl text-primary/40 -rotate-6 transform translate-x-24">
            Everyday
          </span>
        </div>
      </section>

      {/* Video Modal */}
      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoId="fhCKaW-dLqE" // Bạn thay video ID YouTube của bạn vào đây
      />
    </>
  );
};

export default HeroSection;
