# Arquitectura — TASKMASTER v1.0

## Estilo
Arquitectura frontend modular por responsabilidades. Es una arquitectura deliberadamente pequeña para el alcance de una aplicación personal local.

## Componentes
```text
Browser
  └── index.html
      ├── app.js                 Presentación, eventos y renderizado
      ├── task-service.js        Reglas de negocio, validación y filtros
      ├── storage.js             Adaptador de persistencia localStorage
      └── styles.css             Diseño responsive
```

## Flujo de creación
```text
Usuario
  -> Formulario
  -> app.js recoge los campos
  -> task-service.js valida y crea entidad
  -> storage.js persiste JSON
  -> app.js actualiza el tablero
```

## Modelo lógico de Task
| Campo | Tipo | Regla |
|---|---|---|
| id | string UUID | Identificador único |
| title | string | Obligatorio, máximo 100 |
| description | string | Opcional, máximo 500 |
| status | enum | pending / in-progress / completed |
| priority | enum | low / medium / high |
| dueDate | string ISO date | Opcional, YYYY-MM-DD |
| createdAt | ISO datetime | Fecha de creación |
| updatedAt | ISO datetime | Última actualización |

## Decisiones
- Vanilla JavaScript ES Modules para evitar dependencias de build en la primera entrega.
- localStorage por simplicidad de la versión individual.
- Construcción de elementos DOM y uso de `textContent` para no interpretar entradas del usuario como HTML.
- Separación de reglas de negocio para facilitar pruebas y migración futura.

## Evolución empresarial
```text
Web client -> HTTPS -> REST API -> Application services -> PostgreSQL
                                      ├── Authentication / authorization
                                      ├── Audit events
                                      └── Observability
```
La versión actual no implementa los componentes de la evolución empresarial.
