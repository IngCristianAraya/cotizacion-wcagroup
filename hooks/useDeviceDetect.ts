'use client';

import { useState, useEffect } from 'react';

export function useDeviceDetect() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const userAgent = typeof window.navigator === 'undefined' ? '' : navigator.userAgent;
    const mobile = Boolean(
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent)
    );
    
    // Si la pantalla es pequeña, asumimos que es móvil
    const isSmallScreen = window.innerWidth < 768;
    
    setIsMobile(mobile || isSmallScreen);
    
    // Opcional: manejar cambios de tamaño de pantalla
    const handleResize = () => {
      const isSmallScreenNow = window.innerWidth < 768;
      setIsMobile(mobile || isSmallScreenNow);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { isMobile };
}
