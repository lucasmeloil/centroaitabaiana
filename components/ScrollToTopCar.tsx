import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

const ScrollToTopCar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);

  // Toggle visibility based on scroll position
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    setIsLaunching(true);

    // Scroll to top shortly after animation starts to sync with the "launch"
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }, 300);

    // Reset animation state after it completes
    setTimeout(() => {
      setIsLaunching(false);
    }, 1500);
  };

  return (
    <div className={`fixed bottom-24 md:bottom-8 right-4 md:right-8 z-40 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <button
        onClick={scrollToTop}
        disabled={isLaunching}
        className={`relative group flex items-center justify-center w-14 h-14 rounded-full bg-brandRed shadow-[0_0_20px_rgba(230,0,0,0.6)] border-2 border-white/20 hover:bg-red-700 transition-colors focus:outline-none ${isLaunching ? 'pointer-events-none' : ''}`}
        aria-label="Voltar ao topo"
      >
        {/* The Car Icon Container */}
        <div className={`transition-all duration-300 ${isLaunching ? 'animate-drive-off' : 'group-hover:-translate-y-1'}`}>
          {/* Custom SVG for a Top-Down Sports Car Look */}
          <svg 
            viewBox="0 0 24 24" 
            fill="currentColor" 
            className="w-8 h-8 text-white transform rotate-0"
          >
             <path d="M12 2L14.5 5H18.5C19.6 5 20.5 5.9 20.5 7V17C20.5 18.1 19.6 19 18.5 19H17V21C17 21.6 16.6 22 16 22H14C13.4 22 13 21.6 13 21V19H11V21C11 21.6 10.6 22 10 22H8C7.4 22 7 21.6 7 21V19H5.5C4.4 19 3.5 18.1 3.5 17V7C3.5 5.9 4.4 5 5.5 5H9.5L12 2Z" stroke="white" strokeWidth="1" strokeLinejoin="round" />
             <path d="M12 6L10 8H14L12 6Z" fill="#333" /> {/* Windshield */}
             <line x1="6" y1="19" x2="6" y2="17" stroke="#333" strokeWidth="2"/> {/* Rear Detail */}
             <line x1="18" y1="19" x2="18" y2="17" stroke="#333" strokeWidth="2"/>
          </svg>
        </div>

        {/* Dust Effect Particles (Only visible when launching) */}
        {isLaunching && (
          <>
            <div className="absolute bottom-0 left-2 w-3 h-3 bg-gray-400 rounded-full animate-dust opacity-0" style={{ animationDelay: '0.1s' }}></div>
            <div className="absolute bottom-0 right-2 w-4 h-4 bg-gray-500 rounded-full animate-dust opacity-0" style={{ animationDelay: '0.2s' }}></div>
            <div className="absolute -bottom-2 left-1/2 w-5 h-5 bg-gray-300 rounded-full animate-dust opacity-0" style={{ animationDelay: '0s' }}></div>
          </>
        )}
        
        {/* Tooltip / Arrow (Hidden during launch) */}
        {!isLaunching && (
          <div className="absolute -top-1 opacity-0 group-hover:opacity-100 transition-opacity">
             <ChevronUp size={12} className="text-white animate-bounce" />
          </div>
        )}
      </button>
    </div>
  );
};

export default ScrollToTopCar;