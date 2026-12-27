# Especificación de Requisitos de Software (SRS)
## TASKMASTER — Versión 1.0

**Estado:** Baseline inicial  
**Tipo de producto:** Aplicación web frontend  
**Persistencia:** localStorage del navegador

## 1. Introducción
### 1.1 Propósito
Definir los requisitos funcionales y no funcionales de TASKMASTER v1.0 para guiar su diseño, implementación y validación.

### 1.2 Alcance
TASKMASTER permite a una persona gestionar tareas desde un navegador. Incluye operaciones CRUD, clasificación, fechas límite, búsqueda, filtros y métricas básicas.

### 1.3 Fuera de alcance
Autenticación, colaboración multiusuario, sincronización remota, notificaciones push, archivos adjuntos, API de terceros y facturación.

## 2. Usuarios y supuestos
- Usuario principal: persona que organiza sus propias tareas.
- Se asume un navegador moderno con JavaScript habilitado.
- Los datos se almacenan en el navegador y perfil que usa la aplicación.

## 3. Requisitos funcionales
| ID | Requisito | Criterio de aceptación |
|---|---|---|
| RF-001 | Crear tarea | Se guarda una tarea con título válido. |
| RF-002 | Editar tarea | Los cambios se reflejan en el tablero. |
| RF-003 | Eliminar tarea | La tarea desaparece tras confirmación. |
| RF-004 | Cambiar estado | La tarea puede pasar a pendiente o completada desde el control rápido. |
| RF-005 | Asignar prioridad | Se permite baja, media o alta. |
| RF-006 | Fecha límite | Se puede registrar una fecha opcional. |
| RF-007 | Buscar | Se busca por título y descripción. |
| RF-008 | Filtrar | Se filtra por estado y prioridad. |
| RF-009 | Estadísticas | Se muestran total, pendientes, en progreso y completadas. |
| RF-010 | Persistencia | Las tareas permanecen después de recargar la página. |

## 4. Requisitos no funcionales
- RNF-001 Responsive: usable en móvil y escritorio.
- RNF-002 Mantenibilidad: separar presentación, reglas de negocio y persistencia.
- RNF-003 Validación: título obligatorio; límites de longitud; enumeraciones controladas.
- RNF-004 Accesibilidad: etiquetas, navegación por teclado y mensajes accesibles.
- RNF-005 Resiliencia: JSON corrupto en almacenamiento no debe impedir iniciar la aplicación.
- RNF-006 Seguridad: insertar texto de usuario mediante APIs seguras del DOM; no interpretar contenido como HTML.
- RNF-007 Rendimiento: renderizado local adecuado para un volumen pequeño de tareas personales.

## 5. Reglas de negocio
- RN-001 El título es obligatorio y admite hasta 100 caracteres.
- RN-002 La descripción admite hasta 500 caracteres.
- RN-003 Prioridad: low, medium o high.
- RN-004 Estado: pending, in-progress o completed.
- RN-005 La fecha límite es opcional.
- RN-006 Completar una tarea actualiza su estado a completed.
- RN-007 El porcentaje completado es tareas completadas / total × 100; si no hay tareas, es 0.

## 6. Restricciones
- Sin backend en v1.
- localStorage depende del navegador y del origen web.
- No hay sincronización entre equipos.
- La aplicación requiere servirse por HTTP local o hosting estático por el uso de módulos ES.

## 7. Evolución prevista
v2: backend REST, PostgreSQL, usuarios, autenticación, autorización, auditoría y sincronización.
v3: despliegue contenerizado, CI/CD, observabilidad y controles de seguridad reforzados.
