import React from 'react';
import { Star, Quote } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const testimonials = [
  {
    id: 1,
    name: 'Rafael Santos',
    location: 'Itabaiana, SE',
    text: 'Serviço rápido e honesto. Meu carro estava com um barulho na suspensão que ninguém resolvia. Aqui encontraram e consertaram em um dia.',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 2,
    name: 'Juliana Oliveira',
    location: 'Lagarto, SE',
    text: 'Equipe técnica excelente. Recomendo! O atendimento foi super transparente e me explicaram tudo o que seria feito no carro.',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: 3,
    name: 'Marcos Lima',
    location: 'Itabaiana, SE',
    text: 'Melhor oficina da região. Preço justo e peças de qualidade. Fiz a revisão completa antes de viajar e o carro ficou perfeito.',
    avatar: 'https://randomuser.me/api/portraits/men/85.jpg',
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold mb-4">
              O QUE DIZEM <span className="text-brandRed">NOSSOS CLIENTES</span>
            </h2>
            <div className="w-24 h-1 bg-brandRed mx-auto shadow-[0_0_10px_rgba(220,38,38,0.8)]"></div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <RevealOnScroll key={item.id} delay={index * 100} className="h-full">
              <div
                className="bg-gray-800/40 backdrop-blur-md border border-gray-700 p-8 rounded-xl relative hover:border-red-500/50 transition-all duration-300 flex flex-col h-full"
              >
                <Quote className="absolute top-4 right-4 text-red-600/20 w-12 h-12" />
                
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-14 h-14 rounded-full border-2 border-brandRed"
                  />
                  <div>
                    <h4 className="font-orbitron font-bold text-lg">{item.name}</h4>
                    <p className="text-red-400 text-sm">{item.location}</p>
                  </div>
                </div>

                <div className="flex mb-4 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>

                <p className="font-roboto text-gray-300 italic flex-grow">
                  "{item.text}"
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;