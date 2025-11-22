import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTopCar from './components/ScrollToTopCar';

const App: React.FC = () => {
  return (
    <div className="font-roboto bg-deepDark min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow relative">
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ScrollToTopCar />
    </div>
  );
};

export default App;