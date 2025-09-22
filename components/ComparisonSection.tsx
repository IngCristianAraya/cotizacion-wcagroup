import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { X, Check } from 'lucide-react'

export default function ComparisonSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4">
          La diferencia es evidente
        </h2>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-2xl mx-auto">
          Compara lo que tuviste antes vs. lo que realmente necesitas para hacer crecer tu negocio.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* WordPress Card */}
          <Card className="relative overflow-hidden border-2 border-red-200">
            <div className="absolute top-0 left-0 w-full h-2 bg-red-500"></div>
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl text-red-700 flex items-center gap-2">
                <X className="h-6 w-6" />
                WordPress (lo que tuviste)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-red-600">
                  <X className="h-5 w-5" />
                  <span>Lento e inestable</span>
                </div>
                <div className="flex items-center gap-3 text-red-600">
                  <X className="h-5 w-5" />
                  <span>Sin funcionalidades reales</span>
                </div>
                <div className="flex items-center gap-3 text-red-600">
                  <X className="h-5 w-5" />
                  <span>Plugins que se rompen</span>
                </div>
                <div className="flex items-center gap-3 text-red-600">
                  <X className="h-5 w-5" />
                  <span>No escala con tu negocio</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-red-200">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Precio:</span>
                  <Badge variant="destructive" className="text-lg px-3 py-1">
                    1,500 soles (~$400)
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mi Solución Card */}
          <Card className="relative overflow-hidden border-2 border-blue-200 shadow-lg">
            <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl text-blue-700 flex items-center gap-2">
                <Check className="h-6 w-6" />
                Mi solución (lo que ofrezco)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-green-600">
                  <Check className="h-5 w-5" />
                  <span>Next.js + Firebase (tecnología moderna)</span>
                </div>
                <div className="flex items-center gap-3 text-green-600">
                  <Check className="h-5 w-5" />
                  <span>Sistema de tracking + cotizador</span>
                </div>
                <div className="flex items-center gap-3 text-green-600">
                  <Check className="h-5 w-5" />
                  <span>Diseño responsive y profesional</span>
                </div>
                <div className="flex items-center gap-3 text-green-600">
                  <Check className="h-5 w-5" />
                  <span>Soporte y mantenimiento incluido</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-blue-200">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Inversión:</span>
                  <Badge className="bg-blue-600 text-lg px-3 py-1">
                    desde $1,800 USD
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}