# Arquitectura Híbrida: Firebase + PostgreSQL

## Tabla de Contenidos
1. [Visión General](#visión-general)
2. [Stack Tecnológico](#stack-tecnológico)
3. [Estructura del Proyecto](#estructura-del-proyecto)
4. [Configuración Inicial](#configuración-inicial)
5. [Implementación](#implementación)
6. [Patrones de Uso](#patrones-de-uso)
7. [Despliegue](#despliegue)
8. [Monitoreo y Mantenimiento](#monitoreo-y-mantenimiento)
9. [Escalabilidad](#escalabilidad)
10. [Preguntas Frecuentes](#preguntas-frecuentes)

## Visión General

Esta arquitectura combina lo mejor de Firebase y PostgreSQL para ofrecer una solución escalable, segura y de alto rendimiento para aplicaciones web modernas.

```mermaid
graph TD
    A[Next.js Frontend] -->|Autenticación| B[Firebase Auth]
    A -->|Datos en tiempo real| C[Firestore]
    A -->|API Routes| D[Next.js API]
    D -->|Datos transaccionales| E[PostgreSQL]
    D -->|Autenticación| B
    D -->|Almacenamiento| F[Firebase Storage]
```

## Stack Tecnológico

### Frontend
- **Next.js 14**: Framework React con renderizado híbrido
- **TypeScript**: Tipado estático para mayor seguridad
- **Tailwind CSS**: Framework CSS utilitario
- **shadcn/ui**: Componentes UI accesibles
- **Framer Motion**: Animaciones fluidas

### Backend
- **Next.js API Routes**: API endpoints
- **Prisma**: ORM para PostgreSQL
- **Firebase**:
  - Authentication
  - Firestore (NoSQL)
  - Storage
  - Hosting

### Base de Datos
- **PostgreSQL**: Base de datos relacional
- **Firestore**: Base de datos NoSQL en tiempo real

### Infraestructura
- **Vercel**: Despliegue y hosting
- **Supabase/Neon**: PostgreSQL gestionado
- **Firebase Console**: Gestión de servicios de Firebase

## Estructura del Proyecto

```
src/
├── lib/
│   ├── firebase/           # Configuración de Firebase
│   │   ├── config.ts
│   │   └── services/
│   │       ├── auth.ts
│   │       └── realtime.ts
│   └── db/                 # Configuración de PostgreSQL
│       ├── schema/
│       ├── migrations/
│       └── index.ts
├── app/
│   ├── api/
│   │   ├── postgres/
│   │   └── firebase/
│   └── (routes)/
└── components/
    ├── firebase/
    └── postgres/
```

## Configuración Inicial

### Variables de Entorno (.env.local)

```bash
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-bucket.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id

# PostgreSQL (Supabase/Neon)
DATABASE_URL="postgresql://user:password@host:port/dbname"
DIRECT_URL="postgresql://user:password@host:port/dbname"
```

### Instalación de Dependencias

```bash
# Dependencias principales
npm install next react react-dom typescript

# Firebase
npm install firebase @firebase/app @firebase/auth @firebase/firestore @firebase/storage

# PostgreSQL y Prisma
npm install @prisma/client
npm install -D prisma

# UI y estilos
npm install tailwindcss postcss autoprefixer
npm install @radix-ui/react-dropdown-menu @radix-ui/react-slot

# Utilidades
npm install date-fns zod react-hook-form @hookform/resolvers
```

## Implementación

### 1. Configuración de Firebase

`lib/firebase/config.ts`
```typescript
import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

let firebaseApp: FirebaseApp;

if (!getApps().length) {
  firebaseApp = initializeApp(firebaseConfig);
} else {
  firebaseApp = getApps()[0];
}

export const db = getFirestore(firebaseApp);
export const auth = getAuth(firebaseApp);
```

### 2. Configuración de Prisma

`lib/db/schema.prisma`
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  firebaseUid   String    @unique
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  quotations    Quotation[]
}

model Quotation {
  id          String   @id @default(cuid())
  clientName  String
  clientEmail String
  totalAmount Float
  items       Json
  status      String   @default("pending")
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

## Patrones de Uso

### Autenticación con Firebase, Datos en PostgreSQL

`pages/api/auth/register.ts`
```typescript
import { auth } from '@/lib/firebase/config';
import { prisma } from '@/lib/db';
import { createUserWithEmailAndPassword } from 'firebase/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { email, password, name } = req.body;
    
    // 1. Crear usuario en Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;
    
    // 2. Crear usuario en PostgreSQL
    const user = await prisma.user.create({
      data: {
        email,
        name,
        firebaseUid: firebaseUser.uid,
      },
    });
    
    return res.status(201).json({ user });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Error during registration' });
  }
}
```

### Datos en Tiempo Real con Firebase

`components/RealTimeTracking.tsx`
```tsx
'use client';

import { useEffect, useState } from 'react';
import { db } from '@/lib/firebase/config';
import { doc, onSnapshot } from 'firebase/firestore';

export default function RealTimeTracking({ vehicleId }: { vehicleId: string }) {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, 'vehicles', vehicleId),
      (doc) => {
        if (doc.exists()) {
          setLocation(doc.data().location);
        }
      }
    );

    return () => unsubscribe();
  }, [vehicleId]);

  return (
    <div>
      {location ? (
        <p>Ubicación: {location.lat}, {location.lng}</p>
      ) : (
        <p>Cargando ubicación...</p>
      )}
    </div>
  );
}
```

## Despliegue

### 1. Vercel para Next.js
1. Conecta tu repositorio de GitHub/GitLab
2. Configura las variables de entorno
3. Establece el comando de build: `npm run build`
4. Directorio de salida: `.next`

### 2. Firebase
```bash
# Instala Firebase CLI
npm install -g firebase-tools

# Inicia sesión
firebase login

# Inicializa Firebase
firebase init

# Despliega
firebase deploy
```

### 3. PostgreSQL (Supabase)
1. Crea una cuenta en supabase.com
2. Crea un nuevo proyecto
3. Configura las tablas usando el esquema de Prisma
4. Obtén la URL de conexión

## Monitoreo y Mantenimiento

### Herramientas Recomendadas

| Herramienta | Propósito |
|-------------|-----------|
| **Sentry** | Monitoreo de errores |
| **LogRocket** | Grabación de sesiones |
| **Vercel Analytics** | Métricas de rendimiento |
| **pgAdmin** | Gestión de PostgreSQL |

### Tareas de Mantenimiento
1. **Diario**: Revisar logs de errores
2. **Semanal**: Hacer backup de la base de datos
3. **Mensual**: Revisar métricas de rendimiento
4. **Trimestral**: Actualizar dependencias

## Escalabilidad

### Hasta 10,000 usuarios
- Arquitectura actual suficiente
- Uso de ISR/SSG para páginas estáticas

### 10,000 - 100,000 usuarios
- Implementar Redis para caché
- Read replicas para PostgreSQL
- CDN para activos estáticos

### +100,000 usuarios
- Particionamiento de base de datos
- Microservicios
- Base de datos distribuida

## Preguntas Frecuentes

### ¿Cuándo usar Firebase vs PostgreSQL?

**Usa Firebase para:**
- Autenticación de usuarios
- Datos en tiempo real
- Notificaciones push
- Almacenamiento de archivos
- Prototipado rápido

**Usa PostgreSQL para:**
- Datos transaccionales
- Reportes complejos
- Relaciones entre datos
- Consultas SQL avanzadas
- Datos que requieren consistencia

### ¿Cómo manejar transacciones entre Firebase y PostgreSQL?

Usa Cloud Functions o API Routes para manejar transacciones atómicas:

```typescript
// En una Cloud Function o API Route
async function createOrder(userId, orderData) {
  // Iniciar transacción en PostgreSQL
  const order = await prisma.$transaction(async (tx) => {
    // 1. Crear orden en PostgreSQL
    const newOrder = await tx.order.create({
      data: {
        userId,
        total: orderData.total,
        items: orderData.items
      }
    });

    // 2. Actualizar inventario en Firestore
    const batch = writeBatch(db);
    orderData.items.forEach(item => {
      const itemRef = doc(db, 'inventory', item.id);
      batch.update(itemRef, {
        stock: increment(-item.quantity)
      });
    });
    await batch.commit();

    return newOrder;
  });

  return order;
}
```

### ¿Cómo migrar datos de Firebase a PostgreSQL?

1. Exportar datos de Firestore:
   ```bash
   firebase firestore:export gs://your-bucket/backup
   ```

2. Procesar los datos y cargarlos a PostgreSQL:
   ```typescript
   // script de migración
   import { collection, getDocs } from 'firebase/firestore';
   import { prisma } from './lib/db';
   
   async function migrateUsers() {
     const usersSnapshot = await getDocs(collection(db, 'users'));
     const users = usersSnapshot.docs.map(doc => ({
       id: doc.id,
       ...doc.data()
     }));
     
     for (const user of users) {
       await prisma.user.create({
         data: {
           email: user.email,
           name: user.displayName,
           firebaseUid: user.id,
           createdAt: user.createdAt?.toDate()
         }
       });
     }
   }
   ```

## Recursos Adicionales

- [Documentación de Next.js](https://nextjs.org/docs)
- [Guía de Firebase](https://firebase.google.com/docs)
- [Documentación de Prisma](https://www.prisma.io/docs)
- [Guía de Supabase](https://supabase.com/docs)

---

**Nota:** Esta arquitectura es un punto de partida. Ajusta según las necesidades específicas de tu proyecto.
