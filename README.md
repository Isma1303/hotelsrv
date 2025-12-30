# Hotel Management API

API REST para la gestión completa de hoteles, incluyendo reservaciones, habitaciones, usuarios, perfiles, calificaciones y más.

## 📋 Descripción

Sistema backend completo para la administración de hoteles que permite gestionar reservas, habitaciones, usuarios, amenidades, cotizaciones y calificaciones. Incluye autenticación JWT, gestión de roles y almacenamiento de archivos en Azure Blob Storage.

## 🚀 Características

- ✅ Autenticación y autorización con JWT
- ✅ Gestión de usuarios y roles
- ✅ Administración de hoteles y habitaciones
- ✅ Sistema de reservaciones
- ✅ Cotizaciones y facturación
- ✅ Sistema de calificaciones
- ✅ Historial de reservaciones por usuario
- ✅ Dashboard con estadísticas
- ✅ Gestión de amenidades
- ✅ Almacenamiento de archivos en Azure Blob Storage
- ✅ Exportación de reportes a Excel
- ✅ CORS configurado
- ✅ Logging con Morgan

## 🛠️ Tecnologías

- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **Base de datos**: PostgreSQL
- **ORM**: Knex.js
- **Autenticación**: JWT (jsonwebtoken)
- **Storage**: Azure Blob Storage
- **Exportación**: Excel4node
- **Seguridad**: bcrypt, cookie-parser, cors

## 📦 Instalación

### Requisitos previos

- Node.js (v16 o superior)
- PostgreSQL
- Cuenta de Azure (para Blob Storage)

### Pasos de instalación

1. Clonar el repositorio:

```bash
git clone <repository-url>
cd hotelsrv
```

2. Instalar dependencias:

```bash
npm install
```

3. Configurar variables de entorno:

Crear un archivo `.env` en la raíz del proyecto:

```env
# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=your_db_user
DATABASE_PW=your_db_password
DATABASE_NAME=hotel_db

# Security
SECRET_KEY=your_secret_key_here

# CORS
CORS_ORIGIN=http://localhost:3000

# Azure Storage
CONNECTION_STRING=your_azure_connection_string
```

4. Compilar TypeScript:

```bash
npm run tsc
```

5. Iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

El servidor estará disponible en `http://localhost:3000`

## 📚 Endpoints de la API

Base URL: `http://localhost:3000/api/v1`

### 🔐 Autenticación (Sin protección)

#### Usuarios

- `POST /users/register` - Registrar nuevo usuario
- `POST /users/login` - Iniciar sesión
- `POST /users/logout` - Cerrar sesión

### 🔒 Endpoints Protegidos (Requieren autenticación)

#### Usuarios

- `GET /users` - Obtener todos los usuarios
- `GET /users/:id` - Obtener usuario por ID
- `PUT /users/:id` - Actualizar usuario
- `DELETE /users/:id` - Eliminar usuario

#### Roles

- `GET /roles` - Obtener todos los roles
- `GET /roles/:id` - Obtener rol por ID
- `POST /roles` - Crear nuevo rol
- `PUT /roles/:id` - Actualizar rol
- `DELETE /roles/:id` - Eliminar rol

#### Hoteles

- `GET /hotel` - Obtener todos los hoteles
- `GET /hotel/:id` - Obtener hotel por ID
- `POST /hotel` - Crear nuevo hotel
- `PUT /hotel/:id` - Actualizar hotel
- `DELETE /hotel/:id` - Eliminar hotel

#### Habitaciones

- `GET /room` - Obtener todas las habitaciones
- `GET /room/:id` - Obtener habitación por ID
- `GET /room/hotel-room/:hotel_id` - Obtener habitaciones por hotel
- `POST /room` - Crear nueva habitación
- `POST /room/create-room` - Crear habitación con detalles
- `PUT /room/:id` - Actualizar habitación
- `DELETE /room/:id` - Eliminar habitación

#### Amenidades

- `GET /amenitie` - Obtener todas las amenidades
- `GET /amenitie/:id` - Obtener amenidad por ID
- `POST /amenitie` - Crear nueva amenidad
- `PUT /amenitie/:id` - Actualizar amenidad
- `DELETE /amenitie/:id` - Eliminar amenidad

#### Perfiles

- `GET /profile` - Obtener todos los perfiles
- `GET /profile/:id` - Obtener perfil por ID
- `POST /profile` - Crear nuevo perfil
- `PUT /profile/:id` - Actualizar perfil
- `DELETE /profile/:id` - Eliminar perfil

#### Calificaciones

- `GET /rating` - Obtener todas las calificaciones
- `GET /rating/:id` - Obtener calificación por ID
- `POST /rating` - Crear nueva calificación
- `PUT /rating/:id` - Actualizar calificación
- `DELETE /rating/:id` - Eliminar calificación

#### Reservaciones

- `GET /reservation` - Obtener todas las reservaciones
- `GET /reservation/:id` - Obtener reservación por ID
- `POST /reservation` - Crear nueva reservación
- `PUT /reservation/:id` - Actualizar reservación
- `DELETE /reservation/:id` - Eliminar reservación

#### Estados de Reservación

- `GET /reservation_status` - Obtener todos los estados
- `GET /reservation_status/:id` - Obtener estado por ID
- `POST /reservation_status` - Crear nuevo estado
- `PUT /reservation_status/:id` - Actualizar estado
- `DELETE /reservation_status/:id` - Eliminar estado

#### Historial de Reservaciones por Usuario

- `GET /reservation_user_history` - Obtener historial
- `GET /reservation_user_history/:id` - Obtener historial por ID
- `POST /reservation_user_history` - Crear registro de historial
- `PUT /reservation_user_history/:id` - Actualizar historial
- `DELETE /reservation_user_history/:id` - Eliminar historial

#### Estados de Cotización

- `GET /quote_status` - Obtener todos los estados de cotización
- `GET /quote_status/:id` - Obtener estado por ID
- `POST /quote_status` - Crear nuevo estado
- `PUT /quote_status/:id` - Actualizar estado
- `DELETE /quote_status/:id` - Eliminar estado

#### Dashboard

- `GET /dashboard` - Obtener datos del dashboard
- Estadísticas y métricas generales del sistema

## 🔑 Autenticación

La API utiliza JWT (JSON Web Tokens) para la autenticación.

### Flujo de autenticación:

1. **Registro**: `POST /api/v1/users/register`

```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "John Doe"
}
```

2. **Login**: `POST /api/v1/users/login`

```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

Respuesta:

```json
{
  "status": 200,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

3. **Usar el token**: Incluir el token en las siguientes peticiones:

```
Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

O en el header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 📂 Estructura del Proyecto

```
hotelsrv/
├── src/
│   ├── amenities/         # Gestión de amenidades
│   ├── dashboard/         # Dashboard y estadísticas
│   ├── hotel/            # Gestión de hoteles
│   ├── invoice/          # Facturación y cotizaciones
│   │   ├── quote_status/ # Estados de cotización
│   │   └── quotes/       # Cotizaciones
│   ├── libs/             # Librerías auxiliares (tokens)
│   ├── middleware/       # Middleware de validación
│   ├── profile/          # Perfiles de usuario
│   ├── rating/           # Sistema de calificaciones
│   ├── reservations/     # Sistema de reservaciones
│   │   ├── reservation/
│   │   ├── reservation_status/
│   │   └── reservation_user_history/
│   ├── roles/            # Gestión de roles
│   ├── rooms/            # Gestión de habitaciones
│   ├── system/           # Configuración del sistema
│   │   ├── blob-storage/ # Azure Storage
│   │   ├── configs/      # Configuraciones
│   │   ├── database/     # Conexión a BD
│   │   ├── excel/        # Exportación Excel
│   │   ├── interface/    # Interfaces comunes
│   │   └── middlewares/  # Middlewares globales
│   ├── users/            # Gestión de usuarios
│   ├── app.ts            # Configuración de Express
│   └── index.ts          # Punto de entrada
├── .env                  # Variables de entorno
├── .gitignore           # Archivos ignorados por Git
├── package.json         # Dependencias del proyecto
├── tsconfig.json        # Configuración TypeScript
└── README.md            # Este archivo
```

## 🗄️ Modelo de Datos

La base de datos PostgreSQL contiene las siguientes entidades principales:

- **Users**: Usuarios del sistema
- **Roles**: Roles y permisos
- **Hotels**: Hoteles registrados
- **Rooms**: Habitaciones de los hoteles
- **Amenities**: Amenidades disponibles
- **Profiles**: Perfiles de usuario
- **Ratings**: Calificaciones y reseñas
- **Reservations**: Reservaciones realizadas
- **Reservation_Status**: Estados de las reservaciones
- **Reservation_User_History**: Historial de reservaciones
- **Quote_Status**: Estados de cotizaciones

## 🔧 Scripts Disponibles

```bash
# Desarrollo (con recarga automática)
npm run dev

# Compilar TypeScript
npm run tsc

# Producción (después de compilar)
node dist/index.js
```

## 🌐 CORS

El servidor está configurado para aceptar peticiones de:

- Origen configurado en `CORS_ORIGIN`
- Métodos: GET, POST, PUT, DELETE
- Credenciales habilitadas

## 📊 Exportación de Datos

La API incluye funcionalidad para exportar reportes de reservaciones a Excel usando `excel4node`.

## ☁️ Azure Blob Storage

Se utiliza Azure Blob Storage para almacenar:

- Imágenes de hoteles
- Imágenes de habitaciones
- Documentos relacionados con reservaciones
- Otros archivos multimedia

## 🔒 Seguridad

- Contraseñas hasheadas con bcrypt
- Tokens JWT con expiración
- Middleware de autenticación en rutas protegidas
- Validación de tokens
- Cookie parser para manejo seguro de cookies
- CORS configurado

## 👨‍💻 Autor

**Ismael Liquez**

## 📄 Licencia

ISC
