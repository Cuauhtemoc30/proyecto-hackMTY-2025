# HackMTY App Backend API

Backend API para el sistema de gestión de productividad de cajones de aerolínea.

## Características

- ✅ API REST completa con Express.js
- ✅ Integración con Supabase
- ✅ Seguridad con Helmet y Rate Limiting
- ✅ CORS configurado para frontend
- ✅ Logging de requests
- ✅ Manejo de errores robusto

## Endpoints Disponibles

### Productos
- `GET /api/products` - Obtener todos los productos
- `GET /api/products/:id` - Obtener producto por ID
- `POST /api/products` - Crear nuevo producto
- `PUT /api/products/:id` - Actualizar producto
- `DELETE /api/products/:id` - Eliminar producto

### Cajones
- `GET /api/drawers` - Obtener todos los cajones
- `GET /api/drawers/:id` - Obtener cajón por ID
- `POST /api/drawers` - Crear nuevo cajón

### Eficiencia de Empleados
- `GET /api/employee-efficiency` - Obtener todos los registros
- `GET /api/employee-efficiency/:id` - Obtener registro por ID
- `POST /api/employee-efficiency` - Crear nuevo registro

### Estadísticas
- `GET /api/stats/overview` - Estadísticas generales del sistema

### Salud
- `GET /health` - Health check del servidor

## Configuración

1. Copia `env.example` a `.env`
2. Configura las variables de entorno:
   - `SUPABASE_URL`: URL de tu proyecto Supabase
   - `SUPABASE_SERVICE_ROLE_KEY`: Service role key de Supabase
   - `PORT`: Puerto del servidor (default: 3001)
   - `FRONTEND_URL`: URL del frontend para CORS

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

## Producción

```bash
npm start
```

## Despliegue

Este backend está configurado para desplegarse en:
- Railway
- Render
- Heroku
- Vercel (con serverless functions)

## Variables de Entorno Requeridas

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `PORT` (opcional, default: 3001)
- `FRONTEND_URL` (para CORS)
