import ServiceCard from "./ServiceCard";
import { Dumbbell, Target, Activity, Star } from "lucide-react";

const ServiceSection = () => {
  const services = [
    {
      title: "Gym 1:1",
      icon: Dumbbell,
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Săn Chắc Vóc Dáng",
      icon: Target,
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Boxing Cardio",
      icon: Activity,
      image: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Ngăn Xóa Mỡ Thừa",
      icon: Star,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section 
      id="services"
      className="relative z-20 w-full bg-[#071018] mt-[-5.24vw]"
      style={{
        clipPath: 'polygon(0 5.24vw, 100% 0, 100% 100%, 0 calc(100% - 5.24vw))',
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
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center" data-aos="fade-up">
            <span className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-primary">
                <span className="h-px w-10 bg-primary" />
                HỢP LÝ
                <span className="h-px w-10 bg-primary" />
            </span>
            <h2 className="font-display text-4xl font-semibold text-white md:text-5xl">
              Dịch Vụ Nổi Bật
            </h2>
        </div>

        {/* Grid Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
              <ServiceCard
                title={service.title}
                icon={service.icon}
                image={service.image}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
