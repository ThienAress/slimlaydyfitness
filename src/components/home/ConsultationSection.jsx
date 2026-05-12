import Button from "../ui/Button";
import { User, Phone, Mail, ArrowRight } from "lucide-react";

const ConsultationSection = () => {
  return (
    <section 
      className="relative z-20 w-full bg-[#071018] mt-[-5.24vw]"
      style={{
        paddingTop: 'calc(4rem + 5.24vw)',
        paddingBottom: '6rem'
      }}
    >
      <div className="container-custom relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left Image */}
          <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-white/5">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Tư vấn khách hàng" 
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071018] to-transparent opacity-40"></div>
          </div>

          {/* Right Form */}
          <div className="lg:pl-10">
            <span className="mb-4 flex items-center gap-3 text-sm font-bold uppercase tracking-wider text-primary">
              BẮT ĐẦU NGAY
              <span className="h-px w-10 bg-primary" />
            </span>

            <h2 className="font-display text-4xl font-semibold leading-tight text-white md:text-5xl mb-8">
              Đăng Ký Tư Vấn
            </h2>

            <form className="flex flex-col gap-4 max-w-md" onSubmit={(e) => e.preventDefault()}>
              {/* Name Input */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 z-10">
                  <User size={20} strokeWidth={1.5} />
                </div>
                <input 
                  type="text" 
                  placeholder="Họ và tên" 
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
                  placeholder="Số điện thoại" 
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
                  placeholder="Email của bạn" 
                  className="input-dark"
                  style={{ paddingLeft: '3rem' }}
                />
              </div>

              <Button variant="primary" className="mt-2 w-full gap-2">
                GỬI THÔNG TIN <ArrowRight size={18} />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationSection;
