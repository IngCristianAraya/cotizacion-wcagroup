import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Code, Zap, Shield, Smartphone } from 'lucide-react'

const technologies = [
  { name: 'Next.js 14', category: 'framework' },
  { name: 'TypeScript', category: 'language' },
  { name: 'Tailwind CSS', category: 'styling' },
  { name: 'Firebase', category: 'backend' },
  { name: 'Vercel', category: 'deployment' },
  { name: 'shadcn/ui', category: 'components' },
  { name: 'Framer Motion', category: 'animations' }
];

const benefits = [
  {
    icon: <Zap className="h-8 w-8 text-yellow-500" />,
    title: 'Rendimiento extremo',
    description: 'Carga en menos de 2 segundos, optimización automática'
  },
  {
    icon: <Shield className="h-8 w-8 text-green-500" />,
    title: 'Seguridad empresarial',
    description: 'Arquitectura moderna con las mejores prácticas de seguridad'
  },
  {
    icon: <Smartphone className="h-8 w-8 text-blue-500" />,
    title: '100% responsive',
    description: 'Funciona perfectamente en todos los dispositivos'
  },
  {
    icon: <Code className="h-8 w-8 text-purple-500" />,
    title: 'Código mantenible',
    description: 'Arquitectura escalable preparada para el crecimiento'
  }
];

export default function TechnologiesSection() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Tecnologías que uso
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Stack moderno y confiable para crear sistemas que realmente escalan con tu negocio.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {technologies.map((tech, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="px-4 py-2 text-sm font-medium bg-gray-800 text-gray-200 hover:bg-gray-700 transition-colors"
            >
              {tech.name}
            </Badge>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <Card key={index} className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-300 text-sm">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}