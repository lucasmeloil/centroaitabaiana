import React from 'react';
import { CalendarCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1974&auto=format&fit=crop"
          alt="Oficina Mecânica Moderna"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-red-900/40"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left w-full">
        <div className="md:w-2/3 lg:w-1/2">
          <h1 className="font-orbitron text-4xl md:text-6xl font-bold text-white leading-tight mb-6 drop-shadow-lg">
            Seu carro em <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700 filter drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">
              BOAS MÃOS.
            </span>
          </h1>
          <p className="font-roboto text-lg md:text-xl text-gray-300 mb-8 border-l-4 border-brandRed pl-4">
            Especialistas em veículos leves com atendimento rápido, técnico e confiável em Itabaiana/SE.
            Tecnologia de ponta para o seu conforto.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#contato"
              className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-brandRed font-orbitron rounded-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 shadow-[0_0_15px_rgba(220,38,38,0.5)] hover:shadow-[0_0_25px_rgba(220,38,38,0.7)]"
            >
              <CalendarCheck className="mr-2 group-hover:rotate-12 transition-transform" />
              AGENDAR SERVIÇO
              <div className="absolute inset-0 -z-10 bg-brandRed blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-200"></div>
            </a>
            
            <a
              href="#servicos"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-red-400 transition-all duration-200 border border-red-500/50 bg-black/50 backdrop-blur-sm font-orbitron rounded-sm hover:bg-red-900/30 hover:text-white hover:border-red-400"
            >
              CONHECER SERVIÇOS
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-brandRed rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-brandRed rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;