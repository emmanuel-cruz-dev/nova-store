# 🛍️ Nova Store - E-Commerce Platform

<div align="center">

![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.128-green)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-blue)
![Zustand](https://img.shields.io/badge/Zustand-State%20Management-orange)
![SWR](https://img.shields.io/badge/SWR-Data%20Fetching-black)

</div>

## 👨‍💻 Autor

- **Emmanuel Cruz**
- **Fullstack Developer**

> Plataforma e-commerce fullstack moderna construida con React + TypeScript en el frontend y FastAPI + PostgreSQL en el backend.

---

## 🚀 Demo en vivo

- 👉 **Frontend:** [https://nova-store-shop.vercel.app](https://nova-store-shop.vercel.app/)
- 📚 **API Docs:** [https://nova-store-backend.onrender.com/docs](https://nova-store-backend.onrender.com/docs)

---

## 📋 Estado del proyecto

### ✅ Completado

- **Frontend completo** en React 19 + TypeScript
- **Backend RESTful API** con FastAPI + PostgreSQL
- **Integración completa Frontend-Backend** (migrado desde MockAPI al backend propio)
- Sistema de autenticación JWT (access y refresh tokens) con renovación automática en cliente y roles jerárquicos
- Base de datos con PostgreSQL + SQLAlchemy
- **Categorías dinámicas** gestionables desde la API e integradas en catálogo y formularios (`category_id` y categoría anidada)
- Checkout completo con datos de envío, métodos de pago, cálculo de impuestos y creación real de órdenes
- Migraciones con Alembic
- Deploy automatizado (Frontend: Vercel, Backend: Render, DB: Neon)
- Documentación API interactiva (Swagger/ReDoc)

### 🚧 En desarrollo / Próximamente

- Pasarela de pagos online
- Notificaciones por email
- Sistema de reviews y ratings
- Rate limiting y analytics avanzado

---

## 🗂 Estructura del proyecto

```
nova-store/
├── README.md              # Este archivo
├── frontend/              # Cliente React + TypeScript
│   ├── src/
│   │   ├── api/          # Config Axios, tokenStorage y servicios por dominio
│   │   ├── components/   # Componentes modulares por feature
│   │   ├── hooks/        # Custom hooks por dominio
│   │   ├── pages/        # Páginas principales
│   │   ├── routes/       # Rutas y guards por rol
│   │   ├── schemas/      # Validaciones Zod
│   │   └── stores/       # Estado global con Zustand
│   ├── public/
│   └── README.md         # Documentación del frontend
└── backend/               # API FastAPI + PostgreSQL
    ├── app/
    │   ├── api/          # Endpoints REST (/api/v1)
    │   ├── models/       # Modelos SQLAlchemy
    │   ├── schemas/      # Schemas Pydantic
    │   ├── repositories/ # Acceso a datos
    │   ├── services/     # Lógica de negocio
    │   └── core/         # Config, seguridad, JWT
    ├── alembic/          # Migraciones
    └── README.md         # Documentación del backend
```

---

## 🚀 Inicio rápido

### Frontend

```bash
cd frontend
pnpm install
cp .env.example .env
# Por defecto apunta a http://localhost:8000/api/v1 (ajustar VITE_BASE_API_URL si es necesario)
pnpm dev
```

📖 **[Documentación completa del frontend →](./frontend/README.md)**

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Configurar DATABASE_URL y SECRET_KEY
alembic upgrade head
python scripts/seed_db.py  # Datos iniciales (opcional)
uvicorn app.main:app --reload
```

📖 **[Documentación completa del backend →](./backend/README.md)**

---

## ✨ Funcionalidades principales

### 🔐 Autenticación y seguridad

- JWT tokens con expiración automática
- Hashing seguro de contraseñas (bcrypt)
- Refresh tokens para mantener sesión
- Sistema de roles jerárquico de 3 niveles
- Validación de permisos en cada acción

### 👥 Sistema de roles

| Rol           | Nivel | Capacidades                                                     |
| ------------- | ----- | --------------------------------------------------------------- |
| `customer`    | 1     | Compras, carrito, órdenes propias, gestión de perfil            |
| `admin`       | 2     | Gestión de productos, categorías, customers, órdenes, dashboard |
| `super_admin` | 3     | Control total: gestión de admins, cambio de roles, stats        |

### 🛒 Para clientes (customers)

- Registro y autenticación JWT con renovación automática de sesión
- Catálogo con búsqueda y filtros avanzados (incluido filtro dinámico por `category_id` y rango de precios)
- Carrito de compras y lista de favoritos con persistencia local
- Proceso de checkout completo con datos de envío y selección de método de pago
- Historial de órdenes con seguimiento de estados y cancelación de órdenes propias
- Gestión de perfil, cambio de contraseña y eliminación de cuenta

### 📊 Panel administrativo

- **Dashboard con estadísticas en tiempo real:**
  - Ingresos totales y promedio por orden
  - Productos activos y alertas de stock
  - Distribución de órdenes por estado
  - Total de usuarios por rol
- **Gestión de productos:**
  - CRUD completo con validación
  - Filtros: búsqueda, precio, stock, estado, categoría
  - Control de stock en tiempo real
  - Activar/desactivar productos
- **Gestión de categorías:**
  - CRUD completo con slug único generado automáticamente
  - Activar/desactivar (soft delete) o eliminar permanentemente si no tiene productos
  - Conteo de productos por categoría
  - Filtros: búsqueda, estado, orden
- **Gestión de usuarios:**
  - Control jerárquico por roles
  - Filtros: nombre, email, rol, actividad, fecha
  - Acciones masivas (cambio de rol, eliminación)
  - Validación de permisos automática
- **Gestión de órdenes:**
  - Visualización completa de todas las órdenes
  - Actualización de estados
  - Estadísticas y métricas

---

## 🧰 Stack tecnológico

### Frontend

- **Core:** React 19, TypeScript, Vite
- **State:** Zustand (global), SWR (server cache)
- **Forms:** React Hook Form + Zod
- **UI:** Bootstrap 5, Motion, Swiper
- **HTTP:** Axios con interceptores
- **Icons:** Lucide React
- **Deploy:** Vercel

### Backend

- **Framework:** FastAPI 0.128
- **ORM:** SQLAlchemy 2.0
- **Database:** PostgreSQL 15+ (Neon serverless)
- **Validation:** Pydantic 2.12
- **Auth:** JWT (python-jose), bcrypt (passlib)
- **Migrations:** Alembic 1.13
- **Server:** Uvicorn (dev), Gunicorn + Uvicorn workers (prod)
- **Deploy:** Render

---

## 📡 API Endpoints

El backend expone endpoints RESTful organizados por dominio:

### Autenticación (`/api/v1/auth`)

- `POST /login` - Login con email/password
- `POST /register` - Registro de nuevos usuarios
- `POST /refresh` - Refrescar access token
- `GET /me` - Obtener usuario actual
- `POST /logout` - Cerrar sesión

### Usuarios (`/api/v1/users`)

- `GET /me` - Perfil del usuario
- `PUT /me` - Actualizar perfil
- `POST /me/change-password` - Cambiar contraseña
- `DELETE /me` - Eliminar cuenta
- **Admin:** CRUD completo, filtros, cambio de roles

### Categorías (`/api/v1/categories`)

- `GET /` - Listar categorías activas con paginación y `product_count` (público)
- `GET /all` - Todas las categorías activas sin paginar (público, ideal para menús y filtros)
- `GET /slug/{slug}` - Detalle de categoría por slug (público)
- `GET /{id}` - Detalle de categoría por ID (público)
- **Admin:** CRUD completo, listado con inactivas, desactivar/restaurar y borrado permanente (`?hard=true`)

### Productos (`/api/v1/products`)

- `GET /` - Listar productos activos, filtrable por `category_id` (público)
- `GET /{id}` - Detalle de producto (incluye la categoría anidada)
- **Admin:** CRUD completo, gestión de stock, filtros avanzados

### Órdenes (`/api/v1/orders`)

- `POST /` - Crear orden (autenticado)
- `POST /guest` - Crear orden como invitado
- `GET /` - Mis órdenes (paginado y filtrable)
- `GET /{id}` - Detalle de orden
- `POST /{id}/cancel` - Cancelar orden propia
- **Admin:** Todas las órdenes (`/admin/all`), cambio de estados (`/admin/{id}/status`), estadísticas

### Dashboard (`/api/v1/dashboard`)

- `GET /statistics` - Estadísticas generales
- `GET /top-products` - Productos más vendidos

📚 **[Documentación interactiva completa →](https://nova-store-backend.onrender.com/docs)**

---

## 🗄️ Base de datos

### Esquema principal

**Users** (usuarios del sistema)

- Campos: id, email, first_name, last_name, password (hashed), role, avatar, created_at
- Roles: customer, admin, super_admin

**Categories** (categorías del catálogo)

- Campos: id, name (único), slug (único), description, image, is_active, created_at, updated_at
- Relación: una categoría tiene muchos productos (`ON DELETE RESTRICT`: no se puede borrar una categoría con productos)

**Products** (productos del catálogo)

- Campos: id, name, price, stock, category_id (FK → categories), brand, image, description, is_active, rating
- Stock levels: critical (<10), low (10-50), ok (51-100), high (>100)

**Orders** (órdenes de compra)

- Campos: id, user_id, status, total, shipping_info, payment_method, created_at
- Estados: pending, processing, shipped, completed, cancelled

**OrderItems** (items de cada orden)

- Relación many-to-many entre Orders y Products
- Campos: order_id, product_id, quantity, price_at_purchase

### Migraciones

```bash
# Crear migración
alembic revision --autogenerate -m "descripción"

# Aplicar migraciones
alembic upgrade head

# Revertir última migración
alembic downgrade -1
```

> Las categorías pasaron de un enum hardcodeado a una tabla propia. La migración de datos conserva las categorías y los productos existentes. Más detalle en el [README del backend](./backend/README.md).

---

## 🔐 Seguridad implementada

✅ Contraseñas hasheadas con bcrypt  
✅ JWT tokens con expiración  
✅ Refresh tokens para renovación  
✅ Validación de permisos por rol  
✅ CORS configurado correctamente  
✅ SQL injection prevenido (ORM)  
✅ Validación de entrada con Pydantic  
✅ SSL/TLS en producción  
✅ Variables de entorno para secretos  
✅ Rate limiting (próximamente)

---

## 🚀 Deploy

### Frontend (Vercel)

- Build automático desde `main` branch
- Variables de entorno configuradas
- Dominio custom disponible

### Backend (Render)

- Deploy automático desde GitHub
- Migraciones automáticas en cada deploy
- Health checks configurados
- **Build:** `pip install -r requirements.txt && alembic upgrade head`
- **Start:** `gunicorn app.main:app --workers 2 --worker-class uvicorn.workers.UvicornWorker`

### Base de datos (Neon)

- PostgreSQL serverless
- Backups automáticos
- Connection pooling
- SSL habilitado por defecto

---

## 📝 Usuarios de prueba

Después de ejecutar `python scripts/seed_db.py`:

| Email                 | Password    | Rol         |
| --------------------- | ----------- | ----------- |
| admin@novastore.com   | admin123    | super_admin |
| manager@novastore.com | manager123  | admin       |
| customer@example.com  | customer123 | customer    |

---

## 🗺️ Roadmap

### ✅ Fase de integración (Completada)

- [x] Conectar frontend con backend propio
- [x] Migrar de MockAPI a FastAPI
- [x] Adaptar el frontend a las categorías dinámicas (`category_id` y categoría anidada)
- [x] Integrar autenticación JWT (access/refresh tokens), checkout y dashboard con la API real

### 🚧 Próximas funcionalidades

- [ ] Pasarela de pagos online
- [ ] Notificaciones por email
- [ ] Sistema de reviews y ratings
- [ ] Rate limiting y analytics avanzado
- [ ] Optimización de rendimiento

---

## 📚 Documentación

- **[Frontend README](./frontend/README.md)** - Arquitectura, componentes, hooks
- **[Backend README](./backend/README.md)** - API, modelos, servicios, deploy
- **[API Docs (Swagger)](https://nova-store-backend.onrender.com/docs)** - Documentación interactiva
- **[API Docs (ReDoc)](https://nova-store-backend.onrender.com/redoc)** - Documentación alternativa

---

## 🔗 Links

- **Frontend:** [https://nova-store-shop.vercel.app](https://nova-store-shop.vercel.app/)
- **API Backend:** [https://nova-store-backend.onrender.com](https://nova-store-backend.onrender.com)
- **API Docs:** [https://nova-store-backend.onrender.com/docs](https://nova-store-backend.onrender.com/docs)
