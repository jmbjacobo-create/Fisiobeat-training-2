# FisioBeat Training

PWA estatica para crear planificaciones diarias de entrenamiento y enviarlas a clientes mediante enlace privado + PIN.

## Archivos de la app

- `index.html`: panel administrador.
- `client.html`: vista privada del cliente.
- `style.css`: estilos mobile-first con estetica FisioBeat.
- `app.js`: logica de admin, cliente, cifrado, backup y localStorage.
- `manifest.webmanifest`: configuracion PWA del panel admin.
- `sw.js`: service worker con limpieza de caches antiguas.
- `logo.png`: icono/logo de FisioBeat.

## Probar en local

Abre una terminal en esta carpeta y arranca un servidor local:

```bash
python3 -m http.server 8080
```

Admin:

```text
http://localhost:8080/index.html
```

Cliente:

```text
http://localhost:8080/client.html?plan=TOKEN_GENERADO
```

## Flujo recomendado

1. Entra en `index.html`.
2. Crea un cliente y asignale un PIN.
3. Crea o edita ejercicios en la biblioteca.
4. Planifica el entrenamiento por fecha: Calentamiento, Fuerza y WOD / Funcional.
5. Guarda el entrenamiento.
6. Genera el enlace privado del cliente.
7. Envia el enlace `client.html?plan=...` y el PIN.

La vista cliente solo muestra hoy y ayer. No muestra futuro, semana completa, historico antiguo ni panel admin.

## GitHub Pages

1. Sube los archivos de la app a la raiz del repositorio.
2. En GitHub, ve a Settings -> Pages.
3. Elige Deploy from branch.
4. Selecciona `main` y `/root`.
5. Abre la URL publicada, por ejemplo:

```text
https://usuario.github.io/repositorio/index.html
```

Desde esa URL genera los enlaces de cliente. Deben tener este formato:

```text
https://usuario.github.io/repositorio/client.html?plan=...
```

## PWA y cache

Cada version debe cambiar:

- `APP_VERSION` en `app.js`.
- Query strings de `index.html` y `client.html`.
- Nombre de cache en `sw.js`.

Si el navegador carga una version vieja, abre la URL con `?v=VERSION_NUEVA`, cierra la app instalada y vuelve a abrirla. En caso extremo, borra datos del sitio en el navegador.

## Limitaciones V1

- Sin backend: los datos del admin viven en el navegador.
- Haz backups JSON con frecuencia.
- Si cambias un plan, genera y envia un nuevo enlace.
- El feedback del cliente se copia o comparte; no vuelve automaticamente al admin.
- No usar para datos clinicos sensibles sin un backend seguro.
