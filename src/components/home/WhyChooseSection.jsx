// src/components/home/WhyChooseSection.jsx
import benefits from "../../data/benefits";
import BenefitItem from "./BenefitItem";

const WhyChooseSection = () => {
  return (
    <section 
      id="about"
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

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.4fr]">
          <div data-aos="fade-right">
            <span className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-[#e1497b]">
              VÌ SAO CHỌN
              <span className="h-px w-10 bg-[#e1497b]" />
            </span>

            <h2 className="font-display text-4xl font-semibold leading-tight text-white md:text-5xl">
              Vì SlimLady Fitness
            </h2>

            <p className="mt-5 max-w-[520px] text-base leading-8 text-white/75">
              Chúng tôi mang đến không gian riêng tư, huấn luyện cá nhân hóa và
              môi trường truyền cảm hứng giúp bạn đạt mục tiêu và trở thành
              phiên bản tốt nhất của chính mình mỗi ngày.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:gap-10">
            {benefits.map((benefit, index) => (
              <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                <BenefitItem
                  icon={benefit.icon}
                  title={benefit.title}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
