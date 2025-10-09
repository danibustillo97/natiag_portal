# Configuración de Supabase para NATIAG Producciones

## Pasos para configurar Supabase

### 1. Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Crea una cuenta o inicia sesión
3. Crea un nuevo proyecto
4. Anota la URL y la clave anónima

### 2. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto con:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key_aqui
```

### 3. Ejecutar el esquema de base de datos

1. Ve al SQL Editor en tu dashboard de Supabase
2. Copia y pega el contenido del archivo `supabase-schema.sql`
3. Ejecuta el script

### 4. Configurar autenticación

1. Ve a Authentication > Settings en tu dashboard de Supabase
2. Habilita "Email" como provider
3. Configura las URLs de redirección:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/dashboard`

### 5. Crear usuario administrador

1. Ve a Authentication > Users
2. Crea un nuevo usuario manualmente
3. Asigna el rol "admin" en la tabla profiles

### 6. Estructura de la base de datos

El esquema incluye las siguientes tablas:

- **profiles**: Perfiles de usuario
- **clients**: Clientes de la empresa
- **events**: Eventos y proyectos
- **suppliers**: Proveedores
- **payments**: Pagos y facturación
- **event_suppliers**: Relación entre eventos y proveedores

### 7. Características implementadas

✅ **Autenticación completa con Supabase**
✅ **Dashboard dinámico con datos reales**
✅ **API REST completa para CRUD operations**
✅ **Sistema de roles y permisos**
✅ **Row Level Security (RLS) habilitado**
✅ **Triggers automáticos para updated_at**
✅ **Índices optimizados para rendimiento**

### 8. Funcionalidades del CRM

- **Gestión de clientes**: CRUD completo
- **Gestión de eventos**: Con estados y tipos
- **Gestión de proveedores**: Con servicios y calificaciones
- **Gestión de pagos**: Con diferentes métodos y estados
- **Dashboard con estadísticas en tiempo real**
- **Sistema de búsqueda y filtros**

### 9. Próximos pasos

1. Configurar Supabase según las instrucciones
2. Ejecutar `npm run dev`
3. Crear un usuario administrador
4. Probar las funcionalidades del dashboard

### 10. Notas importantes

- El sistema usa Row Level Security para proteger los datos
- Cada usuario solo puede ver/modificar sus propios registros
- Los administradores tienen acceso completo
- La autenticación está completamente integrada con Supabase Auth

