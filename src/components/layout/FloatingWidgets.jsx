import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

const FloatingWidgets = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled past 500px
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 items-center">
      {/* Zalo Button */}
      <a 
        href="https://zalo.me/0934215227" 
        target="_blank" 
        rel="noreferrer"
        className="w-[60px] h-[60px] rounded-full bg-[#0068FF] flex items-center justify-center ring-2 animate-glow hover:scale-110 transition-transform relative"
        title="Chat trên Zalo"
      >
        <svg viewBox="0 0 24 24" className="w-[40px] h-[40px] text-white" fill="currentColor">
          <path d="M12.49 10.2722v-.4496h1.3467v6.3218h-.7704a.576.576 0 01-.5763-.5729l-.0006.0005a3.273 3.273 0 01-1.9372.6321c-1.8138 0-3.2844-1.4697-3.2844-3.2823 0-1.8125 1.4706-3.2822 3.2844-3.2822a3.273 3.273 0 011.9372.6321l.0006.0005zM6.9188 7.7896v.205c0 .3823-.051.6944-.2995 1.0605l-.03.0343c-.0542.0615-.1815.206-.2421.2843L2.024 14.8h4.8948v.7682a.5764.5764 0 01-.5767.5761H0v-.3622c0-.4436.1102-.6414.2495-.8476L4.8582 9.23H.1922V7.7896h6.7266zm8.5513 8.3548a.4805.4805 0 01-.4803-.4798v-7.875h1.4416v8.3548H15.47zM20.6934 9.6C22.52 9.6 24 11.0807 24 12.9044c0 1.8252-1.4801 3.306-3.3066 3.306-1.8264 0-3.3066-1.4808-3.3066-3.306 0-1.8237 1.4802-3.3044 3.3066-3.3044zm-10.1412 5.253c1.0675 0 1.9324-.8645 1.9324-1.9312 0-1.065-.865-1.9295-1.9324-1.9295s-1.9324.8644-1.9324 1.9295c0 1.0667.865 1.9312 1.9324 1.9312zm10.1412-.0033c1.0737 0 1.945-.8707 1.945-1.9453 0-1.073-.8713-1.9436-1.945-1.9436-1.0753 0-1.945.8706-1.945 1.9436 0 1.0746.8697 1.9453 1.945 1.9453z"/>
        </svg>
      </a>

      {/* Messenger Button */}
      <a 
        href="https://www.messenger.com/t/100014693773324/" 
        target="_blank" 
        rel="noreferrer"
        className="w-[60px] h-[60px] rounded-full flex items-center justify-center ring-2 animate-glow hover:scale-110 transition-transform"
        style={{ background: 'linear-gradient(45deg, #00B2FF, #FF5285)' }}
        title="Chat trên Messenger"
      >
        <svg viewBox="0 0 36 36" className="w-[34px] h-[34px] text-white" fill="currentColor">
          <path d="M18 6C11.373 6 6 10.957 6 17.071c0 3.486 1.83 6.582 4.685 8.571v4.714l4.285-2.357c.96.257 1.963.429 3.03.429 6.627 0 12-4.957 12-11.071C30 10.957 24.627 6 18 6zm1.2 13.929l-3-3.214-5.85 3.214 6.45-6.857 3.15 3.214 5.7-3.214-6.45 6.857z"/>
        </svg>
      </a>

      {/* Scroll to Top Button */}
      <button 
        onClick={scrollToTop}
        className={`w-[60px] h-[60px] rounded-full bg-[#2A2A2A] flex items-center justify-center text-white border border-white/10 hover:bg-[#444] transition-all duration-300 ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}
        title="Lên đầu trang"
      >
        <ArrowUp size={28} />
      </button>
    </div>
  );
};

export default FloatingWidgets;
