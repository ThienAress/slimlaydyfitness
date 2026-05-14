import Button from "../ui/Button";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const spaceImages = [
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
];

const PrivateSpaceSection = () => {
  return (
    <section 
      id="space"
      className="relative z-30 w-full bg-[#071018] mt-[-5.24vw]"
      style={{
        clipPath: 'polygon(0 0, 100% 5.24vw, 100% 100%, 0 100%)'
      }}
    >
      {/* Desktop Full-height Image on Left */}
      <div className="hidden lg:block absolute top-0 left-0 w-[45%] xl:w-1/2 h-full z-0 overflow-hidden border-r border-white/5" data-aos="fade-right">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          loop={true}
          className="w-full h-full z-0 private-space-swiper"
        >
          {spaceImages.map((src, i) => (
            <SwiperSlide key={i}>
              <img src={src} alt="Không gian phòng tập" className="w-full h-full object-cover opacity-60" />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent mix-blend-overlay pointer-events-none"></div>
      </div>

      {/* Đường chéo trên */}
      <div 
        className="pointer-events-none absolute left-0 w-[110vw] h-[2px] bg-[#e1497b] origin-top-left rotate-[3deg] z-30 shadow-[0_0_2px_#e1497b]"
        style={{ top: '0' }}
      />
      {/* Đường ngang dưới */}
      <div 
        className="pointer-events-none absolute left-0 w-[110vw] h-[2px] bg-[#e1497b] origin-bottom-left z-30 shadow-[0_0_2px_#e1497b]"
        style={{ bottom: '0' }}
      />

      <div 
        className="container-custom relative z-10 min-h-[600px] flex flex-col justify-center"
        style={{
          paddingTop: 'calc(4rem + 5.24vw)',
          paddingBottom: '6rem'
        }}
      >
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Mobile Image (hidden on desktop) */}
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl lg:hidden" data-aos="fade-up">
            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{ clickable: true }}
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              loop={true}
              className="w-full h-full z-0 private-space-swiper"
            >
              {spaceImages.map((src, i) => (
                <SwiperSlide key={i}>
                  <img src={src} alt="Không gian phòng tập" className="w-full h-full object-cover opacity-60" />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent mix-blend-overlay pointer-events-none"></div>
          </div>

          {/* Desktop Spacer */}
          <div className="hidden lg:block"></div>

          {/* Right Content */}
          <div className="lg:pl-10 relative z-20" data-aos="fade-left">
            <span className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-primary">
              KHÔNG GIAN
              <span className="h-px w-10 bg-primary" />
            </span>

            <h2 className="font-display text-4xl font-semibold leading-tight text-white md:text-5xl mb-6">
              Không Gian Tập <br /> Riêng Tư Cho Phái Đẹp
            </h2>

            <p className="mb-8 text-base leading-8 text-white/75 max-w-lg">
              Thiết kế hiện đại, ấm cúng và chỉ dành riêng cho nữ. Nơi bạn có thể 
              thoải mái tập luyện, thư giãn và trở thành phiên bản tốt nhất của 
              chính mình.
            </p>

            <Button variant="primary" className="gap-2">
              KHÁM PHÁ NGAY <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivateSpaceSection;
