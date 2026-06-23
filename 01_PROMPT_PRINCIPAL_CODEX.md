# PROMPT PRINCIPAL PARA CODEX — FisioBeat Training

Quiero reconstruir desde cero una aplicación llamada **FisioBeat Training**.

Es una web app/PWA para que un entrenador/fisioterapeuta pueda crear planificaciones diarias personalizadas para clientes. El cliente recibe un enlace privado, introduce un PIN y ve únicamente su entrenamiento de hoy y el de ayer. La aplicación debe ser muy sencilla para el cliente, rápida para el administrador y visualmente profesional.

## Objetivo del proyecto
Crear una PWA gratuita y publicable en GitHub Pages, sin servidor ni backend obligatorio en la primera versión.

Debe funcionar con archivos estáticos:

- `index.html`: panel administrador.
- `client.html`: vista del cliente.
- `style.css`: diseño completo.
- `app.js`: lógica.
- `manifest.webmanifest`: instalación como app.
- `sw.js`: service worker/cache control.
- `logo.png`: logo FisioBeat.

## Identidad visual
Marca: **FisioBeat**.

Estética:
- Fondo negro/azul muy oscuro.
- Texto blanco.
- Detalles naranja intenso.
- Tarjetas con bordes suaves.
- Estilo premium deportivo, tipo boutique fitness.
- Mobile-first.
- Muy limpio, sin parecer plantilla genérica.

## Funcionalidad administrador
El panel administrador debe permitir:

1. Crear clientes.
2. Editar clientes.
3. Asignar PIN a cada cliente.
4. Generar enlace privado del cliente.
5. Crear entrenamiento por cliente y fecha.
6. Crear bloques dentro del entrenamiento:
   - Calentamiento.
   - Fuerza.
   - WOD / Funcional.
7. Cada bloque debe tener:
   - Notas del bloque.
   - Ejercicios añadidos desde biblioteca.
   - Ejercicios rápidos creados sobre la marcha.
8. Las notas del bloque son obligatorias en la vista cliente si existen.
9. Crear biblioteca de ejercicios.
10. Cada ejercicio puede tener:
    - Nombre.
    - Categoría.
    - Instrucciones.
    - URL de YouTube.
    - Miniatura automática de YouTube.
11. Crear plantillas reutilizables.
12. Duplicar día.
13. Guardar entrenamiento.
14. Exportar/importar backup JSON.

## Funcionalidad cliente
El cliente entra mediante enlace privado + PIN.

Debe ver:

1. Selector de idioma: Español / Inglés.
2. Pantalla de PIN.
3. Al desbloquear:
   - Logo.
   - Nombre del cliente.
   - Fecha.
   - Entrenamiento de hoy.
   - Entrenamiento de ayer.
4. No debe ver:
   - Semana completa.
   - Entrenamientos futuros.
   - Entrenamientos anteriores a ayer.
   - Panel administrador.
5. Cada entrenamiento debe mostrar los bloques:
   - Calentamiento.
   - Fuerza.
   - WOD / Funcional.
6. Cada bloque debe mostrar primero las notas/indicaciones del bloque y después los ejercicios.
7. Cada ejercicio debe mostrar:
   - Nombre.
   - Instrucciones.
   - Botón o tarjeta de vídeo si hay enlace de YouTube.
8. Feedback del cliente:
   - Marcar completado.
   - Esfuerzo: Fácil / Medio / Duro / Muy duro.
   - Dolor: No / Sí.
   - Nota libre.

## Problema crítico corregido que NO debe volver a ocurrir
En versiones anteriores, al pulsar **Añadir ejercicio** o **Ejercicio rápido**, la pantalla se refrescaba y el ejercicio no quedaba añadido.

Debe estar garantizado que:
- Los botones no hacen submit ni recargan la pantalla.
- Todos los botones de acción usan `type="button"`.
- Al añadir ejercicio, se actualiza el estado y se guarda inmediatamente.
- Al añadir ejercicio rápido, se actualiza el estado y se guarda inmediatamente.
- Al quitar ejercicio, se actualiza el estado y se guarda inmediatamente.
- Las notas de bloque se sincronizan antes de guardar o generar enlace.

## Problema crítico corregido de enlace cliente/PWA
En versiones anteriores, si el cliente añadía el enlace a pantalla de inicio, al abrirlo se cargaba el panel administrador.

Debe evitarse así:
- El enlace del cliente debe apuntar a `client.html?plan=...`, no a `index.html#plan=...`.
- `manifest.webmanifest` debe tener `start_url` para el admin, pero la vista cliente debe poder instalarse o abrirse sin redirigir al admin.
- Si el usuario está en `client.html`, la app debe renderizar siempre vista cliente.
- No se debe perder el parámetro `?plan=...` al abrir desde pantalla de inicio.

## Idiomas
La vista cliente debe permitir elegir:
- Español.
- Inglés.

El cliente debe poder elegir idioma antes de meter el PIN y también cambiarlo dentro de su vista.

Textos traducibles:
- Entrenamiento de hoy.
- Entrenamiento de ayer.
- Calentamiento.
- Fuerza.
- WOD / Funcional.
- Indicaciones del bloque / Block instructions.
- Introduce PIN / Enter PIN.
- Marcar completado / Mark as completed.
- Esfuerzo / Effort.
- Dolor / Pain.
- Nota / Note.
- Ver vídeo / Watch video.

Los ejercicios, notas e instrucciones escritos por el administrador NO se traducen automáticamente; se muestran tal como fueron escritos.

## Sistema de datos local
Versión 1 sin backend:
- Guardar datos del administrador en `localStorage`.
- Exportar/importar backup JSON.
- El enlace del cliente contiene la planificación serializada y protegida por PIN.
- El cliente no sincroniza feedback automáticamente con el administrador en esta versión.

## Seguridad/privacidad en versión sin backend
- No guardar datos clínicos sensibles.
- El PIN debe servir para proteger el enlace, aunque no es seguridad médica real.
- Mostrar aviso en documentación de que para datos clínicos reales hará falta backend seguro.

## Generación de enlace cliente
El admin debe poder generar un enlace como:

`https://dominio.github.io/fisiobeat-training/client.html?plan=TOKEN`

El `TOKEN` debe contener:
- Nombre del cliente.
- PIN o hash/verificación del PIN.
- Entrenamientos relevantes o todos los entrenamientos necesarios.
- Fecha de generación.
- Versión del payload.

Al abrir el enlace:
- Se pide PIN.
- Si PIN correcto, se descifra o valida la planificación.
- Se muestra hoy y ayer según fecha local.

## Requisito de visibilidad de entrenamientos
Vista cliente:
- Mostrar solo hoy y ayer.
- Si no hay entrenamiento para hoy, mostrar mensaje claro.
- Si no hay entrenamiento de ayer, no mostrarlo o mostrarlo vacío de forma limpia.

Panel admin:
- Mantener historial completo.

## Diseño de pantallas
### Admin
- Header con logo, nombre FisioBeat Training y versión.
- Menú/tabs:
  - Dashboard.
  - Clientes.
  - Planificador.
  - Biblioteca.
  - Plantillas.
  - Backup.
- Botones grandes y claros.
- Vista móvil perfectamente utilizable.

### Cliente
- Pantalla minimalista.
- Logo arriba.
- Selector ES/EN.
- PIN.
- Cards desplegables para Hoy y Ayer.
- Dentro de cada día, cards desplegables para bloques.
- Notas del bloque destacadas antes de ejercicios.
- Ejercicios con vídeo y miniatura.

## Tests obligatorios antes de terminar
Probar manualmente:

1. Crear cliente.
2. Asignar PIN.
3. Crear ejercicio en biblioteca.
4. Crear entrenamiento para hoy.
5. Escribir notas en Calentamiento.
6. Escribir notas en WOD.
7. Añadir ejercicio desde biblioteca.
8. Añadir ejercicio rápido.
9. Quitar ejercicio.
10. Guardar entreno.
11. Generar enlace de cliente.
12. Abrir `client.html?plan=...` en navegador.
13. Cambiar idioma ES/EN.
14. Meter PIN correcto.
15. Confirmar que se ven notas del bloque.
16. Confirmar que se ven ejercicios.
17. Confirmar que se ve solo hoy y ayer.
18. Confirmar que no se abre panel admin desde el enlace cliente.
19. Confirmar que la app funciona tras recargar.
20. Confirmar que no hay errores en consola.

## Entrega esperada
Entrega archivos listos para GitHub Pages:

- `index.html`
- `client.html`
- `style.css`
- `app.js`
- `manifest.webmanifest`
- `sw.js`
- `logo.png`
- `README.md`

También crea documentación corta:
- Cómo subir a GitHub Pages.
- Cómo generar enlace cliente.
- Cómo limpiar caché si carga versión antigua.
- Limitaciones de la versión sin backend.

