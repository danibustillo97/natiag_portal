# 🔧 Configuración de Supabase

## **Paso 1: Crear archivo `.env.local`**

Crea un archivo `.env.local` en la raíz del proyecto con el siguiente contenido:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# NextAuth Configuration
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3001
```

## **Paso 2: Obtener las credenciales de Supabase**

1. Ve a [supabase.com](https://supabase.com)
2. Crea una cuenta o inicia sesión
3. Crea un nuevo proyecto
4. Ve a Settings → API
5. Copia la URL y la anon key

## **Paso 3: Ejecutar el esquema de base de datos**

1. Ve a SQL Editor en Supabase
2. Copia y pega el contenido de `supabase-schema.sql`
3. Ejecuta el script

## **Paso 4: Crear usuario admin**

Ejecuta este SQL en Supabase:

```sql
-- Crear usuario admin
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at)
VALUES (
  'admin-user-id',
  'admin@natiag.com',
  crypt('@Admin2025', gen_salt('bf')),
  NOW(),
  NOW(),
  NOW()
);

-- Crear perfil admin
INSERT INTO profiles (id, full_name, role, created_at, updated_at)
VALUES (
  'admin-user-id',
  'Administrador',
  'admin',
  NOW(),
  NOW()
);
```

## **Paso 5: Reiniciar el servidor**

```bash
npm run dev
```

## **Credenciales de prueba:**
- Email: `admin@natiag.com`
- Password: `@Admin2025`
