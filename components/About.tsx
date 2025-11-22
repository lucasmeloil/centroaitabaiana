import React from 'react';
import { CheckCircle } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-20 bg-white text-gray-900 overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            {/* Text Content */}
            <div className="lg:w-1/2 order-2 lg:order-1">
              <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                EXCELÊNCIA EM <br/>
                <span className="text-brandRed">CADA DETALHE</span>
              </h2>
              <p className="font-roboto text-lg text-gray-600 mb-6 leading-relaxed">
                Com estrutura moderna e equipe especializada, o <span className="font-bold text-brandRed">Centro Automotivo Itabaiana</span> é referência em manutenção de veículos leves na região. 
              </p>
              <p className="font-roboto text-lg text-gray-600 mb-8 leading-relaxed">
                Nosso compromisso vai além do conserto; focamos na sua segurança e na longevidade do seu carro. Trabalhamos com transparência total, peças originais e garantia em todos os serviços.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  'Equipe técnica certificada',
                  'Peças de primeira linha',
                  'Atendimento transparente',
                  'Garantia de serviço'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 font-roboto font-medium text-gray-800">
                    <CheckCircle className="text-brandRed w-6 h-6" />
                    {item}
                  </li>
                ))}
              </ul>

              <a href="#contato" className="inline-block px-8 py-3 bg-gray-900 text-white font-orbitron font-bold rounded hover:bg-brandRed transition-colors shadow-lg">
                FALE COM UM ESPECIALISTA
              </a>
            </div>

            {/* Image Content */}
            <div className="lg:w-1/2 order-1 lg:order-2 relative">
              <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl transform lg:rotate-3 transition-transform hover:rotate-0 duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?q=80&w=2070&auto=format&fit=crop" 
                  alt="Mecânico trabalhando" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-red-600/10 hover:bg-transparent transition-colors"></div>
              </div>
              {/* Decorative background element */}
              <div className="absolute top-10 -right-10 w-full h-full bg-gray-200 -z-0 rounded-lg lg:rotate-3 hidden lg:block"></div>
            </div>

          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default About;