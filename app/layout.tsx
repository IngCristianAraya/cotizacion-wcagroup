import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Desarrollo Web Moderno - Sistemas Logísticos Profesionales',
  description: 'Desarrollo sistemas logísticos modernos con Next.js, tracking en tiempo real y cotizadores interactivos. Más allá de WordPress.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}