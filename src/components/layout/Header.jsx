// src/layout/Header.jsx
import { useState, useEffect } from "react";
import { Menu, X, Dumbbell } from "lucide-react";
import navItems from "../../data/navItems";
import Logo from "../../assets/logo/logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
          scrolled
            ? "bg-black/60 backdrop-blur-md border-white/10"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="container-custom py-6">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-between w-full gap-6">
            {/* Left menus */}
            <div className="flex items-center gap-4">
              {navItems.left.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-white/80 hover:text-primary transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Logo */}
            <div className="text-white font-display text-2xl font-bold tracking-wider">
              <a href="#" className="flex items-center gap-1">
                <Dumbbell size={28} className="text-primary" />
                <span>FITNESS</span>
              </a>
            </div>

            {/* Right menus */}
            <div className="flex items-center gap-4">
              {navItems.right.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-white/80 hover:text-primary transition-colors"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Mobile: logo + burger */}
          <div className="flex md:hidden items-center justify-between w-full">
            <div className="text-white font-display text-xl font-bold">
              <a href="#" className="flex items-center gap-1">
                <img src={Logo} alt="logo" />
              </a>
            </div>
            <button onClick={() => setIsOpen(true)} className="text-white">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu (trượt phải) */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ease-out ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-64 bg-white/10 backdrop-blur-xl shadow-xl flex flex-col p-6 transition-transform duration-300 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-end mb-8">
            <button onClick={() => setIsOpen(false)} className="text-white">
              <X size={28} />
            </button>
          </div>
          <nav className="flex flex-col gap-5">
            {[...navItems.left, ...navItems.right].map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-white/80 text-lg hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;
