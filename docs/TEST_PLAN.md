# Plan de pruebas — TASKMASTER v1.0

## Alcance
Validación funcional manual de los flujos principales de la versión local.

| ID | Escenario | Pasos | Resultado esperado |
|---|---|---|---|
| TC-001 | Crear tarea válida | Crear con título, prioridad y estado | Aparece en el tablero |
| TC-002 | Título vacío | Enviar formulario sin título | El navegador impide el envío |
| TC-003 | Editar tarea | Cambiar título y guardar | Se muestra el nuevo título |
| TC-004 | Eliminar tarea | Pulsar eliminar y confirmar | La tarea desaparece |
| TC-005 | Completar tarea | Marcar checkbox | Estado completado y estadísticas actualizadas |
| TC-006 | Buscar tarea | Escribir parte del título | Se muestran coincidencias |
| TC-007 | Filtrar prioridad | Seleccionar prioridad alta | Solo aparecen tareas de prioridad alta |
| TC-008 | Persistencia | Crear tarea y recargar | La tarea continúa visible |
| TC-009 | Filtro de hoy | Crear tarea con fecha de hoy y abrir Para hoy | La tarea aparece |
| TC-010 | Responsive | Abrir en móvil y escritorio | Controles utilizables sin desbordamiento horizontal |

## Criterio de salida
Todos los casos deben pasar en el navegador objetivo antes de etiquetar la versión 1.0.0 como candidata a entrega.
