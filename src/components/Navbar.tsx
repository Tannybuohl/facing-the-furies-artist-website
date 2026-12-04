import React, { useState, useEffect } from 'react';
import { Menu, X, Music, Radio, Info, MessageSquare } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/bandData';
import { motion, useScroll } from 'motion/react';

interface NavbarProps {
  currentRoute: string;
  onRouteChange: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onRouteChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', route: 'home', icon: Radio },
    { label: 'Music', route: 'music', icon: Music },
    { label: 'About', route: 'about', icon: Info },
    { label: 'Connect', route: 'connect', icon: MessageSquare },
  ];

  const handleNavClick = (route: string) => {
    onRouteChange(route);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll Progress Bar at the Very Top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#723328] via-[#FF6B1A] to-[#E8A317] z-[100] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0D0B0A]/95 backdrop-blur-md border-b border-[#723328]/40 shadow-2xl py-3'
            : 'bg-gradient-to-b from-[#0D0B0A] via-[#0D0B0A]/80 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded bg-[#723328] border-2 border-[#FF6B1A] flex items-center justify-center shadow-[0_0_15px_rgba(255,107,26,0.3)] group-hover:scale-105 transition-transform">
              <span className="font-black text-[#F2EDE8] tracking-tighter text-lg">FTF</span>
            </div>
            <div>
              <span className="block font-black text-lg md:text-xl tracking-wider text-[#F2EDE8] uppercase group-hover:text-[#FF6B1A] transition-colors">
                Facing the Furies
              </span>
              <span className="block text-[10px] tracking-widest text-[#E8A317] uppercase font-mono">
                El Paso, Texas
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#151110]/80 p-1.5 rounded-full border border-[#723328]/50 shadow-inner">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              const Icon = item.icon;
              return (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold tracking-wide uppercase transition-all duration-200 ${
                    isActive
                      ? 'bg-[#723328] text-[#F2EDE8] shadow-[0_0_10px_rgba(114,51,40,0.6)] border border-[#FF6B1A]/40'
                      : 'text-[#F2EDE8]/80 hover:text-[#FF6B1A] hover:bg-[#201816]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#FF6B1A]' : 'text-[#E8A317]'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* BandLab Quick CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={SOCIAL_LINKS.bandlab}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded bg-gradient-to-r from-[#FF6B1A] to-[#723328] text-[#F2EDE8] text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all shadow-[0_0_15px_rgba(255,107,26,0.4)] border border-[#E8A317]/50"
            >
              Listen on BandLab
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg bg-[#1F1715] text-[#F2EDE8] border border-[#723328] hover:text-[#FF6B1A] focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#0D0B0A] border-b border-[#723328] shadow-2xl py-6 px-6 animate-fadeIn">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => {
                const isActive = currentRoute === item.route;
                const Icon = item.icon;
                return (
                  <button
                    key={item.route}
                    onClick={() => handleNavClick(item.route)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-bold uppercase tracking-wider transition-all ${
                      isActive
                        ? 'bg-[#723328] text-[#F2EDE8] border-l-4 border-[#FF6B1A]'
                        : 'text-[#F2EDE8]/80 hover:bg-[#1A1311] hover:text-[#FF6B1A]'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-[#FF6B1A]' : 'text-[#E8A317]'}`} />
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-[#723328]/55 flex flex-col gap-3">
                <a
                  href={SOCIAL_LINKS.bandlab}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded bg-[#FF6B1A] text-[#0D0B0A] font-black text-center uppercase tracking-widest text-sm shadow-md"
                >
                  Official BandLab Profile
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
