import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Loader } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    model: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', phone: '', model: '', message: '' });
      
      // Reset success message after a delay
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-20 bg-white text-gray-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info - AGORA COM ID LOCALIZACAO */}
            <div id="localizacao" className="scroll-mt-32">
              <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                FALE CONOSCO OU <br />
                <span className="text-brandRed">FAÇA UMA VISITA</span>
              </h2>
              <p className="font-roboto text-lg text-gray-600 mb-8">
                Estamos prontos para atender você. Preencha o formulário ou venha tomar um café enquanto cuidamos do seu carro.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <MapPin className="text-brandRed w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold font-orbitron text-gray-900">Endereço</h4>
                    <p className="text-gray-600">Rua Central, nº 456<br />Centro, Itabaiana/SE</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <Phone className="text-brandRed w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold font-orbitron text-gray-900">Telefone / WhatsApp</h4>
                    <p className="text-gray-600">(79) 9999-9999</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <Mail className="text-brandRed w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold font-orbitron text-gray-900">E-mail</h4>
                    <p className="text-gray-600">contato@centroautomotivoitab.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <Clock className="text-brandRed w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold font-orbitron text-gray-900">Horário de Atendimento</h4>
                    <p className="text-gray-600">Seg - Sex: 08:00 - 18:00<br />Sáb: 08:00 - 12:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form - AGORA COM ID CONTATO */}
            <div id="contato" className="bg-gray-50 p-8 rounded-2xl shadow-xl border border-gray-200 relative overflow-hidden scroll-mt-32">
              {isSuccess ? (
                <div className="absolute inset-0 bg-white z-10 flex flex-col items-center justify-center text-center p-8 animate-fadeIn">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="text-green-600 w-10 h-10" />
                  </div>
                  <h3 className="font-orbitron text-2xl font-bold text-gray-900 mb-2">Mensagem Enviada!</h3>
                  <p className="text-gray-600">Recebemos sua solicitação. Entraremos em contato o mais breve possível.</p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="mt-6 px-6 py-2 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Enviar Nova Mensagem
                  </button>
                </div>
              ) : null}

              <h3 className="font-orbitron text-2xl font-bold mb-6 text-gray-900">Solicitar Orçamento</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brandRed focus:border-transparent outline-none transition-all"
                    placeholder="Seu nome"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brandRed focus:border-transparent outline-none transition-all"
                      placeholder="(79) 99999-9999"
                    />
                  </div>
                  <div>
                    <label htmlFor="model" className="block text-sm font-medium text-gray-700 mb-1">Modelo do Veículo</label>
                    <input
                      type="text"
                      id="model"
                      name="model"
                      required
                      value={formData.model}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brandRed focus:border-transparent outline-none transition-all"
                      placeholder="Ex: Gol 1.6 2015"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Mensagem</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brandRed focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Descreva o problema ou o serviço desejado..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex items-center justify-center gap-2 bg-brandRed hover:bg-red-700 text-white font-orbitron font-bold py-4 rounded-lg shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transition-all duration-300 transform hover:-translate-y-1 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? (
                    <Loader className="animate-spin" size={18} />
                  ) : (
                    <>
                      <Send size={18} />
                      ENVIAR SOLICITAÇÃO
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default Contact;