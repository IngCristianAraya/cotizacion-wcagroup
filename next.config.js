/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { 
    unoptimized: true,
  },
  // Configuración para manejar rutas base en exportaciones estáticas
  basePath: process.env.NODE_ENV === 'production' ? '' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? './' : '/',
  // Deshabilitar la generación de mapas de fuente para evitar errores 404
  productionBrowserSourceMaps: false,
  // Configuración para manejar archivos estáticos
  trailingSlash: true,
};

module.exports = nextConfig;
