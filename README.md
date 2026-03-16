<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# PROYECTO__COMM Frontend

Frontend React/Vite conectado al backend Express + PostgreSQL.

## Variables de entorno

1. Usa el archivo `.env` (incluido) o copia `.env.example`.
2. Configura la URL de API:

`VITE_API_URL=http://localhost:3001/api`

## Arquitectura modular (frontend)

- `services/core/http.ts`: cliente HTTP + manejo de token
- `services/modules/*.service.ts`: servicios por dominio (auth, reports, tariffs, imports, state)
- `services/index.ts`: facade unica para consumir desde componentes

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies: `npm install`
2. Run the app: `npm run dev`

## Flujo de autenticación

- Registro: nombre + correo + contraseña (`/api/auth/register`)
- Login: correo + contraseña (`/api/auth/login`)
- El token JWT se guarda en `localStorage` y se usa para las llamadas protegidas.
