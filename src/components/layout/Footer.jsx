const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.6 6.1 3.5 5.2 4.5 5C7.3 4.5 12 4.5 12 4.5s4.7 0 7.5.5c1 .2 1.9 1.1 2 2.1C22 9.4 22 12 22 12s0 2.6-.5 4.9c-.1 1-1 1.9-2 2.1-2.8.5-7.5.5-7.5.5s-4.7 0-7.5-.5c-1-.2-1.9-1.1-2-2.1C1.5 14.6 1.5 12 1.5 12s0-2.6.5-4.9z"/><path d="m10 15 5-3-5-3v6z"/></svg>
);

const TiktokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
);

const Footer = () => {
  return (
    <footer className="bg-[#05070b] pt-16 pb-8 border-t border-white/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <div className="text-2xl font-display font-bold text-white flex flex-col">
               <span className="text-primary script-text text-5xl -mb-3">Slim Lady</span>
               <span className="tracking-widest text-sm uppercase pl-4">Fitness</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              SlimLady Fitness - Không gian private gym dành riêng cho nữ, 
              tập trung vào sức khỏe, vóc dáng và sự tự tin.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                <FacebookIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                <InstagramIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                <YoutubeIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                <TiktokIcon />
              </a>
            </div>
          </div>

          {/* Column 2: Liên Kết Nhanh */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider relative inline-block">
              LIÊN KẾT NHANH
              <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-primary"></span>
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Trang chủ', href: '#' },
                { name: 'Giới thiệu', href: '#about' },
                { name: 'Dịch vụ', href: '#services' },
                { name: 'Không gian', href: '#space' },
                { name: 'Liên hệ', href: '#contact' }
              ].map(item => (
                <li key={item.name}>
                  <a href={item.href} className="text-white/70 hover:text-primary transition-colors text-sm">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Chương Trình Tập Luyện */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider relative inline-block">
              CHƯƠNG TRÌNH TẬP LUYỆN
              <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-primary"></span>
            </h4>
            <ul className="space-y-3">
              {['Personal Training', 'Cardio & HIIT', 'Boxing', 'Giảm mỡ', 'Săn chắc vóc dáng'].map(item => (
                <li key={item}>
                  <a href="#services" className="text-white/70 hover:text-primary transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Liên Hệ Với Chúng Tôi */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider relative inline-block">
              LIÊN HỆ VỚI CHÚNG TÔI
              <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-primary"></span>
            </h4>
            <div className="space-y-4 text-sm text-white/70">
              <p>
                <strong className="text-white block mb-1">Địa chỉ:</strong>
                123 Đường Nguyễn Thị Minh Khai, Quận 1, TP. Hồ Chí Minh
              </p>
              <p>
                <strong className="text-white block mb-1">Hotline:</strong>
                0909 123 456
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-sm text-white/50">
          © 2026 SlimLady Fitness. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
