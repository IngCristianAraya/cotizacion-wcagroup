"use client";

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useDeviceDetect } from '@/hooks/useDeviceDetect'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Calculator, 
  Clock, 
  DollarSign, 
  CheckCircle, 
  ShieldCheck, 
  TrendingUp, 
  MapPin, 
  FileText, 
  LayoutDashboard, 
  MessageSquare 
} from 'lucide-react';
import { FeatureCheckbox } from './FeatureCheckbox';
import { RoiBreakdown } from './RoiBreakdown';

// Constantes para el cálculo de ROI
const MONTHLY_CLIENTS = 10;
const MONTHLY_SHIPMENTS = 15; // 1.5 envíos por cliente
const AVERAGE_ORDER_VALUE = 1300; // USD
const PROFIT_MARGIN = 0.3; // 30%

interface RoiImpact {
  clientRetentionIncrease?: number; // % de aumento en retención de clientes
  orderValueIncrease?: number; // % de aumento en valor promedio de pedido
  conversionRateIncrease?: number; // % de aumento en tasa de conversión
  costReduction?: number; // Reducción de costos operativos (USD/mes)
  timeSavings?: number; // Horas ahorradas por mes
  timeValue?: number; // Valor monetario del tiempo ahorrado (USD/hora)
}

interface Feature {
  id: string;
  name: string;
  price: number;
  required?: boolean;
  recommended?: boolean;
  description: string;
  category: 'sistema' | 'web' | 'comunicacion' | 'marketing' | 'analitica';
  requires?: string[];
  roiImpact: RoiImpact;
}

const features: Feature[] = [
  {
    id: 'tracking',
    name: 'Sistema de Tracking Avanzado',
    price: 2500,
    required: true,
    description: 'Seguimiento en tiempo real con mapa interactivo, historial de rutas y notificaciones de estado',
    category: 'sistema',
    roiImpact: {
      clientRetentionIncrease: 0.15,  // 15% más de retención
      costReduction: 800,            // Ahorro en seguimiento manual
      timeSavings: 20,               // Horas ahorradas al mes
      timeValue: 15                  // Valor por hora del personal
    }
  },
  {
    id: 'quoter',
    name: 'Cotizador Interactivo',
    price: 1800,
    description: 'Sistema de cotizaciones personalizado con generación de PDF y envío automático por correo',
    category: 'sistema',
    roiImpact: {
      conversionRateIncrease: 0.25,   // 25% más de conversiones
      timeSavings: 15,               // Horas ahorradas al mes
      timeValue: 15,                 // Valor por hora del personal
      orderValueIncrease: 0.10       // 10% de aumento en valor promedio
    }
  },
  {
    id: 'landing',
    name: 'Landing Page',
    price: 1200,
    description: 'Diseño y desarrollo de página de aterrizaje con formulario de contacto y CTA',
    category: 'web',
    roiImpact: {
      conversionRateIncrease: 0.20,   // 20% más de conversiones
      clientRetentionIncrease: 0.10,  // 10% más de retención
      timeSavings: 10,               // Horas ahorradas al mes
      timeValue: 15                  // Valor por hora del personal
    }
  },
  {
    id: 'admin',
    name: 'Panel de Administración',
    price: 3000,
    description: 'Panel de control para gestionar clientes, vehículos, rutas y reportes',
    category: 'sistema',
    roiImpact: {
      timeSavings: 40,               // Horas ahorradas al mes
      timeValue: 15,                 // Valor por hora del personal
      costReduction: 1000,           // Reducción de costos operativos
      clientRetentionIncrease: 0.05  // 5% más de retención por mejor servicio
    }
  },
  {
    id: 'whatsapp',
    name: 'Notificaciones WhatsApp',
    price: 1000,
    description: 'Integración con WhatsApp para notificaciones de estado y actualizaciones',
    category: 'comunicacion',
    roiImpact: {
      clientRetentionIncrease: 0.20,  // 20% más de retención
      timeSavings: 10,               // Horas ahorradas al mes
      timeValue: 15,                 // Valor por hora del personal
      conversionRateIncrease: 0.15    // 15% más de conversiones
    }
  },
  // Módulos de Marketing Digital
  {
    id: 'marketing_basico',
    name: 'Plan de Marketing Básico',
    price: 800,
    description: 'Estrategia de marketing digital básica con Facebook Ads y Google Ads',
    category: 'marketing',
    recommended: true,
    roiImpact: {
      conversionRateIncrease: 0.30,   // 30% más de conversiones
      clientRetentionIncrease: 0.10,  // 10% más de retención
      orderValueIncrease: 0.15,       // 15% de aumento en valor promedio
      costReduction: 300              // Reducción en costos de adquisición
    }
  },
  {
    id: 'facebook_pixel',
    name: 'Implementación Facebook Pixel',
    price: 400,
    description: 'Configuración y seguimiento de conversiones con Facebook Pixel',
    category: 'marketing',
    requires: ['marketing_basico'],
    roiImpact: {
      conversionRateIncrease: 0.15,   // 15% más de conversiones
      costReduction: 200,            // Reducción en costos de adquisición
      orderValueIncrease: 0.10       // 10% de aumento en valor promedio
    }
  },
  {
    id: 'google_analytics',
    name: 'Google Analytics 4',
    price: 300,
    description: 'Configuración básica de GA4 con seguimiento de eventos principales',
    category: 'analitica',
    recommended: true,
    roiImpact: {
      conversionRateIncrease: 0.10,   // 10% más de conversiones
      clientRetentionIncrease: 0.05,  // 5% más de retención
      timeSavings: 5,                // Horas ahorradas al mes
      timeValue: 15                  // Valor por hora del personal
    }
  },
  {
    id: 'seo_basico',
    name: 'SEO Básico',
    price: 500,
    description: 'Optimización básica para motores de búsqueda (meta tags, sitemap, velocidad)',
    category: 'marketing',
    roiImpact: {
      conversionRateIncrease: 0.15,   // 15% más de conversiones
      clientRetentionIncrease: 0.05,  // 5% más de retención
      orderValueIncrease: 0.10,       // 10% de aumento en valor promedio
      costReduction: 200              // Reducción en costos de adquisición
    }
  },
  {
    id: 'email_marketing',
    name: 'Email Marketing',
    price: 600,
    description: 'Configuración de campañas básicas de email marketing',
    category: 'marketing',
    roiImpact: {
      clientRetentionIncrease: 0.25,  // 25% más de retención
      conversionRateIncrease: 0.20,   // 20% más de conversiones
      orderValueIncrease: 0.15,       // 15% de aumento en valor promedio
      timeSavings: 5,                // Horas ahorradas al mes
      timeValue: 15                  // Valor por hora del personal
    }
  }
];

export default function ProjectQuoteCalculator() {
  const { isMobile } = useDeviceDetect();
  // Inicializar con el feature obligatorio ya seleccionado
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(() => {
    const requiredFeatures = features
      .filter(f => f.required || f.recommended)
      .map(f => f.id);
    return requiredFeatures.length > 0 ? requiredFeatures : [];
  });

  const toggleFeature = (featureId: string) => {
    const feature = features.find(f => f.id === featureId);
    if (!feature) return;
    
    if (feature.required) return;
    
    setSelectedFeatures(prev => {
      // Si ya está seleccionado, lo quitamos
      if (prev.includes(featureId)) {
        // Verificar si hay características que dependan de esta
        const dependentFeatures = features
          .filter(f => f.requires?.includes(featureId))
          .map(f => f.id);
        
        // Quitamos la característica y sus dependencias
        return prev.filter(id => id !== featureId && !dependentFeatures.includes(id));
      }
      
      // Si no está seleccionado, la agregamos junto con sus dependencias requeridas
      const newFeatures = [...prev, featureId];
      
      // Agregar dependencias requeridas
      if (feature.requires) {
        feature.requires.forEach(reqId => {
          if (!newFeatures.includes(reqId)) {
            newFeatures.push(reqId);
          }
        });
      }
      
      return newFeatures;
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
    // Tiempo base para configuración inicial y planificación
    const baseWeeks = 2;
    
    // Tiempo por característica (en semanas)
    const featureWeeks: Record<string, number> = {
      // Sistema
      tracking: 4,    // Sistema complejo que requiere integración con mapas
      quoter: 2,      // Lógica de negocio compleja
      admin: 3,       // Panel complejo con múltiples vistas
      
      // Web
      landing: 1,     // Página informativa
      
      // Comunicación
      whatsapp: 1.5,  // Integración con API de WhatsApp
      
      // Marketing
      marketing_basico: 2,  // Estrategia y configuración inicial
      facebook_pixel: 0.5,  // Configuración de píxel
      google_analytics: 0.5,// Configuración de analítica
      seo_basico: 1,       // Optimización básica
      email_marketing: 1.5  // Configuración de automatizaciones
    };

    // Sumar semanas según características seleccionadas
    const totalWeeks = selectedFeatures.reduce((weeks, featureId) => {
      return weeks + (featureWeeks[featureId] || 0);
    }, baseWeeks);

    // Redondear al medio mes más cercano (0.5, 1, 1.5, etc.)
    return Math.ceil(totalWeeks * 2) / 2;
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
                <div className="space-y-6">
                  {/* Sección de Sistema */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Sistema Principal</h3>
                    {features
                      .filter(f => f.category === 'sistema')
                      .map((feature) => (
                        <FeatureCheckbox 
                          key={feature.id}
                          feature={feature}
                          selectedFeatures={selectedFeatures}
                          onToggle={toggleFeature}
                        />
                      ))}
                  </div>

                  {/* Sección de Web */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Sitio Web</h3>
                    {features
                      .filter(f => f.category === 'web')
                      .map((feature) => (
                        <FeatureCheckbox 
                          key={feature.id}
                          feature={feature}
                          selectedFeatures={selectedFeatures}
                          onToggle={toggleFeature}
                        />
                      ))}
                  </div>

                  {/* Sección de Comunicación */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Comunicación</h3>
                    {features
                      .filter(f => f.category === 'comunicacion')
                      .map((feature) => (
                        <FeatureCheckbox 
                          key={feature.id}
                          feature={feature}
                          selectedFeatures={selectedFeatures}
                          onToggle={toggleFeature}
                        />
                      ))}
                  </div>

                  {/* Sección de Marketing Digital */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Marketing Digital</h3>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        Recomendado
                      </Badge>
                    </div>
                    {features
                      .filter(f => f.category === 'marketing' || f.category === 'analitica')
                      .map((feature) => (
                        <FeatureCheckbox 
                          key={feature.id}
                          feature={feature}
                          selectedFeatures={selectedFeatures}
                          onToggle={toggleFeature}
                        />
                      ))}
                    <p className="text-xs text-gray-500 mt-2">
                      * El plan de marketing incluye estrategia, configuración inicial y 1 mes de gestión básica.
                    </p>
                  </div>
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

                {/* Sección de Justificación de la Inversión */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <h3 className="font-semibold text-blue-800 mb-3 text-center">¿Por qué es una buena inversión?</h3>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>Retorno de Inversión (ROI):</strong>
                        <p className="text-gray-600">Sistemas similares han generado ahorros de hasta 40% en costos operativos y aumentos del 30% en eficiencia.</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <Clock className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>Tiempo de Desarrollo:</strong>
                        <p className="text-gray-600">Nuestro equipo especializado garantiza entrega en {estimatedWeeks} semanas con los más altos estándares de calidad.</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <ShieldCheck className="h-5 w-5 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>Soporte Incluido:</strong>
                        <p className="text-gray-600">3 meses de soporte post-implementación sin costo adicional y garantía de funcionamiento.</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <TrendingUp className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <div>
                        <strong>Escalabilidad:</strong>
                        <p className="text-gray-600">Solución diseñada para crecer con su negocio, sin costos ocultos ni limitaciones técnicas.</p>
                      </div>
                    </li>
                  </ul>
                </div>

                {/* Desglose de Tiempos */}
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-semibold text-gray-800 mb-2">Tiempo estimado por módulo:</h4>
                  <ul className="space-y-2 text-sm">
                    {selectedFeatures.map(featureId => {
                      const feature = features.find(f => f.id === featureId);
                      const featureIcons: Record<string, JSX.Element> = {
                        tracking: <MapPin className="h-4 w-4 mr-2" />,
                        quoter: <FileText className="h-4 w-4 mr-2" />,
                        landing: <LayoutDashboard className="h-4 w-4 mr-2" />,
                        admin: <LayoutDashboard className="h-4 w-4 mr-2" />,
                        whatsapp: <MessageSquare className="h-4 w-4 mr-2" />
                      };
                      const featureWeeks: Record<string, number> = {
                        tracking: 4,
                        quoter: 2,
                        landing: 1,
                        admin: 3,
                        whatsapp: 1.5
                      };
                      
                      return (
                        <li key={featureId} className="flex items-center text-gray-700">
                          {featureIcons[featureId]}
                          <span className="flex-1">{feature?.name}</span>
                          <span className="text-blue-600 font-medium">{featureWeeks[featureId]} semanas</span>
                        </li>
                      );
                    })}
                    <li className="flex items-center text-gray-700 pt-2 border-t border-gray-200 mt-2">
                      <Clock className="h-4 w-4 mr-2 text-blue-500" />
                      <span className="flex-1 font-medium">Tiempo total estimado</span>
                      <span className="text-blue-600 font-bold">{estimatedWeeks} semanas</span>
                    </li>
                  </ul>
                </div>

                <p className="text-xs text-gray-500 text-center px-2 mt-4">
                  * Los precios y plazos son estimados. Cotización final tras análisis detallado.
                </p>
                
                {/* ROI Breakdown Section */}
                <RoiBreakdown 
                  selectedFeatures={selectedFeatures}
                  totalPrice={totalPrice}
                />
                
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}