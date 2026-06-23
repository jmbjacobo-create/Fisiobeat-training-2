# AGENTS.md — Instrucciones para Codex

## Proyecto
FisioBeat Training es una PWA estática para planificaciones de entrenamiento personalizadas.

## Prioridades
1. Simplicidad para el cliente.
2. Rapidez para el administrador.
3. Mobile-first.
4. Sin backend en la primera versión.
5. Compatible con GitHub Pages.

## Restricciones técnicas
- No usar frameworks pesados salvo que el usuario lo pida.
- Preferible HTML + CSS + JavaScript vanilla.
- No usar dependencias externas obligatorias.
- Todo debe funcionar en GitHub Pages.
- No usar rutas que requieran servidor SPA fallback.
- `index.html` es admin.
- `client.html` es cliente.
- El enlace del cliente debe usar query param: `client.html?plan=...`.
- Evitar `#plan=...` porque iOS/PWA puede perder el fragmento al guardar en pantalla de inicio.

## Estilo de código
- JavaScript claro, modular por funciones.
- Nombres descriptivos.
- Nada de código minificado.
- Validar datos antes de usarlos.
- No romper datos antiguos si hay migraciones.

## PWA/cache
- Cada versión debe cambiar:
  - `APP_VERSION` en `app.js`.
  - Query strings de `index.html/client.html`.
  - Nombre de cache en `sw.js`.
- El service worker debe limpiar cachés antiguas.
- Para assets principales usar estrategia network-first para evitar servir código viejo eternamente.

## Botones/formularios
- Todo botón que no envíe formulario debe tener `type="button"`.
- No debe haber recargas accidentales al añadir ejercicios.
- Al añadir/quitar ejercicios, actualizar estado y render inmediatamente.
- Guardar automáticamente el borrador cuando cambian notas o ejercicios.

## Vista cliente
- Nunca mostrar admin desde `client.html`.
- Nunca mostrar semana completa.
- Mostrar solo hoy y ayer.
- Mostrar notas del bloque antes de ejercicios.
- Permitir idioma ES/EN en cliente.

## Tests antes de finalizar
Ejecutar pruebas manuales o automatizadas mínimas:
- Crear cliente.
- Añadir ejercicio desde biblioteca.
- Añadir ejercicio rápido.
- Guardar entrenamiento.
- Generar enlace cliente.
- Abrir `client.html?plan=...`.
- Meter PIN.
- Ver notas de bloque.
- Cambiar idioma.
- Confirmar ausencia de errores en consola.

