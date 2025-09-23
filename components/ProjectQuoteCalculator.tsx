"use client";

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { useDeviceDetect } from '@/hooks/useDeviceDetect'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calculator, Clock, DollarSign } from 'lucide-react'

interface Feature {
  id: string;
  name: string;
  price: number;
  required?: boolean;
  description: string;
}

const features: Feature[] = [
  {
    id: 'tracking',
    name: 'Sistema de Tracking',
    price: 1800,
    required: true,
    description: 'Seguimiento en tiempo real, timeline y mapa interactivo'
  },
  {
    id: 'quoter',
    name: 'Cotizador interactivo',
    price: 1200,
    description: 'Calculadora automática de precios para tus servicios'
  },
  {
    id: 'landing',
    name: 'Landing page corporativa',
    price: 800,
    description: 'Página de ventas profesional y optimizada para conversión'
  },
  {
    id: 'admin',
    name: 'Panel de administración',
    price: 1000,
    description: 'Dashboard completo para gestionar órdenes y clientes'
  },
  {
    id: 'whatsapp',
    name: 'Notificaciones por WhatsApp',
    price: 700,
    description: 'Automatización de mensajes y updates por WhatsApp'
  }
];

export default function ProjectQuoteCalculator() {
  const { isMobile } = useDeviceDetect();
  // Inicializar con el feature obligatorio ya seleccionado
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(() => {
    const requiredFeature = features.find(f => f.required);
    return requiredFeature ? [requiredFeature.id] : [];
  });

  const toggleFeature = (featureId: string) => {
    const feature = features.find(f => f.id === featureId);
    if (!feature) return;
    
    // Si es requerido, no hacer nada
    if (feature.required) return;
    
    setSelectedFeatures(prev => {
      // Si ya está seleccionado, lo quitamos
      if (prev.includes(featureId)) {
        return prev.filter(id => id !== featureId);
      }
      // Si no está seleccionado, lo añadimos
      return [...prev, featureId];
    });
  };
  
  // Para depuración
  console.log('Features seleccionados:', selectedFeatures);

  const calculateTotal = () => {
    const total = selectedFeatures.reduce((total, featureId) => {
      const feature = features.find(f => f.id === featureId);
      return total + (feature?.price || 0);
    }, 0);
    console.log('Total calculado:', total);
    return total;
  };

  const calculateWeeks = () => {
    const baseWeeks = 3;
    const additionalFeatures = selectedFeatures.length - 1; // Excluding required tracking
    const extraWeeks = Math.ceil(additionalFeatures / 2);
    return baseWeeks + extraWeeks;
  };

  const totalPrice = calculateTotal();
  const estimatedWeeks = calculateWeeks();

  return (
    <div id="cotizador" className="py-10 md:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <Calculator className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600 mx-auto mb-3 sm:mb-4" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 md:mb-4">
            Calcula tu inversión
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
            Personaliza tu proyecto según tus necesidades y obtén una cotización instantánea.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <CardHeader className="px-4 sm:px-6">
                <CardTitle className="text-xl sm:text-2xl">Selecciona tus funcionalidades</CardTitle>
              </CardHeader>
              <CardContent className="p-0 sm:p-2 md:p-4">
                <div className="space-y-3 sm:space-y-4">
                  {features.map((feature) => (
                    <div key={feature.id} className="space-y-2">
                      <div className="flex items-start space-x-2 sm:space-x-3 p-3 sm:p-4 rounded-lg border hover:bg-gray-50 transition-colors">
                      <Checkbox
                        id={feature.id}
                        checked={selectedFeatures.includes(feature.id)}
                        onCheckedChange={() => toggleFeature(feature.id)}
                        disabled={feature.required}
                        className="mt-1"
                      />
                      <div className="flex-1 space-y-1">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                          <label
                            htmlFor={feature.id}
                            className="text-base sm:text-lg font-semibold cursor-pointer"
                          >
                            {feature.name}
                          </label>
                          {feature.required && (
                            <Badge variant="outline" className="text-xs w-fit">
                              Obligatorio
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm">{feature.description}</p>
                        <p className="text-blue-600 font-semibold text-sm sm:text-base">
                          {feature.required 
                            ? `$${feature.price.toLocaleString('en-US')} USD` 
                            : `+$${feature.price.toLocaleString('en-US')} USD`
                          }
                        </p>
                      </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:sticky lg:top-4 h-fit">
            <Card className="shadow-lg">
              <CardHeader className="px-4 py-3 sm:px-6 sm:py-4">
                <CardTitle className="text-lg sm:text-xl">Resumen del proyecto</CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600">Precio total estimado</p>
                      <p className="text-xl sm:text-2xl font-bold text-green-600">
                        ${totalPrice.toLocaleString('en-US')} USD
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600">Tiempo de entrega</p>
                      <p className="text-xl sm:text-2xl font-bold text-blue-600">
                        {estimatedWeeks} semana{estimatedWeeks > 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                </div>

                <Button 
                  size="lg" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-base sm:text-lg py-2 sm:py-3"
                  asChild
                >
                  <a 
                    href={
                      isMobile 
                        ? `https://wa.me/51901426737?text=${encodeURIComponent(
                            `*¡Hola!* 👋\n\n` +
                            `*Solicitud de cotización de proyecto*\n\n` +
                            `*Funcionalidades seleccionadas:*\n` +
                            selectedFeatures.map(id => {
                              const feature = features.find(f => f.id === id);
                              return `• *${feature?.name}* - $${feature?.price.toLocaleString('en-US')} USD`;
                            }).join('\n') +
                            `\n\n` +
                            `*Resumen de la cotización*\n` +
                            `💰 *Precio total estimado:* $${totalPrice.toLocaleString('en-US')} USD\n` +
                            `⏱ *Tiempo estimado:* ${estimatedWeeks} semana${estimatedWeeks !== 1 ? 's' : ''}\n\n` +
                            `_Por favor, contáctame para más información y coordinar los siguientes pasos._`
                          )}`
                        : `https://web.whatsapp.com/send?phone=51901426737&text=${encodeURIComponent(
                            `*¡Hola!* 👋\n\n` +
                            `*Solicitud de cotización de proyecto*\n\n` +
                            `*Funcionalidades seleccionadas:*\n` +
                            selectedFeatures.map(id => {
                              const feature = features.find(f => f.id === id);
                              return `• *${feature?.name}* - $${feature?.price.toLocaleString('en-US')} USD`;
                            }).join('\n') +
                            `\n\n` +
                            `*Resumen de la cotización*\n` +
                            `💰 *Precio total estimado:* $${totalPrice.toLocaleString('en-US')} USD\n` +
                            `⏱ *Tiempo estimado:* ${estimatedWeeks} semana${estimatedWeeks !== 1 ? 's' : ''}\n\n` +
                            `_Por favor, contáctame para más información y coordinar los siguientes pasos._`
                          )}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full"
                  >
                    ¡Quiero este proyecto!
                  </a>
                </Button>

                <p className="text-xs text-gray-500 text-center px-2">
                  * Los precios son estimados. Cotización final tras análisis detallado.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}