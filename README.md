# FisioBeat Training

PWA estatica para crear planificaciones de entrenamiento y mostrarlas a clientes con enlace estable + PIN.

## Arquitectura

- GitHub Pages sirve la web estatica.
- Supabase guarda clientes, ejercicios, entrenamientos, plantillas y feedback.
- El cliente usa siempre el mismo enlace: `client.html?client=CODIGO`.
- La vista cliente solo consulta hoy y ayer.

## Archivos

- `index.html`: panel administrador.
- `client.html`: vista cliente.
- `style.css`: estilos.
- `app.js`: logica de admin, cliente y conexion Supabase.
- `manifest.webmanifest`: PWA.
- `sw.js`: service worker con cache versionada.
- `logo.png`: logo.
- `supabase_schema.sql`: tablas, funciones y seguridad de Supabase.

## Configurar Supabase

1. Crea el proyecto en Supabase.
2. Abre `SQL Editor`.
3. Copia todo el contenido de `supabase_schema.sql`.
4. Ejecutalo una vez.
5. Abre `index.html`.
6. Pulsa `Primera configuracion`.
7. Define una contrasena admin de al menos 8 caracteres.

Esa contrasena admin no es la contrasena de la base de datos. Es solo para entrar al panel FisioBeat.

## Probar en local

```bash
python3 -m http.server 8080
```

Admin:

```text
http://localhost:8080/index.html
```

Cliente:

```text
http://localhost:8080/client.html?client=CODIGO_DEL_CLIENTE
```

## Flujo admin

1. Entra en `index.html`.
2. Introduce la contrasena admin.
3. Crea cliente y PIN.
4. Crea entrenamientos por fecha.
5. Puedes dejar cargada la semana completa.
6. Genera enlace del cliente.
7. Envia enlace + PIN una sola vez.

## Flujo cliente

1. Abre `client.html?client=CODIGO`.
2. Elige idioma ES/EN.
3. Introduce PIN.
4. Ve `Hoy` o `Ayer`.
5. Marca completado, esfuerzo, molestias y nota.
6. El feedback queda guardado en Supabase.

## GitHub Pages

1. Sube los archivos a la raiz del repositorio.
2. Ve a GitHub -> Settings -> Pages.
3. Selecciona `Deploy from branch`.
4. Rama `main`, carpeta `/root`.
5. URL admin:

```text
https://usuario.github.io/repositorio/index.html
```

URL cliente:

```text
https://usuario.github.io/repositorio/client.html?client=CODIGO
```

## Cache

Cada version debe cambiar:

- `APP_VERSION` en `app.js`.
- Query strings de `index.html` y `client.html`.
- Nombre de cache en `sw.js`.

Version actual: `2026.06.26.1`.

## Seguridad

- No publiques claves secretas de Supabase.
- La app solo usa la publishable key.
- Las tablas tienen RLS activado y sin acceso directo anonimo.
- El acceso se hace por funciones SQL con contrasena admin o PIN de cliente.
- No guardes datos clinicos sensibles sin revisar requisitos legales y privacidad.
