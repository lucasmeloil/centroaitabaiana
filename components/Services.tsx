import React from 'react';
import { Droplet, Settings, Disc, Laptop, ClipboardCheck } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const services = [
  {
    id: 1,
    title: 'Troca de Óleo e Filtros',
    description: 'Lubrificantes de alta performance para garantir a vida útil do motor.',
    icon: <Droplet className="w-10 h-10 text-brandRed" />,
  },
  {
    id: 2,
    title: 'Alinhamento 3D',
    description: 'Tecnologia de precisão para estabilidade e economia de pneus.',
    icon: <Settings className="w-10 h-10 text-brandRed" />,
  },
  {
    id: 3,
    title: 'Freios e Suspensão',
    description: 'Manutenção completa do sistema de segurança e conforto do veículo.',
    icon: <Disc className="w-10 h-10 text-brandRed" />,
  },
  {
    id: 4,
    anchor: 'diagnostico', // Anchor for linking
    title: 'Diagnóstico Eletrônico',
    description: 'Scanners de última geração para identificar falhas com precisão.',
    icon: <Laptop className="w-10 h-10 text-brandRed" />,
  },
  {
    id: 5,
    title: 'Revisão Preventiva',
    description: 'Checklist completo para viajar com segurança e tranquilidade.',
    icon: <ClipboardCheck className="w-10 h-10 text-brandRed" />,
  },
];

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-20 bg-deepDark relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-white mb-4">
              NOSSOS <span className="text-brandRed">SERVIÇOS</span>
            </h2>
            <div className="w-24 h-1 bg-brandRed mx-auto shadow-[0_0_10px_rgba(220,38,38,0.8)]"></div>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto font-roboto">
              Soluções completas para manutenção corretiva e preventiva do seu veículo.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <RevealOnScroll key={service.id} delay={index * 100} className="h-full">
              <div
                id={service.anchor || undefined}
                className={`group relative p-8 bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl hover:border-red-500/50 transition-all duration-300 hover:-translate-y-2 h-full flex flex-col ${service.anchor ? 'scroll-mt-32' : ''}`}
              >
                <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                
                <div className="bg-gray-800/50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner border border-gray-700 group-hover:border-red-500/30">
                  {service.icon}
                </div>
                
                <h3 className="font-orbitron text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors">
                  {service.title}
                </h3>
                
                <p className="font-roboto text-gray-400 leading-relaxed flex-grow">
                  {service.description}
                </p>
                
                <div className="mt-6 w-8 h-1 bg-gray-700 group-hover:bg-brandRed group-hover:w-16 transition-all duration-300"></div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;