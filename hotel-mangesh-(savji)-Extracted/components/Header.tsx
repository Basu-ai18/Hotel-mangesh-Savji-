
import React, { useState } from 'react';

interface HeaderProps {
  scrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ scrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: 'home' },
    { name: 'About', href: 'about' },
    { name: 'Menu', href: 'menu' },
    { name: 'Gallery', href: 'gallery' },
    { name: 'Location', href: 'location' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#121212]/95 backdrop-blur-sm py-3 shadow-2xl' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center space-x-2 group"
        >
          <div className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center border border-amber-500 transition-transform group-hover:scale-110">
            <span className="text-amber-500 font-bold text-xl">M</span>
          </div>
          <span className="font-serif text-xl md:text-2xl font-bold tracking-tight">
            <span className="text-amber-500">Hotel</span> Mangesh <span className="text-red-700">(Savji)</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={`#${link.href}`} 
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-xs uppercase tracking-widest hover:text-amber-500 transition-colors duration-200 font-semibold"
            >
              {link.name}
            </a>
          ))}
          {/* Replaced 'Book a Table' with a simple 'Call Us' for desktop to maintain balance, or just removed if strict */}
          <a 
            href="tel:09822281144" 
            className="hidden lg:flex items-center space-x-2 text-amber-500 hover:text-white transition-colors text-sm font-bold ml-4"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1.01-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>09822281144</span>
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      <div 
        className={`md:hidden bg-[#1a1a1a] absolute top-full left-0 right-0 py-8 border-t border-white/10 transition-all duration-300 shadow-2xl ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'
        }`}
      >
        <nav className="flex flex-col space-y-6 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={`#${link.href}`} 
              className="text-lg uppercase tracking-widest hover:text-amber-500 font-bold"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:09822281144" 
            className="bg-red-800 text-white px-10 py-3 rounded-full font-bold shadow-lg border border-amber-500/30"
          >
            Call Now
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
