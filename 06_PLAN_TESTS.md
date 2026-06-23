# Plan de pruebas para FisioBeat Training

## Prueba A: carga inicial
- Abrir `index.html`.
- Ver logo, dashboard y versión.
- No errores en consola.

## Prueba B: clientes
- Crear cliente "Pepe".
- Añadir PIN "1234".
- Confirmar que aparece en lista.

## Prueba C: biblioteca
- Crear ejercicio "Sentadilla".
- Categoría "Fuerza".
- Instrucciones: "5x5, descanso 2 min".
- YouTube URL válida.
- Confirmar que aparece.

## Prueba D: planificación
- Seleccionar Pepe.
- Seleccionar fecha de hoy.
- En Calentamiento, escribir notas.
- En Fuerza, añadir Sentadilla desde biblioteca.
- En WOD, escribir notas con AMRAP.
- Añadir ejercicio rápido.
- Confirmar que los ejercicios aparecen sin recargar.
- Guardar entreno.

## Prueba E: enlace cliente
- Generar enlace.
- Confirmar que contiene `client.html?plan=`.
- Abrir enlace en nueva pestaña.
- Confirmar que NO se abre admin.
- Elegir idioma ES.
- Meter PIN.
- Confirmar que se ve hoy.
- Confirmar que se ven notas del bloque.
- Confirmar que se ven ejercicios.

## Prueba F: idioma
- Cambiar a inglés.
- Confirmar textos de interfaz en inglés.
- Confirmar que notas escritas por admin no se traducen.

## Prueba G: pantalla de inicio iPhone
- Abrir enlace cliente en Safari.
- Añadir a pantalla de inicio.
- Abrir icono.
- Confirmar que abre cliente, no admin.
- Confirmar que no pierde plan.

## Prueba H: caché
- Subir nueva versión.
- Abrir con `?v=N`.
- Confirmar versión visible.
- Confirmar que no carga versión antigua.

