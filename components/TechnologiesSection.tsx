import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Code, Zap, Shield, Smartphone } from 'lucide-react'

const technologies = [
  // Frontend
  { name: 'Next.js 15', category: 'Frontend' },
  { name: 'React 19', category: 'Biblioteca' },
  { name: 'TypeScript 5', category: 'Lenguaje' },
  { name: 'Tailwind CSS 3.4', category: 'Estilos' },
  
  // Backend & Data
  { name: 'Node.js 20', category: 'Backend' },
  { name: 'PostgreSQL', category: 'Base de Datos' },
  { name: 'Prisma', category: 'ORM' },
  { name: 'tRPC', category: 'API' },
  
  // UI & Components
  { name: 'shadcn/ui', category: 'Componentes' },
  { name: 'Framer Motion', category: 'Animaciones' },
  { name: 'React Hook Form', category: 'Formularios' },
  { name: 'Zod', category: 'Validación' },
  
  // Deployment & DevOps
  { name: 'Docker', category: 'Contenedores' },
  { name: 'GitHub Actions', category: 'Automatización' },
  { name: 'Vercel', category: 'Despliegue' },
  { name: 'AWS S3', category: 'Almacenamiento' }
];

const benefits = [
  {
    icon: <Zap className="h-8 w-8 text-yellow-500" />,
    title: 'Rendimiento Óptimo',
    description: 'Carga ultrarrápida con renderizado del lado del servidor y generación de sitios estáticos'
  },
  {
    icon: <Shield className="h-8 w-8 text-green-500" />,
    title: 'Seguridad Avanzada',
    description: 'Protección contra amenazas y manejo seguro de datos sensibles'
  },
  {
    icon: <Smartphone className="h-8 w-8 text-blue-500" />,
    title: 'Diseño Adaptativo',
    description: 'Se ve y funciona perfecto en cualquier dispositivo móvil, tableta o computadora'
  },
  {
    icon: <Code className="h-8 w-8 text-purple-500" />,
    title: 'Código de Calidad',
    description: 'Desarrollo profesional con estándares altos y documentación completa'
  }
];

export default function TechnologiesSection() {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Nuestras Tecnologías
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Utilizamos las herramientas más modernas y confiables para crear soluciones web rápidas, seguras y fáciles de mantener.
          </p>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-center mb-6">Categorías Principales</h3>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {Array.from(new Set(technologies.map(t => t.category))).map((category, idx) => (
              <Badge 
                key={idx}
                variant="outline"
                className="px-4 py-1.5 text-sm font-medium bg-gray-800/50 text-gray-200 border-gray-700 hover:bg-gray-700/50 transition-colors"
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Badge>
            ))}
          </div>
          
          <h3 className="text-2xl font-semibold text-center mb-6">Tecnologías Clave</h3>
          <div className="flex flex-wrap justify-center gap-3 mb-16">
          {technologies.map((tech, index) => (
            <Badge
              key={index}
              variant="outline"
              className="px-4 py-1.5 text-sm font-medium bg-gray-800/50 text-gray-200 border-gray-700 hover:bg-gray-700/50 transition-colors group"
              data-category={tech.category}
            >
              {tech.name}
              <span className="ml-1.5 px-1.5 py-0.5 text-xs rounded-full bg-gray-700/50 text-gray-300 group-hover:bg-gray-600/50 transition-colors">
                {tech.category}
              </span>
            </Badge>
          ))}
        </div>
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