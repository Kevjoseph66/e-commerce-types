# @tuempresa/ecommerce-types

Tipos compartidos, schemas Zod y utilidades para la plataforma e-commerce.

Este paquete es consumido por:
- `ecommerce-api` (NestJS backend)
- `ecommerce-mobile` (Expo / React Native)
- `ecommerce-web` (Next.js storefront) — futuro
- `ecommerce-admin` (Next.js admin panel) — futuro

## Instalación

```bash
npm install @tuempresa/ecommerce-types
```

### Desarrollo local (sin publicar)

```bash
# En este repo:
npm link

# En el repo que lo consume (api, mobile, etc):
npm link @tuempresa/ecommerce-types
```

## Uso

```typescript
// Importar todo desde el entry point principal
import {
  Product,
  OrderStatus,
  formatPrice,
  createProductSchema,
} from "@tuempresa/ecommerce-types";

// O importar desde sub-paths específicos
import { Product, Cart } from "@tuempresa/ecommerce-types/types";
import { OrderStatus, UserRole } from "@tuempresa/ecommerce-types/enums";
import { formatPrice, timeAgo } from "@tuempresa/ecommerce-types/utils";
import { createProductSchema } from "@tuempresa/ecommerce-types/schemas";
```

## Contenido

### `/types` — Interfaces TypeScript
Tipos para todas las entidades: Product, Order, User, Cart, Banner, Coupon, etc.
Incluye tipos para payloads de API (create/update) y respuestas (ApiResponse, PaginatedResponse).

### `/enums` — Enums y constantes
- `OrderStatus` — estados de orden con transiciones válidas, labels y colores para UI
- `UserRole` — customer | admin
- `CouponType` — percentage | fixed
- `PaymentStatus` — pending | approved | declined | etc.

### `/utils` — Funciones utilitarias
- `formatPrice()` — formateo de precios con moneda y locale
- `formatDate()` / `timeAgo()` — formateo de fechas
- `generateSlug()` — generación de slugs URL-friendly
- `isValidEmail()`, `isValidUUID()`, etc. — validaciones

### `/schemas` — Schemas Zod
Schemas de validación compartidos entre frontend y backend.
Cada schema exporta también su tipo inferido (`z.infer<typeof schema>`).

## Scripts

```bash
npm run build       # Compila con tsup (CJS + ESM + tipos)
npm run dev         # Watch mode
npm run lint        # ESLint
npm run typecheck   # TypeScript sin emitir
```

## Publicación

El paquete se publica en GitHub Packages. Para publicar una nueva versión:

```bash
# Incrementar versión
npm version patch  # o minor, major

# Publicar
npm publish
```

Asegúrate de tener configurado el token de GitHub Packages en tu `.npmrc`:

```
//npm.pkg.github.com/:_authToken=TU_TOKEN
@tuempresa:registry=https://npm.pkg.github.com
```

## Convenciones

- **Nombres de tipos**: PascalCase (`Product`, `OrderDetail`)
- **Payloads de API**: sufijo `Payload` (`CreateProductPayload`, `CheckoutPayload`)
- **Schemas Zod**: camelCase con sufijo `Schema` (`createProductSchema`)
- **Tipos inferidos de Zod**: sufijo `Input` (`CreateProductInput`)
- **Enums**: const object + type del mismo nombre (`OrderStatus`)
