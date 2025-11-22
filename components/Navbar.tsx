import React, { useState, useEffect } from 'react';
import { Home, Wrench, Activity, MapPin, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#inicio', icon: <Home size={20} /> },
    { name: 'Serviços', href: '#servicos', icon: <Wrench size={20} /> },
    { name: 'Diagnóstico', href: '#diagnostico', icon: <Activity size={20} /> },
    { name: 'Localização', href: '#localizacao', icon: <MapPin size={20} /> },
    { name: 'Contato', href: '#contato', icon: <Phone size={20} /> },
  ];

  return (
    <>
      {/* Desktop/Top Navbar */}
      <nav
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg border-b border-red-900/30' : 'bg-gradient-to-b from-black/90 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#inicio" className="flex items-center gap-2 group">
                <img 
                  src="/logo.png" 
                  alt="Centro Automotivo Itabaiana" 
                  className="h-12 md:h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = '<span class="font-orbitron font-bold text-xl text-white tracking-wider">CENTRO AUTO <span class="text-brandRed">ITABAIANA</span></span>';
                  }}
                />
              </a>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="flex items-center gap-2 text-gray-300 hover:text-brandRed hover:bg-white/5 transition-all duration-200 px-4 py-2 rounded-md text-sm font-medium font-orbitron border border-transparent hover:border-brandRed/30"
                  >
                    {link.icon}
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation - ICON ONLY */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-black/95 backdrop-blur-xl border-t border-gray-800 z-50 safe-pb">
        <div className="flex justify-around items-center px-4 py-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              aria-label={link.name}
              className="flex flex-col items-center justify-center w-full text-gray-400 hover:text-brandRed transition-colors group relative py-2"
            >
              <div className="transition-transform duration-200 group-hover:scale-125 group-active:scale-95">
                {/* Increased icon size for better touch targets since text is removed */}
                {React.cloneElement(link.icon as React.ReactElement, { size: 28 })}
              </div>
              
              {/* Visual indicator dot for touch feedback (aesthetic only) */}
              <div className="absolute bottom-0 w-1 h-1 bg-brandRed rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_5px_rgba(220,38,38,0.8)]"></div>
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;