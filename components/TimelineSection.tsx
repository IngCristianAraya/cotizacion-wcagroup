import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Clock } from 'lucide-react'

const phases = [
  {
    phase: 'Fase 1',
    duration: '3 semanas',
    title: 'MVP Tracking',
    status: 'core',
    features: [
      'Sistema de búsqueda por código',
      'Timeline interactivo de estados',
      'Mapa de tracking en tiempo real',
      'Integración básica WhatsApp'
    ]
  },
  {
    phase: 'Fase 2',
    duration: '2 semanas',
    title: 'Cotizador + Landing',
    status: 'addon',
    features: [
      'Calculadora automática de precios',
      'Landing page optimizada',
      'Formularios de contacto',
      'Integración con CRM'
    ]
  },
  {
    phase: 'Fase 3',
    duration: '1-2 semanas',
    title: 'Panel Admin + Notificaciones',
    status: 'addon',
    features: [
      'Dashboard de administración',
      'Gestión de órdenes y clientes',
      'Automatización WhatsApp avanzada',
      'Reportes y análisis'
    ]
  }
];

export default function TimelineSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <Clock className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-4xl font-bold mb-4">
            Así trabajo
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Metodología probada en fases para entregarte valor desde la primera semana.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {phases.map((phase, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden ${
                phase.status === 'core' 
                  ? 'border-2 border-blue-200 shadow-lg' 
                  : 'border-gray-200'
              }`}
            >
              <div className={`absolute top-0 left-0 w-full h-2 ${
                phase.status === 'core' ? 'bg-blue-600' : 'bg-gray-400'
              }`}></div>
              
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge 
                    variant={phase.status === 'core' ? 'default' : 'secondary'}
                    className={phase.status === 'core' ? 'bg-blue-600' : ''}
                  >
                    {phase.phase}
                  </Badge>
                  <span className="text-sm text-gray-600">{phase.duration}</span>
                </div>
                <CardTitle className="text-xl">{phase.title}</CardTitle>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3">
                  {phase.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="inline-block bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <p className="text-blue-800 font-semibold">
                ⚡ Entrega incremental: Tienes un sistema funcional desde la primera fase
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}