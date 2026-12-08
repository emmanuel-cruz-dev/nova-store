# 🛍️ Nova Store - Frontend

> **Nota:** Este es el módulo frontend del proyecto. Para la documentación general del proyecto completo, ver [README principal](../README.md).

<div align="center">

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue)
![Vite](https://img.shields.io/badge/Vite-7-646CFF)
![Zustand](https://img.shields.io/badge/Zustand-State%20Management-orange)
![SWR](https://img.shields.io/badge/SWR-Data%20Fetching-black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-purple)

</div>

## 👨‍💻 Autor

- **Emmanuel Cruz**
- **Fullstack Developer**

> Aplicación frontend de Nova Store, evolucionada desde un proyecto inicial con MockAPI hacia una plataforma e-commerce fullstack conectada al backend propio en FastAPI + PostgreSQL.

---

## 🚀 Demo en vivo

👉 **[Visitar la página](https://nova-store-shop.vercel.app/)**

---

## 📄 Descripción

**Nova Store** es una tienda e-commerce moderna y completa construida con **React 19** y **TypeScript**, que incluye autenticación con JWT, catálogo con categorías dinámicas, favoritos, carrito de compras, proceso de checkout completo, gestión de órdenes y un panel administrativo con estadísticas en tiempo real.

La aplicación está conectada directamente al **backend RESTful de Nova Store** ([FastAPI + PostgreSQL](../backend/README.md)), con interceptores de Axios para autenticación Bearer y renovación automática de tokens, validación de formularios con React Hook Form + Zod, gestión de estado global con Zustand y cache inteligente con SWR.

---

## ✨ Funcionalidades principales

### 🔐 Autenticación y usuarios

- Registro y login de usuarios conectados a `/api/v1/auth/register` y `/api/v1/auth/login`.
- **Autenticación JWT completa:** almacenamiento de `access_token` y `refresh_token` (`tokenStorage.ts`), verificación de sesión al iniciar (`/api/v1/auth/me`) y renovación automática de tokens en respuestas `401` mediante `/api/v1/auth/refresh`.
- Cierre de sesión sincronizado con `/api/v1/auth/logout` y limpieza de tokens locales.
- **Sistema de roles jerárquico de tres niveles:** `customer`, `admin` y `super_admin`.
- Gestión de perfiles con actualización de nombre, apellido y avatar (`PUT /api/v1/users/me`).
- Cambio de contraseña seguro contra el backend (`POST /api/v1/users/me/change-password`).
- **Eliminación de cuenta permanente** (`DELETE /api/v1/users/me`) para usuarios con roles `customer` y `admin`:
  - Proceso de confirmación en dos pasos (palabra clave `DELETE` + contraseña actual)
  - Validación de identidad en servidor antes de eliminar
  - Advertencias claras sobre la irreversibilidad
  - Cierre de sesión automático tras la eliminación
  - **Nota:** Las cuentas `super_admin` no pueden ser eliminadas (medida de seguridad)
- Validación de formularios con **React Hook Form** y **Zod**.
- **Sistema de rutas protegidas por rol:**
  - Rutas separadas para administradores (`/admin/*`) y clientes (`/account/*`)
  - Redirección automática según el rol del usuario
  - Control de acceso basado en jerarquía de roles

### 👥 Sistema de roles y permisos

La aplicación implementa un **sistema jerárquico de tres niveles** sincronizado con los permisos del backend:

#### Jerarquía de roles

| Rol           | Nivel | Descripción                                             |
| ------------- | ----- | ------------------------------------------------------- |
| `customer`    | 1     | Usuario estándar con acceso a funcionalidades de compra |
| `admin`       | 2     | Administrador con capacidades de gestión limitadas      |
| `super_admin` | 3     | Administrador principal con control total del sistema   |

#### Matriz de permisos

| Capacidad                         | Customer | Admin | Super Admin |
| --------------------------------- | -------- | ----- | ----------- |
| **Compras y órdenes**             |          |       |             |
| Ver catálogo de productos         | ✅       | ❌    | ❌          |
| Agregar productos al carrito      | ✅       | ❌    | ❌          |
| Gestionar lista de favoritos      | ✅       | ❌    | ❌          |
| Realizar compras                  | ✅       | ❌    | ❌          |
| Ver historial y cancelar órdenes  | ✅       | ❌    | ❌          |
| **Gestión de perfil**             |          |       |             |
| Editar perfil propio              | ✅       | ✅    | ✅          |
| Cambiar contraseña propia         | ✅       | ✅    | ✅          |
| Eliminar cuenta propia            | ✅       | ✅    | ❌          |
| **Panel administrativo**          |          |       |             |
| Acceso al dashboard               | ❌       | ✅    | ✅          |
| Ver estadísticas del sistema      | ❌       | ✅    | ✅          |
| **Gestión de productos**          |          |       |             |
| Crear/editar/desactivar productos | ❌       | ✅    | ✅          |
| Gestionar stock y precios         | ❌       | ✅    | ✅          |
| Acciones masivas de productos     | ❌       | ✅    | ✅          |
| **Gestión de usuarios**           |          |       |             |
| Ver usuarios `customer`           | ❌       | ✅    | ✅          |
| Editar usuarios `customer`        | ❌       | ✅    | ✅          |
| Eliminar usuarios `customer`      | ❌       | ✅    | ✅          |
| Ver usuarios `admin`              | ❌       | ❌    | ✅          |
| Editar usuarios `admin`           | ❌       | ❌    | ✅          |
| Eliminar usuarios `admin`         | ❌       | ❌    | ✅          |
| **Gestión de roles**              |          |       |             |
| Cambiar rol a `customer`          | ❌       | ❌    | ✅          |
| Cambiar rol a `admin`             | ❌       | ❌    | ✅          |
| Cambiar rol a `super_admin`       | ❌       | ❌    | ✅          |
| **Gestión de órdenes**            |          |       |             |
| Ver todas las órdenes             | ❌       | ✅    | ✅          |
| Actualizar estado de órdenes      | ❌       | ✅    | ✅          |

#### Reglas de gestión de usuarios

- **Principio de jerarquía:** Un usuario solo puede gestionar (ver, editar, eliminar, cambiar rol) a usuarios de nivel inferior.
- **Admin (`nivel 2`):**
  - Puede gestionar únicamente usuarios `customer` (`nivel 1`)
  - No puede ver ni modificar otros `admin` o `super_admin`
  - No puede asignar roles administrativos
- **Super Admin (`nivel 3`):**
  - Puede gestionar todos los usuarios (`customer` y `admin`)
  - Puede asignar cualquier rol (`customer`, `admin`, `super_admin`)
  - Tiene control total sobre el sistema
- **Acciones masivas:** Disponibles en el panel de usuarios para cambios de rol (`PATCH /api/v1/users/{id}/role`) y eliminación en lote, respetando las restricciones de jerarquía.

#### Restricciones especiales

- Las cuentas `super_admin` **no pueden ser eliminadas** como medida de seguridad del sistema.
- Los usuarios no pueden cambiar su propio rol.
- Las contraseñas nunca se almacenan en `localStorage`; únicamente se persisten los tokens JWT y los datos no sensibles de sesión.

---

### 🛒 Carrito de compras, favoritos y checkout

- Gestión completa de carrito: agregar productos, modificar cantidad, eliminar y vaciar.
- Persistencia local del carrito (`cart-storage`) y de productos favoritos (`favorites-storage`) con **Zustand**.
- **Checkout completo conectado al backend (`POST /api/v1/orders`):**
  - Modal de envío y pago (`ShippingCheckoutModal`) validado con **Zod**.
  - Campos de envío (`firstName`, `lastName`, `email`, `phone`, `address`, `city`, `state`, `zipCode`, `country`) y notas opcionales.
  - Selección de método de pago: Tarjeta de crédito (`credit_card`), Tarjeta de débito (`debit_card`), PayPal (`paypal`) o Pago contra entrega (`cash_on_delivery`).
  - Cálculo de subtotal, costo de envío e impuestos (`useCheckoutStore`), validación de stock en el servidor y revalidación automática con SWR de órdenes y productos tras la compra.
- Resumen de orden y modal de confirmación con el número de orden generado por el backend.

### 📦 Productos y categorías dinámicas

- Catálogo conectado a `/api/v1/products` y `/api/v1/categories`.
- Filtrado por categoría dinámica.
- **Filtros públicos:** búsqueda por nombre/marca, rango de precios mínimo/máximo y paginación.
- **Filtros avanzados en el panel de administración:**
  - Búsqueda por nombre o marca del producto
  - Filtrado por rango de precios (mínimo y máximo)
  - Filtrado por estado (activos/inactivos/todos)
  - Filtrado por nivel de stock
  - Botón para limpiar todos los filtros activos
- **Acciones masivas en administración:** actualización de estado, eliminación, ajuste de stock, aplicación de descuentos y ajuste porcentual de precios.
- Vista detallada de producto individual con galería, categoría anidada, valoración y selector de cantidad limitado por stock real.

### 📊 Panel de administración (Dashboard)

**Acceso:** Disponible para usuarios con roles `admin` y `super_admin`.

- **Estadísticas en tiempo real** desde `/api/v1/dashboard/statistics` y `/api/v1/dashboard/top-products`:
  - Ingresos totales y valor promedio de órdenes
  - Total de productos, productos activos/inactivos y alertas de stock bajo
  - Total de órdenes y distribución por estados
  - Total de usuarios por rol
- **Visualizaciones:**
  - Gráficos de distribución de órdenes por estado
  - Tabla de productos más vendidos
  - Tarjetas de estadísticas con indicadores visuales
- **Gestión completa de productos:**
  - CRUD de productos con formularios validados y selección por `category_id`
  - Sistema de filtrado avanzado y acciones masivas en lote
  - Indicadores visuales de nivel de stock y estado
- **Gestión de usuarios con control basado en roles:**
  - Listado y administración de usuarios según jerarquía
  - **Filtros avanzados:** búsqueda por nombre/email, rol, actividad (con/sin órdenes) y fecha de registro
  - **Acciones masivas:** cambio de roles en lote y eliminación múltiple
- **Gestión de órdenes:**
  - Visualización de todas las órdenes y detalle
  - Actualización de estado

### 📋 Gestión de órdenes (Clientes)

- Visualización del historial de órdenes propias.
- Estados de órdenes: Pendiente, En proceso, Enviada, Completada y Cancelada.
- Detalles completos de cada orden (productos, cantidades, precios, impuestos, envío y método de pago).
- Cancelación de órdenes propias desde la cuenta del cliente.

### 🎨 Interfaz de usuario

- Diseño responsivo con **Bootstrap 5**, **React Bootstrap** y **Bootswatch**.
- Carruseles interactivos con **Swiper**.
- Notificaciones con **React Toastify**.
- Barra de progreso de navegación con **NProgress**.
- Iconografía moderna con **Lucide React**.
- Skeletons de carga para mejor experiencia de usuario.
- Animaciones fluidas y transiciones con **Motion**.

---

## 🗂 Estructura del proyecto

El proyecto está organizado siguiendo una arquitectura modular por features para facilitar su escalabilidad y mantenimiento:

```
src/
├── api/
│   ├── index.ts                    # Exportaciones centralizadas de API y servicios
│   ├── config/
│   │   ├── axiosConfig.ts          # Instancia Axios, interceptores JWT y refresh token
│   │   └── tokenStorage.ts         # Gestión de access/refresh tokens en localStorage
│   └── services/                   # Servicios HTTP organizados por dominio
│       ├── category.service.ts     # Servicio de categorías dinámicas
│       ├── dashboard.service.ts    # Servicio de estadísticas y top products
│       ├── order.service.ts        # Servicio de órdenes (cliente y admin)
│       ├── product.service.ts      # Servicio de productos y acciones masivas
│       └── user.service.ts         # Servicio de usuarios, perfil y roles
├── assets/                         # Recursos estáticos (banners, categorías, logos)
├── components/                     # Componentes organizados por features
│   ├── auth/                       # LoginForm, RegisterForm
│   ├── cart/                       # CartItem, CheckoutSteps, OrderSummary, etc.
│   ├── dashboard/                  # Dashboard, OrderStatusChart, StatCard, TopProductsTable
│   ├── home/                       # BannerCarousel, Categories, FAQs, Newsletter, etc.
│   ├── modals/                     # ShippingCheckoutModal, ActionModal, Price/Stock modals, etc.
│   ├── product/                    # ProductForm, ProductsTable, Filters, BulkActionsToolbar
│   ├── shared/                     # Navbars, Footers, Loader, PaginationItem, StarRating
│   └── user/                       # ProfileMainContent, OrdersSection, FavoritesSection, UsersTable
├── constants/                      # Constantes (dashboard, features, status)
├── data/                           # Datos estáticos, menús y configuraciones de UI
├── hooks/                          # Custom hooks organizados por dominio
│   ├── auth/                       # useLoginForm, useRegisterForm, useUpdateUser
│   ├── cart/                       # useCart
│   ├── categories/                 # useCategories
│   ├── dashboard/                  # useDashboard
│   ├── orders/                     # useOrders, useAdminOrders, useOrdersTable
│   ├── products/                   # useProducts, useProductForm, filtros y acciones masivas
│   ├── shared/                     # usePagination, useQueryHandler, useNavigation, etc.
│   └── user/                       # useUsers, useProfileUpdate, usePasswordChange, etc.
├── icons/                          # Iconos SVG personalizados
├── layouts/                        # NavigationBar, Footer, UserMenu
├── pages/                          # Páginas principales (Home, Products, Product, Cart, Account, Admin, Login, Register, NotFound)
├── routes/                         # Configuración y protección de rutas
│   ├── AppRouter.tsx
│   ├── AdminRoute.tsx              # Protección de rutas admin
│   ├── PrivateRoute.tsx            # Protección de rutas privadas (customer)
│   ├── PublicRoute.tsx             # Rutas solo para no autenticados
│   ├── PublicOrCustomerRoute.tsx   # Rutas públicas y de clientes
│   └── config.tsx                  # Definición de rutas por rol
├── schemas/                        # Esquemas de validación con Zod
├── stores/                         # State management con Zustand
│   ├── authStore.ts                # Autenticación, usuario actual y sesión JWT
│   ├── cartStore.ts                # Carrito de compras persistente
│   ├── checkoutStore.ts            # Lógica de checkout y creación de órdenes
│   └── favoritesStore.ts           # Lista de favoritos persistente
├── types/                          # Definiciones de tipos TypeScript
└── utils/                          # Formateadores, helpers y validadores
```

---

## 🧰 Tecnologías utilizadas

### Core

- **React 19** + **Vite 7**
- **React Router DOM 7** - Enrutamiento y carga diferida
- **TypeScript 5.9** - Tipado estático en modo estricto

### Gestión de estado y datos

- **Zustand 5** - State management global
- **SWR 2** - Data fetching, cache y revalidación automática

### Formularios y validación

- **React Hook Form 7** - Gestión de formularios
- **Zod 4** - Validación de esquemas type-safe
- **@hookform/resolvers** - Integración entre React Hook Form y Zod

### UI/UX

- **Bootstrap 5** + **React Bootstrap** + **Bootswatch** - Estilos y componentes responsivos
- **Motion 12** - Animaciones y transiciones
- **Swiper 12** - Carruseles y sliders táctiles
- **Lucide React** - Iconografía
- **React Toastify** - Notificaciones toast
- **NProgress** - Barra de progreso en navegación

### HTTP y API

- **Axios** - Cliente HTTP con interceptores de autenticación y refresco de JWT

---

## 🔧 Requisitos

- **Node.js** ≥ 18
- **pnpm** ≥ 8 (recomendado) o **npm**
- **Backend de Nova Store** ejecutándose en local (`http://localhost:8000`) o acceso a la API desplegada (ver [Backend README](../backend/README.md))

---

## ⚙️ Variables de entorno

Crear un archivo `.env` dentro de `frontend/` (puedes copiar `.env.example`):

```env
VITE_BASE_API_URL=http://localhost:8000/api/v1
```

Para apuntar a la API en producción:

```env
VITE_BASE_API_URL=https://nova-store-backend.onrender.com/api/v1
```

> **Nota:** [`src/api/config/axiosConfig.ts`](./src/api/config/axiosConfig.ts) utiliza `import.meta.env.VITE_BASE_API_URL` (con fallback a `http://localhost:8000/api/v1`) y tiene configurado un `timeout` de `90000` ms para tolerar el _cold start_ del backend en el plan gratuito de Render.

---

## 📥 Instalación y ejecución

### Windows (PowerShell) / macOS / Linux

```bash
# 1. Clonar el repositorio (si aún no lo hiciste)
git clone https://github.com/emmanuel-cruz-dev/nova-store.git
cd nova-store/frontend

# 2. Instalar dependencias
pnpm install
# o si prefieres npm: npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env si necesitas cambiar VITE_BASE_API_URL

# 4. Ejecutar en modo desarrollo
pnpm dev
# o: npm run dev

# 5. Construir para producción
pnpm build
# o: npm run build

# 6. Previsualizar la build de producción localmente
pnpm preview
# o: npm run preview
```

La aplicación estará disponible en `http://localhost:5173`.

> **Importante:** Si ejecutas el frontend conectado al backend local, asegúrate de que el backend esté corriendo en `http://localhost:8000` y tenga `http://localhost:5173` configurado en `ALLOWED_ORIGINS`.

---

## 🔌 Integración con la API (Backend FastAPI)

El frontend consume los endpoints RESTful bajo `/api/v1` del backend propio de Nova Store, realizando el mapeo entre los contratos del servidor (`snake_case`) y los modelos del cliente (`camelCase`) dentro de `src/api/services/` y `src/stores/authStore.ts`.

### Módulos integrados

- **Autenticación (`/auth`):** `POST /auth/login`, `POST /auth/register`, `POST /auth/refresh`, `GET /auth/me`, `POST /auth/logout`
- **Categorías (`/categories`):** `GET /categories` (categorías activas con `product_count`)
- **Productos (`/products`):** `GET /products`, `GET /products/{id}`, `GET /products/admin/all`, `GET /products/admin/{id}`, `POST /products`, `PUT /products/{id}`, `DELETE /products/{id}`
- **Usuarios (`/users`):** `GET /users/me`, `PUT /users/me`, `POST /users/me/change-password`, `DELETE /users/me`, `GET /users`, `GET /users/{id}`, `PUT /users/{id}`, `DELETE /users/{id}`, `PATCH /users/{id}/role`
- **Órdenes (`/orders`):** `POST /orders`, `GET /orders`, `GET /orders/{id}`, `POST /orders/{id}/cancel`, `GET /orders/admin/all`, `GET /orders/admin/{id}`, `PATCH /orders/admin/{id}/status`
- **Dashboard (`/dashboard`):** `GET /dashboard/statistics`, `GET /dashboard/top-products`

### Flujo de tokens JWT

1. Al hacer login o registro, el backend devuelve `tokens.access_token` y `tokens.refresh_token`.
2. `tokenStorage.ts` guarda ambos tokens en `localStorage` (`nova_access_token` y `nova_refresh_token`).
3. El interceptor de petición en `axiosConfig.ts` adjunta `Authorization: Bearer <access_token>` automáticamente.
4. Si una petición responde con `401 Unauthorized`, el interceptor de respuesta solicita un nuevo `access_token` a `/auth/refresh` (evitando múltiples llamadas concurrentes mediante `refreshPromise`) y reintenta la petición original.
5. Si el refresh falla, se limpian los tokens y se cierra la sesión del usuario.

---

## 🧪 Credenciales y pruebas

Con el backend inicializado mediante `python scripts/seed_db.py` (ver [Backend README](../backend/README.md)), puedes iniciar sesión con los siguientes usuarios de prueba:

| Email                   | Password      | Rol           | Acceso                                                              |
| ----------------------- | ------------- | ------------- | ------------------------------------------------------------------- |
| `admin@novastore.com`   | `admin123`    | `super_admin` | Control total (dashboard, productos, órdenes, `customer` y `admin`) |
| `manager@novastore.com` | `manager123`  | `admin`       | Dashboard, productos, órdenes y gestión de `customer`               |
| `customer@example.com`  | `customer123` | `customer`    | Catálogo, carrito, favoritos, checkout y órdenes propias            |

También puedes registrar nuevos clientes desde `/register` (se crean automáticamente con rol `customer`).

---

## 🛠️ Desarrollo y mejores prácticas

### Arquitectura

- **Separación de responsabilidades:** Servicios HTTP y mapeadores de DTOs aislados en `src/api/services/`.
- **Componentes reutilizables:** Organización modular por dominio.
- **Custom hooks:** Lógica de negocio y fetching encapsulada en `src/hooks/`.

### Gestión de formularios

- Todos los formularios utilizan **React Hook Form** para mejor rendimiento.
- Validación robusta con esquemas **Zod** definidos en `src/schemas/` (y esquemas específicos como el checkout en `ShippingCheckoutModal.tsx`).
- Mensajes de error consistentes y traducidos al español.

### Estado global

- **Zustand stores:**
  - `authStore.ts` — Autenticación JWT, usuario actual e inicialización de sesión
  - `cartStore.ts` — Estado persistente del carrito de compras
  - `checkoutStore.ts` — Cálculo de envío/impuestos, envío de órdenes al backend y revalidación de cache
  - `favoritesStore.ts` — Lista persistente de productos favoritos
- **SWR:** Cache inteligente y revalidación automática de datos del servidor

### Hooks personalizados

- `useCategories` — Fetching de categorías activas desde el backend
- `useProducts` / `useProductsByCategory` — Fetching y filtrado de productos
- `useCart` — Operaciones del carrito de compras
- `useOrders` / `useAdminOrders` — Historial de órdenes de cliente y gestión administrativa
- `useDashboard` — Métricas y productos más vendidos del panel admin
- `usePagination` — Lógica de paginación reutilizable

---

## 📦 Scripts disponibles

```bash
pnpm dev          # Inicia el servidor de desarrollo (Vite)
pnpm build        # Crea la build optimizada para producción
pnpm preview      # Sirve la build de producción localmente
pnpm lint         # Ejecuta ESLint sobre todo el proyecto
```

_(También compatibles con `npm run dev`, `npm run build`, `npm run preview` y `npm run lint`.)_

---

## 🎯 Arquitectura de rutas

El proyecto implementa un sistema de rutas protegidas basado en roles con carga diferida (`React.lazy` + `Suspense`):

### Rutas públicas y de clientes

- `/` — Página principal
- `/products` — Catálogo de productos (acepta `?category_id=<id>`)
- `/product/:id` — Detalle de producto
- `/cart` — Carrito de compras y checkout (requiere autenticación)
- `/account/:section?` — Panel de cuenta del cliente (requiere autenticación)
  - `/account/profile` — Perfil, cambio de contraseña y eliminación de cuenta
  - `/account/orders` — Historial de órdenes y cancelación
  - `/account/favorites` — Productos favoritos

### Rutas administrativas

- `/admin/:section?` — Panel administrativo (requiere rol `admin` o `super_admin`)
  - `/admin/dashboard` — Estadísticas y métricas del sistema
  - `/admin/products` — Gestión completa de productos (CRUD, filtros, stock, acciones masivas)
  - `/admin/users` — Gestión de usuarios con restricciones por jerarquía:
    - **Admin:** Solo puede gestionar usuarios `customer`
    - **Super Admin:** Puede gestionar usuarios `customer` y `admin`
  - `/admin/orders` — Gestión y actualización de estados de órdenes
  - `/admin/profile` — Perfil del administrador

### Rutas de autenticación

- `/login` — Inicio de sesión
- `/register` — Registro de usuarios

### Sistema de protección

- **PublicRoute:** Solo accesible sin autenticación (`login`, `register`)
- **PublicOrCustomerRoute:** Accesible para no autenticados y `customer` (redirige admins a `/admin`)
- **PrivateRoute:** Requiere autenticación (rutas de cliente como `/cart` y `/account/*`)
- **AdminRoute:** Requiere autenticación y rol administrativo (`admin` o `super_admin`):
  - Valida acceso mediante `hasAdminAccess()`
  - Protege todas las rutas bajo `/admin/*`
  - Redirige a `/account` si el usuario es `customer`
  - Redirige a `/login` si no hay autenticación
