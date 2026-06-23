# Especificación funcional completa — FisioBeat Training

## 1. Descripción
Aplicación privada de planificación de entrenamiento para FisioBeat. El administrador crea entrenamientos diarios personalizados y el cliente accede mediante enlace privado + PIN.

## 2. Usuarios
### Administrador
Jacobo/FisioBeat. Crea clientes, entrenamientos, biblioteca, plantillas y enlaces.

### Cliente
Recibe un enlace, introduce PIN y ve su entrenamiento diario.

## 3. Modelo mental
El cliente no debe pensar. Abre, mete PIN, ve qué tiene que hacer hoy.

El administrador debe trabajar rápido. Crea bloques, reutiliza ejercicios y plantillas.

## 4. Módulos admin
### Dashboard
Resumen:
- Número de clientes.
- Entrenos creados.
- Ejercicios en biblioteca.
- Plantillas guardadas.

### Clientes
Campos:
- Nombre.
- Email opcional.
- Teléfono opcional.
- PIN.
- Estado activo/inactivo.
- Código/enlace privado.

Acciones:
- Crear.
- Editar.
- Borrar.
- Generar enlace.
- Copiar enlace.

### Planificador
Campos principales:
- Cliente.
- Fecha.
- Bloque Calentamiento.
- Bloque Fuerza.
- Bloque WOD / Funcional.

Cada bloque:
- Notas del bloque.
- Añadir desde biblioteca.
- Ejercicio rápido.
- Lista de ejercicios añadidos.

Acciones:
- Guardar entreno.
- Duplicar día.
- Guardar como plantilla.

### Biblioteca de ejercicios
Campos:
- Nombre.
- Categoría.
- Instrucciones.
- YouTube URL.
- Miniatura automática si el enlace es válido.

Categorías sugeridas:
- Calentamiento.
- Fuerza.
- WOD.
- Movilidad.
- Halterofilia.
- Core.

### Plantillas
Permite guardar bloques completos para reutilizarlos.

Ejemplo:
- Full body básico.
- Pierna fuerza.
- Upper body.
- WOD corto.
- Calentamiento rodilla.

### Backup
- Exportar JSON.
- Importar JSON.
- Resetear datos con confirmación.

## 5. Vista cliente
### Entrada
- Selector ES/EN.
- Campo PIN.
- Botón entrar.

### Vista desbloqueada
- Logo.
- Nombre cliente.
- Idioma.
- Fecha.
- Entrenamiento de hoy.
- Entrenamiento de ayer.

Cada entrenamiento:
- Título del día.
- Bloques desplegables.

Cada bloque:
- Título.
- Notas/indicaciones destacadas.
- Ejercicios.

Cada ejercicio:
- Nombre.
- Instrucciones.
- Vídeo si hay enlace.

Feedback:
- Completado.
- Esfuerzo.
- Dolor.
- Nota libre.

## 6. Reglas de negocio
- El cliente solo ve hoy y ayer.
- El admin conserva todo.
- Si el plan se cambia en versión sin backend, hay que generar y enviar nuevo enlace.
- El feedback no vuelve automáticamente al admin sin backend.

## 7. Idiomas
La interfaz cliente debe estar traducida a ES/EN. El contenido escrito por admin no se traduce.

## 8. Branding
Logo FisioBeat. Paleta:
- Background: #05060d / #080a12.
- Naranja: #ff7a00.
- Texto: #ffffff.
- Texto secundario: #aeb3c2.
- Tarjetas: #10131d.
- Bordes: #2a2f3d.

