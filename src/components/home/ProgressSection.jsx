import { Check } from "lucide-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const ProgressSection = () => {
  const items = [
    "Plan tập cá nhân hóa",
    "Theo dõi chỉ số cơ thể & tiến độ",
    "Theo dõi bằng AI",
  ];

  return (
    <section 
      className="relative z-20 w-full bg-[#071018] mt-[-5.24vw]"
      style={{
        clipPath: 'polygon(0 5.24vw, 100% 0, 100% calc(100% - 5.24vw), 0 100%)',
        paddingTop: 'calc(4rem + 5.24vw)',
        paddingBottom: 'calc(4rem + 5.24vw)'
      }}
    >
      {/* Đường chéo trên */}
      <div 
        className="pointer-events-none absolute left-0 w-[110vw] h-[2px] bg-[#e1497b] origin-top-left rotate-[-3deg] z-30 shadow-[0_0_2px_#e1497b]"
        style={{ top: '5.24vw' }}
      />
      
      <div className="container-custom relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div className="order-2 lg:order-1" data-aos="fade-right">
            <span className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-primary">
              <span className="h-px w-10 bg-primary" />
              THEO DÕI TIẾN ĐỘ
              <span className="h-px w-10 bg-primary" />
            </span>

            <h2 className="font-display text-4xl font-semibold leading-tight text-white md:text-5xl mb-10">
              Lộ Trình Tập <br /> Cá Nhân Hóa
            </h2>

            <ul className="flex flex-col gap-5">
              {items.map((item, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-primary text-primary">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-lg text-white/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Image/Mockup */}
          <div className="order-1 lg:order-2 relative" data-aos="fade-left">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Fake App Mockup Box */}
              <div className="card-dark aspect-square md:aspect-[4/3] w-full rounded-2xl overflow-hidden flex items-center justify-center border-white/10 relative shadow-[0_0_50px_rgba(229,72,122,0.1)]">
                {/* App Mockup Swiper */}
                <Swiper
                  modules={[Pagination, Autoplay]}
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 3000, disableOnInteraction: false }}
                  loop={true}
                  className="w-full h-full absolute inset-0 z-0 progress-swiper"
                >
                  {[
                    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                    "https://images.unsplash.com/photo-1526506190301-336c1e5503b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
                    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  ].map((src, i) => (
                    <SwiperSlide key={i}>
                      <img src={src} alt="App Progress Mockup" className="w-full h-full object-cover" />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgressSection;
