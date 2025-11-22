import React from 'react';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-gray-400 border-t border-gray-900 font-roboto pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center text-center md:text-left">
          
          {/* Brand / Logo */}
          <div className="flex flex-col items-center md:items-start">
            <div className="mb-4">
               <img 
                src="/logo.png" 
                alt="Centro Automotivo Itabaiana" 
                className="h-16 md:h-20 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  // Fallback text if needed, though usually handled by Navbar logic or just alt text
                }}
              />
            </div>
            <p className="text-sm max-w-xs leading-relaxed text-gray-500">
              Especialistas em manutenção automotiva. Tecnologia, transparência e confiança para o seu veículo em Itabaiana/SE.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 font-orbitron text-sm">
            <button className="text-gray-400 hover:text-brandRed transition-colors hover:underline decoration-brandRed underline-offset-4 bg-transparent border-none cursor-pointer">Política de Privacidade</button>
            <span className="hidden md:inline text-gray-800">|</span>
            <button className="text-gray-400 hover:text-brandRed transition-colors hover:underline decoration-brandRed underline-offset-4 bg-transparent border-none cursor-pointer">Termos de Uso</button>
            <span className="hidden md:inline text-gray-800">|</span>
             <a href="#contato" className="text-gray-400 hover:text-brandRed transition-colors hover:underline decoration-brandRed underline-offset-4">Fale Conosco</a>
          </div>

          {/* Social */}
          <div className="flex justify-center md:justify-end space-x-4">
            <a href="#" className="group w-12 h-12 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-brandRed hover:border-brandRed transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-red-600/30">
              <Instagram size={22} className="text-gray-400 group-hover:text-white transition-colors" />
            </a>
            <a href="#" className="group w-12 h-12 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-brandRed hover:border-brandRed transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-red-600/30">
              <Facebook size={22} className="text-gray-400 group-hover:text-white transition-colors" />
            </a>
            <a href="#" className="group w-12 h-12 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center hover:bg-brandRed hover:border-brandRed transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-red-600/30">
              <MessageCircle size={22} className="text-gray-400 group-hover:text-white transition-colors" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-900/50 pt-6">
        <p className="text-center text-xs text-gray-600">
          &copy; {new Date().getFullYear()} Centro Automotivo Itabaiana. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;