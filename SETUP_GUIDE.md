
# 🚀 Guía Paso a Paso para Conectar APIs y Probar el Proyecto

Este documento te guiará detalladamente para configurar **Supabase**, **Google OAuth** y **Gemini AI** para que tu aplicación 'Liquid Feedback' funcione correctamente.

---

## 1. Configuración de Supabase (Base de Datos)

1.  Ve a [supabase.com](https://supabase.com/) y crea una cuenta o inicia sesión.
2.  Haz clic en **New Project**.
3.  Dale un nombre (ej: `liquid-feedback`) y establece una contraseña segura para la base de datos.
4.  Selecciona una región cercana a ti y crea el proyecto.
5.  Una vez creado, ve a **Project Settings** (icono de engranaje) -> **API**.
6.  Copia las siguientes claves y pégalas en tu archivo `.env.local`:
    *   `Project URL` -> `NEXT_PUBLIC_SUPABASE_URL`
    *   `anon public` -> `NEXT_PUBLIC_SUPABASE_ANON_KEY`
    *   `service_role` -> `SUPABASE_SERVICE_ROLE_KEY` (¡IMPORTANTE: Esta clave permite saltarse las reglas de seguridad, úsala solo en el servidor!)

### Crear las Tablas (SQL)

1.  En el panel izquierdo de Supabase, ve al **SQL Editor**.
2.  Copia y pega el siguiente código SQL para crear las tablas necesarias:

```sql
-- Habilitar extensión para UUIDs
create extension if not exists "uuid-ossp";

-- 1. Tabla de Whitelist (Usuarios autorizados)
create table if not exists whitelist (
  id uuid default uuid_generate_v4() primary key,
  email text unique not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Tabla de Feedback (Mensajes)
create table if not exists feedback (
  id uuid default uuid_generate_v4() primary key,
  message text not null,
  sentiment text,
  suggestion text,
  sender_email text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- IMPORTANTE: Inserta tu propio correo para poder acceder al Dashboard
-- Reemplaza 'tu-correo@gmail.com' con tu correo real de Google.
insert into whitelist (email) values ('tu-correo@gmail.com');
```

3.  Dale a **Run** para ejecutar el script.

---

## 2. Configuración de Google OAuth (Inicio de Sesión)

Para que el login con Google funcione, necesitas crear un proyecto en Google Cloud.

1.  Ve a [Google Cloud Console](https://console.cloud.google.com/).
2.  Crea un **Nuevo Proyecto** (ej: `liquid-feedback-auth`).
3.  En el menú lateral, ve a **APIs & Services** -> **Credentials**.
4.  Haz clic en **Create Credentials** -> **OAuth client ID**.
5.  Si te pide configurar la "Consent Screen":
    *   Selecciona **External**.
    *   Rellena los campos obligatorios (App name, support email, developer email).
    *   Dale a **Save and Continue** hasta terminar.
6.  Vuelve a **Create Credentials** -> **OAuth client ID**.
7.  Selecciona **Web application**.
8.  En **Authorized redirect URIs**, añade exactamente esta URL:
    *   `http://localhost:3000/api/auth/callback/google`
9.  Haz clic en **Create**.
10. Copia las credenciales generadas y pégalas en `.env.local`:
    *   `Client ID` -> `GOOGLE_CLIENT_ID`
    *   `Client Secret` -> `GOOGLE_CLIENT_SECRET`

---

## 3. Configuración de Google Gemini AI (Análisis de Sentimiento)

1.  Ve a [Google AI Studio](https://makersuite.google.com/app/apikey).
2.  Inicia sesión y haz clic en **Get API key**.
3.  Haz clic en **Create API key in new project**.
4.  Copia la clave generada (empieza por `AIza...`) y pégala en `.env.local`:
    *   `API Key` -> `GOOGLE_API_KEY`

---

## 4. Configuración Final (.env.local)

Abre tu archivo `.env.local` y asegúrate de que se vea así (con tus claves reales):

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5c...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5c...

# Google OAuth (NextAuth)
GOOGLE_CLIENT_ID=tu-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=tu-client-secret

# Google Gemini AI
GOOGLE_API_KEY=AIzaSyD...

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=una-clave-super-secreta-random-123
```

*(Nota: Puedes generar un `NEXTAUTH_SECRET` seguro ejecutando `openssl rand -base64 32` en tu terminal, o simplemente escribiendo una cadena larga y aleatoria)*.

---

## 5. Probar el Proyecto

1.  **Instalar dependencias** (si no lo has hecho):
    ```bash
    npm install
    ```

2.  **Iniciar el servidor de desarrollo**:
    ```bash
    npm run dev
    ```

3.  **Abrir en el navegador**:
    Visita [http://localhost:3000](http://localhost:3000).

### Flujo de Prueba:

1.  **Formulario de Feedback (Público)**:
    *   Escribe un mensaje en el campo de texto (ej: "I hate this service, it is terrible").
    *   Haz clic en "AI Polish". Verás cómo Gemini sugiere una versión más profesional.
    *   Haz clic en "Send" (o en la sugerencia) para guardarlo en Supabase.
    
2.  **Dashboard (Privado)**:
    *   Haz clic en el botón "Dashboard" arriba a la derecha.
    *   Inicia sesión con Google.
    *   **Si tu correo ESTÁ en la whitelist** (Paso 1), entrarás al Dashboard y verás las tarjetas 3D con el feedback.
    *   **Si tu correo NO está**, serás redirigido a la página de "Unauthorized".
