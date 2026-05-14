import { useState } from "react";
import Button from "../ui/Button";
import { User, Phone, Mail, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { toast } from 'react-toastify';
import 'swiper/css';
import 'swiper/css/pagination';

const consultImages = [
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
];

const ConsultationSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Thay chuỗi này bằng URL Web App của Google Apps Script sau khi bạn tạo
  const GOOGLE_SCRIPT_URL = "YOUR_GOOGLE_SCRIPT_WEB_APP_URL"; 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Kiểm tra dữ liệu trống
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast.error("Vui lòng nhập đầy đủ Họ tên và Số điện thoại để chúng tôi hỗ trợ bạn tốt nhất nhé!");
      return;
    }

    if (GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_SCRIPT_WEB_APP_URL") {
      toast.info("Đang ở chế độ Demo. Cần gắn link Google Script để gửi dữ liệu thật!");
      return;
    }

    setIsSubmitting(true);
    
    try {
      const data = new URLSearchParams();
      data.append('name', formData.name);
      data.append('phone', formData.phone);
      data.append('email', formData.email);
      data.append('timestamp', new Date().toLocaleString());

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Bắt buộc dùng no-cors để tránh lỗi bảo mật khi gửi từ trình duyệt
        body: data,
      });

      toast.success("Gửi thông tin thành công! SlimLady sẽ liên hệ với bạn sớm nhất.");
      setFormData({ name: "", phone: "", email: "" }); // Xoá form
    } catch (error) {
      toast.error("Có lỗi xảy ra khi gửi, vui lòng thử lại sau!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section 
      id="contact"
      className="relative z-20 w-full bg-[#071018]"
      style={{
        paddingTop: '4rem',
        paddingBottom: '6rem'
      }}
    >
      <div className="container-custom relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left Image */}
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-white/5" data-aos="fade-right">
            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{ clickable: true }}
              autoplay={{ delay: 3200, disableOnInteraction: false }}
              loop={true}
              className="w-full h-full z-0 consult-swiper"
            >
              {consultImages.map((src, i) => (
                <SwiperSlide key={i}>
                  <img src={src} alt="Tư vấn khách hàng" className="w-full h-full object-cover opacity-60" />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="absolute inset-0 bg-gradient-to-t from-[#071018] to-transparent opacity-40 pointer-events-none z-10"></div>
          </div>

          {/* Right Form */}
          <div className="lg:pl-10" data-aos="fade-left">
            <span className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-primary">
              BẮT ĐẦU NGAY
              <span className="h-px w-10 bg-primary" />
            </span>

            <h2 className="font-display text-4xl font-semibold leading-tight text-white md:text-5xl mb-8">
              Đăng Ký Tư Vấn
            </h2>

            <form className="flex flex-col gap-4 max-w-md" onSubmit={handleSubmit}>
              {/* Name Input */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 z-10">
                  <User size={20} strokeWidth={1.5} />
                </div>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Họ và tên *" 
                  className="input-dark"
                  style={{ paddingLeft: '3rem' }}
                />
              </div>

              {/* Phone Input */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 z-10">
                  <Phone size={20} strokeWidth={1.5} />
                </div>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Số điện thoại *" 
                  className="input-dark"
                  style={{ paddingLeft: '3rem' }}
                />
              </div>

              {/* Email Input */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 z-10">
                  <Mail size={20} strokeWidth={1.5} />
                </div>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email của bạn (không bắt buộc)" 
                  className="input-dark"
                  style={{ paddingLeft: '3rem' }}
                />
              </div>

              <Button type="submit" variant="primary" className="mt-2 w-full gap-2" disabled={isSubmitting}>
                {isSubmitting ? "ĐANG GỬI..." : (
                  <>
                    GỬI THÔNG TIN <ArrowRight size={18} />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationSection;
