"use client";

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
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
    <div id="cotizador" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <Calculator className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4">
            Calcula tu inversión
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Personaliza tu proyecto según tus necesidades y obtén una cotización instantánea.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Selecciona tus funcionalidades</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {features.map((feature) => (
                  <div key={feature.id} className="space-y-2">
                    <div className="flex items-start space-x-3 p-4 rounded-lg border hover:bg-gray-50 transition-colors">
                      <Checkbox
                        id={feature.id}
                        checked={selectedFeatures.includes(feature.id)}
                        onCheckedChange={() => toggleFeature(feature.id)}
                        disabled={feature.required}
                        className="mt-1"
                      />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <label
                            htmlFor={feature.id}
                            className="text-lg font-semibold cursor-pointer"
                          >
                            {feature.name}
                          </label>
                          {feature.required && (
                            <Badge variant="outline" className="text-xs">
                              Obligatorio
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm">{feature.description}</p>
                        <p className="text-blue-600 font-semibold">
                          {feature.required 
                            ? `$${feature.price.toLocaleString('en-US')} USD` 
                            : `+$${feature.price.toLocaleString('en-US')} USD`
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-xl">Resumen del proyecto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-sm text-gray-600">Precio total estimado</p>
                      <p className="text-2xl font-bold text-green-600">
                        ${totalPrice.toLocaleString('en-US')} USD
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm text-gray-600">Tiempo de entrega</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {estimatedWeeks} semana{estimatedWeeks > 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                </div>

                <Button 
                  size="lg" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  asChild
                >
                  <a 
                    href={`https://wa.me/5211234567890?text=${encodeURIComponent(
                      `¡Hola! Estoy interesado en cotizar un proyecto con las siguientes características:%0A%0A` +
                      `Funcionalidades seleccionadas:%0A` +
                      selectedFeatures.map(id => {
                        const feature = features.find(f => f.id === id);
                        return `• ${feature?.name} ($${feature?.price.toLocaleString('en-US')} USD)`;
                      }).join('%0A') +
                      `%0A%0APrecio total estimado: $${totalPrice.toLocaleString('en-US')} USD%0A` +
                      `Tiempo estimado: ${estimatedWeeks} semana${estimatedWeeks !== 1 ? 's' : ''}%0A%0A` +
                      `Por favor, contáctame para más información.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ¡Quiero este proyecto!
                  </a>
                </Button>

                <p className="text-xs text-gray-500 text-center">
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