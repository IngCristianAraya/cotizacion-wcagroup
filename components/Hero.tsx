"use client";

import { Button } from '@/components/ui/button'
import { ArrowDown } from 'lucide-react'

export default function Hero() {
  const scrollToCalculator = () => {
    const element = document.getElementById('cotizador');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 text-white flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Tu próximo sistema logístico{' '}
          <span className="text-yellow-300">no será un WordPress</span>{' '}
          lento.
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
          Te entrego un sistema moderno, estable y escalable — con tracking, 
          cotizador y más funcionalidades que realmente aportan valor.
        </p>

        <Button 
          onClick={scrollToCalculator}
          size="lg"
          className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 text-lg px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105"
        >
          Ver mi propuesta personalizada
          <ArrowDown className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  );
}