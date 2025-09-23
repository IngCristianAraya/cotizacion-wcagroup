'use client';

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Phone, MessageCircle, Star } from 'lucide-react'
import { useDeviceDetect } from '@/hooks/useDeviceDetect'

export default function CtaSection() {
  const { isMobile } = useDeviceDetect();
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Listo para dejar atrás WordPress?
          </h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Te entrego un sistema que realmente aporta valor a tu negocio. 
            Sin plugins rotos, sin lentitud, sin limitaciones.
          </p>
        </div>

        <Card className="bg-white/10 backdrop-blur-sm border-white/20 mb-12">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center">
                <Star className="h-8 w-8 text-yellow-400 mb-2" />
                <h3 className="font-semibold mb-1">100% Personalizado</h3>
                <p className="text-sm text-blue-100">Ajustado a tus necesidades exactas</p>
              </div>
              <div className="flex flex-col items-center">
                <Phone className="h-8 w-8 text-yellow-400 mb-2" />
                <h3 className="font-semibold mb-1">Soporte Directo</h3>
                <p className="text-sm text-blue-100">Comunicación directa conmigo</p>
              </div>
              <div className="flex flex-col items-center">
                <MessageCircle className="h-8 w-8 text-yellow-400 mb-2" />
                <h3 className="font-semibold mb-1">Sin Sorpresas</h3>
                <p className="text-sm text-blue-100">Precio fijo, alcance definido</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <a 
            href={isMobile 
              ? `https://wa.me/51901426737?text=${encodeURIComponent('¡Hola!\n\nEstoy interesado en agendar una llamada gratuita para conocer más sobre tus servicios de desarrollo.')}`
              : `https://web.whatsapp.com/send?phone=51901426737&text=${encodeURIComponent('¡Hola!\n\nEstoy interesado en agendar una llamada gratuita para conocer más sobre tus servicios de desarrollo.')}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-yellow-400 hover:bg-yellow-500 text-blue-900 text-xl px-12 py-6 rounded-full font-bold transition-all duration-300 hover:scale-105 shadow-2xl"
          >
            <Phone className="mr-3 h-6 w-6" />
            Agendar llamada gratuita
          </a>

          <p className="text-blue-200 text-sm max-w-2xl mx-auto">
            <strong>Sin compromiso.</strong> Te explico todo el proceso, revisamos tus necesidades específicas 
            y ajustamos el alcance a tu presupuesto. La llamada es 100% gratuita.
          </p>
        </div>

        <div className="mt-16 pt-8 border-t border-white/20">
          <p className="text-blue-200 text-sm">
            💼 <a href="https://mi-portafolio-one-vert.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-white hover:underline font-medium">Desarrollador freelance</a> especializado en sistemas logísticos • 
            🚀 +5 años de experiencia • 
            ⭐ 100% de clientes satisfechos
          </p>
        </div>
      </div>
    </section>
  );
}