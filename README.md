# Playwright Agentic AI Course — Flujo con GitHub Actions (sin Spira)

Proyecto base para seguir el curso **Playwright & Agentic AI: Building Autonomous Test Frameworks** (TAU) usando **GitHub Issues + GitHub Actions** en lugar de SpiraPlan.

## Estructura del proyecto

```text
pw_agentic_course/
├── .github/
│   ├── agents/
│   │   ├── playwright-test-planner.agent.md    # Agente Planner
│   │   ├── playwright-test-generator.agent.md  # Agente Generator
│   │   └── playwright-test-healer.agent.md     # Agente Healer
│   ├── ISSUE_TEMPLATE/
│   │   └── requirement.md                      # Plantilla de Requisitos (reemplaza Spira)
│   └── workflows/
│       ├── playwright.yml                      # CI: ejecuta tests, sube reportes y abre Issue si falla
│       └── copilot-setup-steps.yml             # Setup de entorno para agentes en GitHub
├── requirements/
│   └── requirements.md                         # 5 requisitos mockup listos para crear Issues
├── specs/                                      # Planes de prueba generados por el Planner (*.md)
├── tests/
│   └── seed.spec.ts                            # Test semilla que abre la AUT
├── playwright.config.ts
└── package.json
```

---

## Guía Paso a Paso

### Paso 1: Inicializar Git y subir el repositorio a GitHub

```bash
git init -b main
git add .
git commit -m "chore: initial Playwright agentic setup with GitHub Actions"
```

Crea un repositorio vacío en GitHub (por ejemplo `pw-agentic-course`) y conéctalo:

```bash
git remote add origin https://github.com/<TU_USUARIO>/pw-agentic-course.git
git push -u origin main
```

Al hacer push a `main`, se ejecutará automáticamente el workflow **Playwright E2E CI** en la pestaña **Actions**.

---

### Paso 2: Crear los 5 Requisitos como GitHub Issues (reemplaza Spira Requirements)

Abre `requirements/requirements.md` y crea 5 Issues en GitHub usando la plantilla **Test Requirement** (o desde la terminal si tienes `gh` CLI instalado).

---

### Paso 3: Fase **Planner** (Issue → `specs/*.md`)

1. Crea una rama para el requisito:
   ```bash
   git checkout -b feat/req-01-practice-form
   ```
2. Invoca al agente `playwright-test-planner` con un prompt como:
   > *"Usando `tests/seed.spec.ts` como punto de partida, explora `https://ui.rexjones2.com/practice-form` y crea un plan de pruebas completo para el requisito REQ-01 en `specs/practice-form.md`."*
3. Revisa el plan generado en `specs/practice-form.md`.

---

### Paso 4: Fase **Generator** (`specs/*.md` → `tests/*.spec.ts`)

1. Invoca al agente `playwright-test-generator`:
   > *"Genera los tests de Playwright para todos los escenarios definidos en `specs/practice-form.md` usando `tests/seed.spec.ts` y guárdalos en `tests/practice-form/`."*
2. Ejecuta localmente para verificar:
   ```bash
   npm run test:chromium
   ```
3. Haz commit, sube la rama y abre un **Pull Request** enlazando el Issue (`Closes #1`):
   ```bash
   git add specs/ tests/
   git commit -m "test(req-01): add plan and Playwright specs for practice form"
   git push -u origin feat/req-01-practice-form
   ```
4. En el PR verás ejecutarse automáticamente **Playwright E2E CI**. Si pasa en verde, haz **Merge** a `main`.

---

### Paso 5: Fase **Healer** (practicar auto-reparación con GitHub Actions)

Para practicar el ciclo de fallo y curación:
1. Rompe intencionalmente un locator en uno de tus tests (por ejemplo cambia `'Submit'` por `'Submit Form Now'`) y súbelo a `main` (o dispara el workflow manualmente desde **Actions → Run workflow**).
2. **GitHub Actions** ejecutará las pruebas, subirá el reporte HTML + traces como Artifacts y abrirá automáticamente un **GitHub Issue** `[Healer] Playwright test failure`.
3. Invoca al agente `playwright-test-healer`:
   > *"Ejecuta las pruebas fallidas, diagnostica el fallo del Issue abierto en CI y repara el selector roto. Verifica que toda la suite pase."*
4. Crea un PR con el fix (`Fixes #<numero-del-issue>`) y comprueba que CI vuelva a pasar en verde.
