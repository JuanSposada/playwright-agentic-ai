# Requisitos del Proyecto (Mockup equivalente a Spira Requirements)

Estos **5 requisitos mínimos** cubren los módulos clave de la aplicación de práctica del curso (`https://ui.rexjones2.com`) para practicar todo el ciclo **Planner → Generator → GitHub Actions CI → Healer**.

> **Cómo usarlos:** Crea un **GitHub Issue** por cada requisito usando la plantilla `.github/ISSUE_TEMPLATE/requirement.md` (o pásalos directamente al agente `playwright-test-planner`).

---

## [REQ-01] Formulario de Registro de Estudiantes (Practice Form)
- **Ruta:** `/practice-form`
- **Objetivo:** Verificar el registro completo de un estudiante, dependencias entre selectores y validación de campos obligatorios.
- **Criterios de Aceptación:**
  - [ ] Completar todos los campos válidos (`First name`, `Last name`, `Gender`, `Mobile (10 Digits)`, `Email`, `Date of birth`, `Current Address`, `Programming language`, `Country`, `State / Province`, `City / County`) y enviar el formulario.
  - [ ] Al seleccionar `Country` (ej. `USA`), se habilita/puebla dinámicamente `State / Province`, y al elegir estado (ej. `Texas`), se puebla `City / County`.
  - [ ] Al hacer clic en **Submit**, aparece el modal **"Thanks for submitting the form"** mostrando una tabla con todos los datos exactos ingresados, incluyendo el lenguaje seleccionado (ej. `TypeScript`).
  - [ ] Caso negativo: intentar enviar el formulario sin completar campos obligatorios (`First name*`, `Last name*`, `Gender*`, `Programming language*`) no debe abrir el modal de confirmación.
- **Salidas esperadas:**
  - Plan: `specs/practice-form.md`
  - Tests: `tests/practice-form/`

---

## [REQ-02] Gestión y Búsqueda en Web Tables
- **Ruta:** `/webtables`
- **Objetivo:** Validar lectura, búsqueda y operaciones CRUD en una tabla dinámica HTML.
- **Criterios de Aceptación:**
  - [ ] La tabla carga registros iniciales visibles con sus columnas correspondientes.
  - [ ] Al agregar un nuevo registro con datos válidos, aparece reflejado en la tabla.
  - [ ] Al buscar/filtrar por nombre o texto parcial, la tabla muestra únicamente las filas coincidentes.
  - [ ] Al editar o eliminar un registro existente, el cambio se refleja inmediatamente en la tabla.
- **Salidas esperadas:**
  - Plan: `specs/web-tables.md`
  - Tests: `tests/web-tables/`

---

## [REQ-03] Interacciones de Botones y Múltiples Checkboxes
- **Rutas:** `/buttons` y `/buttons-checkbox`
- **Objetivo:** Verificar distintos tipos de eventos de ratón y selección múltiple de checkboxes.
- **Criterios de Aceptación:**
  - [ ] En `/buttons`, probar clic simple, doble clic y clic derecho (context menu), validando el mensaje de confirmación de cada acción.
  - [ ] En `/buttons-checkbox`, marcar y desmarcar checkboxes individuales y múltiples, verificando que el estado visual y el resultado mostrado coincidan con la selección.
  - [ ] Verificar que desmarcar todas las opciones limpie o actualice correctamente el estado seleccionado.
- **Salidas esperadas:**
  - Plan: `specs/buttons-and-checkboxes.md`
  - Tests: `tests/buttons-and-checkboxes/`

---

## [REQ-04] Propiedades Dinámicas y Esperas Inteligentes (Dynamic Properties)
- **Ruta:** `/dynamic-properties`
- **Objetivo:** Validar elementos que aparecen, se habilitan o cambian de estilo tras un retraso asíncrono (sin usar `waitForTimeout`, ideal para practicar auto-waiting y el agente **Healer**).
- **Criterios de Aceptación:**
  - [ ] Verificar que el botón inicialmente deshabilitado pase a estar habilitado después del retraso esperado.
  - [ ] Verificar que el elemento con visibilidad diferida se vuelva visible en el DOM y sea interactuable.
  - [ ] Verificar el cambio de estado/color dinámico cuando se cumple el temporizador.
- **Salidas esperadas:**
  - Plan: `specs/dynamic-properties.md`
  - Tests: `tests/dynamic-properties/`

---

## [REQ-05] Alertas del Navegador y Modales (Alerts & Modal Dialogs)
- **Rutas:** `/alerts` y `/modal-dialogs`
- **Objetivo:** Probar manejo de diálogos nativos de JavaScript (`alert`, `confirm`, `prompt`) y diálogos modales en el DOM.
- **Criterios de Aceptación:**
  - [ ] En `/alerts`, aceptar un `alert` simple y verificar que el diálogo se maneja sin bloquear la ejecución.
  - [ ] En `/alerts`, probar aceptar y cancelar un `confirm`, validando el texto resultante en pantalla.
  - [ ] En `/alerts`, ingresar texto en un `prompt` y confirmar que el valor ingresado se refleja en la UI.
  - [ ] En `/modal-dialogs`, abrir el modal, validar su título/contenido y cerrarlo correctamente verificando que desaparezca de la vista.
- **Salidas esperadas:**
  - Plan: `specs/alerts-and-modals.md`
  - Tests: `tests/alerts-and-modals/`
