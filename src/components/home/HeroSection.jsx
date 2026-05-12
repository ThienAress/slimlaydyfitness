// src/components/home/HeroSection.jsx
import { useState } from "react";
import Button from "../ui/Button";
import VideoModal from "../ui/VideoModal";
import { ArrowRight, Play } from "lucide-react";

const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="relative w-full h-screen min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=90"
            alt="Phòng gym nữ"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="container-custom relative z-10">
          <div className="max-w-2xl text-left">
            <h1 className="h1 mb-4 text-white">Private Gym</h1>
            <h2 className="text-gradient-pink text-4xl md:text-5xl font-display font-bold mb-6">
              Dành Riêng Cho Nữ
            </h2>
            <p className="text-white/80 text-lg max-w-xl mb-8">
              Không gian riêng tư, huấn luyện 1:1, tôn vinh vẻ đẹp và sự tự tin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="primary" className="gap-2">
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
             <svg viewBox="0 0 260 260" fill="none" className="h-full w-full">
              <path
                d="M75 40C105 15 135 42 108 72C145 65 158 105 120 118C150 145 118 178 90 140C68 182 25 150 55 115C15 103 32 55 70 70C48 48 58 25 75 40Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M145 130C175 105 205 132 178 162C215 155 228 195 190 208C220 235 188 268 160 230C138 272 95 240 125 205C85 193 102 145 140 160C118 138 128 115 145 130Z"
                stroke="currentColor"
                strokeWidth="1.4"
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
