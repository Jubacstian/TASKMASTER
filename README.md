# TASKMASTER — Proyecto 01/50

Aplicación web de gestión de tareas. Primera versión frontend, modular y sin dependencias de terceros para ejecutar.

## Requisitos
- Navegador moderno (Firefox, Chrome o Chromium).
- Python 3 para iniciar un servidor HTTP local (incluido habitualmente en Linux Mint).
- Git recomendado para control de versiones.

## Ejecutar en Linux Mint
1. Descomprime `TASKMASTER.zip`.
2. Abre una terminal dentro de la carpeta `TASKMASTER`.
3. Ejecuta el iniciador:

   ```bash
   ./iniciar.sh
   ```

4. El iniciador abrirá el navegador. Para detener el servidor, vuelve a la terminal y presiona `Ctrl+C`.

Si el archivo no tiene permiso de ejecución, ejecuta `bash iniciar.sh`.

No abras `index.html` directamente con `file://`: los módulos JavaScript ES necesitan servirse mediante HTTP.

## Funcionalidades
- Crear, editar y eliminar tareas.
- Prioridades y estados.
- Fechas límite.
- Búsqueda y filtros.
- Dashboard de productividad.
- Persistencia local mediante `localStorage`.
- Diseño adaptable a escritorio y móvil.

## Estructura
- `index.html`: punto de entrada y estructura semántica.
- `src/app.js`: interfaz y eventos.
- `src/task-service.js`: reglas de negocio y validación.
- `src/storage.js`: persistencia.
- `src/styles.css`: presentación responsive.
- `docs/`: requisitos, arquitectura y plan de pruebas.
- `tests/`: casos de prueba manuales iniciales.

## Limitaciones conocidas de la versión 1
Los datos viven en el almacenamiento local del navegador y no se sincronizan entre dispositivos ni usuarios. No existe autenticación ni backend. No guardar información sensible en esta versión.

## Próxima evolución
Versión 2: API REST, backend, PostgreSQL, autenticación, autorización por usuario, pruebas automatizadas, Docker y CI/CD.
