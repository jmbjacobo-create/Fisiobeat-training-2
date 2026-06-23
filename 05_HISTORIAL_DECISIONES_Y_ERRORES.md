# Historial de decisiones y errores detectados

## Decisiones clave
1. No usar Lovable por coste/créditos.
2. Hacer una PWA estática gratuita para GitHub Pages.
3. No usar backend en V1.
4. Usar localStorage para admin.
5. Enviar plan al cliente embebido en el enlace.
6. Proteger acceso con PIN.
7. Vista cliente con solo hoy + ayer.
8. Mantener historial completo solo en admin.
9. Añadir idioma ES/EN en vista cliente.
10. Usar logo FisioBeat con estética oscura/naranja.

## Problemas encontrados
### Error Lovable/Supabase
Mensaje:
`permission denied for function has_role`

Causa probable:
Permisos de Supabase/RLS mal configurados.

Decisión:
Abandonar Lovable y crear versión estática gratuita.

### Error añadir ejercicio
Síntoma:
Al pulsar Añadir ejercicio o Ejercicio rápido, la pantalla parecía reiniciarse y no guardaba nada.

Correcciones necesarias:
- Botones `type="button"`.
- Evitar submit implícito.
- Guardar estado inmediatamente.
- Renderizar de nuevo tras modificar estado.

### Error PWA enlace cliente
Síntoma:
El cliente añadía el enlace a pantalla de inicio, pero al abrirlo se cargaba admin.

Corrección:
Usar `client.html?plan=...` en vez de `#plan=...`.

### Error notas de bloque no visibles
Síntoma:
Admin escribía notas del bloque, pero cliente no las veía.

Corrección:
Mostrar `block.notes` en la vista cliente antes de ejercicios, con etiqueta `Indicaciones del bloque / Block instructions`.

## Versión actual de referencia
V7:
- Cliente + idioma.
- Enlace cliente en `client.html?plan=...`.
- Notas de bloque visibles.
- Caché actualizada.
- Mobile-first.

