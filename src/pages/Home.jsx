import Header from "../components/layout/Header";
import HeroSection from "../components/home/HeroSection";
import WhyChooseSection from "../components/home/WhyChooseSection";
import ProgressSection from "../components/home/ProgressSection";
import ServiceSection from "../components/home/ServiceSection";
import PrivateSpaceSection from "../components/home/PrivateSpaceSection";
import ConsultationSection from "../components/home/ConsultationSection";

const Home = () => {
  return (
    <main>
      <Header />
      <HeroSection />
      <WhyChooseSection />
      <ProgressSection />
      <ServiceSection />
      <PrivateSpaceSection />
      <ConsultationSection />
    </main>
  );
};

export default Home;
