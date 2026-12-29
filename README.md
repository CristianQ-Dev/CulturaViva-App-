# Cultura Viva 🎭

Plataforma fullstack para la gestión y notificación de eventos culturales en tu ciudad. Permite explorar eventos, inscribirse como asistente, comentar y valorar, y ofrece paneles de administración para usuarios, lugares, categorías y organizadores.

## Capturas

### Bienvenida

![Pantalla de bienvenida de Cultura Viva](docs/capturas/welcome.png)

### Inicio de sesión

![Pantalla de inicio de sesión](docs/capturas/login.png)

## Tecnologías

| Capa | Tecnologías |
|---|---|
| **Frontend** | React 19, Vite, React Router, Bootstrap 5, Bootstrap Icons, Axios |
| **Backend** | Node.js, Express 5, PostgreSQL (`pg`), JWT, bcrypt, Morgan, CORS |

## Funcionalidades

- Autenticación con JWT y roles (`usuario`, `organizador`, `admin`).
- Catálogo de eventos con detalle, comentarios, valoraciones y asistencias.
- Panel de organizador para crear y editar eventos.
- Panel de administración para usuarios, lugares y categorías.
- Modo claro / oscuro y diseño responsive.

## Estructura del proyecto

```
├── backend/          # API REST con Express y PostgreSQL
│   ├── config/       # Conexión a la base de datos y script SQL
│   ├── controllers/  # Lógica de cada recurso
│   ├── middlewares/  # Autenticación y autorización
│   └── Routes/       # Definición de endpoints
└── viva-front/       # Aplicación React con Vite
    └── src/
        ├── components/  # Navbar, Sidebar, tarjetas, rutas protegidas
        ├── context/     # Contexto de autenticación
        ├── pages/       # Vistas de la aplicación
        └── services/    # Servicios de autenticación
```

## Requisitos previos

- Node.js 18+
- PostgreSQL 14+

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/CristianQ-Dev/CulturaViva-App-.git
cd CulturaViva-App-
```

### 2. Configurar la base de datos

Crea una base de datos en PostgreSQL y ejecuta el script incluido:

```bash
psql -U postgres -d culturaviva -f backend/config/BaseDeDatos.sql
```

### 3. Configurar y ejecutar el backend

```bash
cd backend
cp .env.example .env   # Completa tus credenciales locales
npm install
npm start              # http://localhost:4000
```

Para crear un usuario administrador inicial, define `ADMIN_EMAIL` y `ADMIN_PASSWORD` (mínimo 8 caracteres) en `backend/.env` y ejecuta:

```bash
node crearAdmin.js
```

### 4. Configurar y ejecutar el frontend

```bash
cd viva-front
cp .env.example .env
npm install
npm run dev            # http://localhost:3000
```

## Variables de entorno

Los archivos `.env` **no se versionan**. Usa los archivos `.env.example` como plantilla.

### Backend (`backend/.env`)

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor Express (por defecto `4000`) |
| `DB_HOST` | Host de PostgreSQL |
| `DB_DATABASE` | Nombre de la base de datos |
| `DB_USER` | Usuario de PostgreSQL |
| `DB_PASSWORD` | Contraseña de PostgreSQL |
| `DB_PORT` | Puerto de PostgreSQL |
| `JWT_SECRET` | Clave secreta para firmar los tokens JWT |
| `ADMIN_NOMBRE` | Nombre del administrador inicial (opcional) |
| `ADMIN_EMAIL` | Correo del administrador inicial (`crearAdmin.js`) |
| `ADMIN_PASSWORD` | Contraseña del administrador inicial (mínimo 8 caracteres) |
| `ADMIN_CIUDAD` | Ciudad del administrador inicial (opcional) |
| `ADMIN_FECHA_NACIMIENTO` | Fecha de nacimiento `YYYY-MM-DD` (opcional) |

### Frontend (`viva-front/.env`)

| Variable | Descripción |
|---|---|
| `VITE_API_BASE_URL` | URL base de la API (por defecto `http://localhost:4000`) |

## Notas de seguridad

- No subas nunca archivos `.env` ni `node_modules` al repositorio.
- Usa una clave `JWT_SECRET` larga y aleatoria, distinta en cada entorno.
- Si una credencial llegó a publicarse, considérala comprometida y renuévala.

## Licencia

Este proyecto está bajo la licencia incluida en el archivo [LICENSE](LICENSE).
