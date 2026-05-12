import Button from "../ui/Button";
import { ArrowRight } from "lucide-react";

const PrivateSpaceSection = () => {
  return (
    <section 
      className="relative z-30 w-full bg-[#071018] mt-[-5.24vw]"
      style={{
        clipPath: 'polygon(0 5.24vw, 100% 0, 100% 100%, 0 calc(100% - 5.24vw))',
        paddingTop: 'calc(4rem + 5.24vw)',
        paddingBottom: 'calc(4rem + 5.24vw)'
      }}
    >
      {/* Đường chéo trên */}
      <div 
        className="pointer-events-none absolute left-0 w-[110vw] h-[1.5px] bg-[#e1497b] origin-top-left rotate-[-3deg] z-30"
        style={{ top: '5.24vw' }}
      />
      {/* Đường chéo dưới */}
      <div 
        className="pointer-events-none absolute left-0 w-[110vw] h-[1.5px] bg-[#e1497b] origin-bottom-left rotate-[-3deg] z-30"
        style={{ bottom: '0' }}
      />

      <div className="container-custom relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Image */}
          <div className="relative w-full aspect-[4/3] lg:aspect-square overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Không gian phòng tập" 
              className="w-full h-full object-cover opacity-60"
            />
            {/* Fake Neon Sign effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent mix-blend-overlay"></div>
            <div className="absolute top-1/2 left-10 -translate-y-1/2">
                <h3 className="font-sans font-bold text-3xl md:text-5xl text-white tracking-widest leading-snug drop-shadow-lg" style={{textShadow: '0 0 5px #fff, 0 0 10px #fff, 0 0 20px #e1497b, 0 0 40px #e1497b, 0 0 80px #e1497b'}}>
                    STRONG <br /> WOMEN <br /> BE YOU
                </h3>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:pl-10">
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
