# CONTEXT.md — Core UI Design System

## Propósito

`@abelardo-salazar/core-ui-design-system` (v0.15.0) es la librería de componentes React accesibles de la marca personal de Abelardo Salazar, construida sobre Radix UI y Tailwind CSS v4. Provee los tokens visuales, primitivos de interfaz, componentes compuestos y utilidades de accesibilidad que consumen los proyectos del ecosistema.

## Stack real

- **Framework:** React 19 (`^19.2.0`) + TypeScript (`~5.9.3`)
- **Build:** Vite 7 (`^7.2.4`) en Library Mode + `vite-plugin-dts`
- **Estilos:** Tailwind CSS v4 (`^4.1.18`, `@tailwindcss/vite`, `@tailwindcss/cli`) + `tailwindcss-animate`
- **Headless / Primitivos:** Radix UI (`@radix-ui/react-*`), `cmdk`, `sonner`, `@daypicker/react`, `@tanstack/react-table`, `recharts`
- **Variantes y utilidades:** `class-variance-authority`, `clsx`, `tailwind-merge`, `date-fns`
- **Iconografía y tipografía:** `@radix-ui/react-icons`, `@fontsource/ubuntu`
- **Documentación y Testing:** Storybook 10 (`@storybook/react-vite`), Vitest 4 (`@vitest/browser-playwright`), Playwright, ESLint 9, Prettier 3

## Estructura de carpetas

- `src/components/`: 48 carpetas de componentes (`Alert`, `Button`, `Card`, `Chart`, `DataTable`, `Dialog`, `NavigationBar`, `Select`, `Toast`, `Typography`, etc.), cada una con `Nombre.tsx`, `Nombre.stories.tsx`, `index.ts` y opcionalmente `nombreVariants.ts`.
- `src/utils/`: utilidades compartidas (`cn.ts`, `announce.ts`, `fileDrop.ts`, `initialMonth.ts`).
- `src/tailwind.css`: fuente única de verdad de los tokens de diseño y capas base (publicado sin compilar como `./tailwind.css`).
- `src/index.ts`, `src/charts.ts`, `src/locale.ts`: puntos de entrada (barrels) de la librería.
- `scripts/`: scripts de verificación (`verify-client-directives.mjs`, `verify-tailwind-consumer.mjs`, `verify-fonts.mjs`, `verify-third-party-notices.mjs`, `verify-readme.mjs`, `client-entry-points.mjs`).
- `.storybook/`: configuración de Storybook 10 y utilidades de tema/pseudo-estados.
- `ARCHITECTURE.md`: registro de decisiones de arquitectura y su porqué.

## Comandos principales

```bash
npm run lint                      # ESLint en todo el repo
npm run format:check              # Verificar formato con Prettier
npm run test                      # Vitest (tests de navegador y Storybook)
npm run build                     # Verificación RSC + tsc -b + vite build + post-build + notices
npm run storybook                 # Servidor de desarrollo Storybook en puerto 6006
npm run build-storybook           # Build estático de Storybook
npm run verify:tailwind-consumer  # Verifica consumo de ./tailwind.css
npm run verify:fonts              # Verifica empaquetado de fuentes Ubuntu
npm run verify:readme             # Verifica documentación de componentes/props en README
```

## Reglas de desarrollo (migradas de `CLAUDE.md` y `.claude/rules/components.md`)

- **API pública:** No modificar la API pública de componentes en producción sin justificar el breaking change.
- **Dependencias:** No agregar dependencias externas sin verificar si ya existe algo en el repo; al agregar/actualizar `dependencies`, verificar en el lockfile si usa `'use client'` o estado compartido y aplicar el criterio de `ARCHITECTURE.md`.
- **Arquitectura:** Si una tarea contradice `ARCHITECTURE.md`, detenerse y avisar antes de implementarla.
- **Idioma:** Comentarios de código y salida de scripts en inglés; `README.md`, `ARCHITECTURE.md`, `CHANGELOG.md` y texto visible de stories en español neutro (sin voseo).
- **Documentación de versiones:** Todo componente o prop nuevo lleva su marca en `README.md` en el mismo PR (`**Desde X.Y.**` o `_(desde X.Y)_`). Los cambios van a `[Unreleased]` en `CHANGELOG.md`.
- **Componentes y estilos:** Usar solo tokens semánticos de color y `ring-primary` para foco. Declarar `'use client'` y registrar en `scripts/client-entry-points.mjs` cuando corresponda. Auditar controles interactivos contra objetivo táctil de `44px`, incluir `[-webkit-tap-highlight-color:transparent]` y `select-none` según las reglas táctiles.
- **Tests:** Todo componente nuevo o modificado lleva `play` functions en Storybook; usar `tags: ['real-css']` cuando la aserción dependa de CSS aplicado.
- **Flujo Git:** Ramas con prefijo `feat/`, `fix/`, `docs/`, `chore/` (excepto `dependabot/`). PR obligatorio con check `verify` y Squash & Merge. Nunca commits directos a `main`, ni mergear/publicar tags `v*` sin autorización explícita.

## Relación con `00-brand-core/BRAND.md`

`src/tailwind.css` es la fuente de verdad técnica de los tokens que `00-brand-core/BRAND.md` documenta para la identidad visual de Abelardo Salazar:

- **Paleta base y jerarquía cromática:** Coincidencia exacta entre `src/tailwind.css` y `BRAND.md`:
  - Claro: Primario Navy (`#302b6e`), Secundario Forest (`#235e43`), Acento Olive (`#426020`), Base `#ffffff` / `#fcfcfc` / `#f3f4f6`, Contenido `#282524`.
  - Oscuro: Primario Lavender (`#b7b1ff`), Secundario Mint (`#2dd287`), Acento Lime (`#9ed261`), Base `#141414` / `#1f1f1f` / `#292929`, Contenido `#ffffff`.
- **Feedback:** Info (`#3b82f6`), Success (`#22c55e`), Warning (`#eab308`), Error (`#ef4444` con `--error-focus: #b91c1c`).
- **Tipografía y radios:** `Ubuntu` (pesos 300, 400, 500, 700 autoalojados vía `@fontsource/ubuntu`), `--rounded-box: 1rem` y `--rounded-btn: 0.5rem`.
- **Notas / observaciones menores (sin discrepancias de código):**
  - `BRAND.md` menciona `text-muted` (`#5E5C5B` claro / `#B8B8B8` oscuro) como derivado para documentos que aún no existe como token en el DS.
  - `BRAND.md` (sección *Jerarquía cromática*, modo claro) escribe `#FCFCFF` para la base secundaria, mientras que su propia tabla de paleta y `src/tailwind.css` definen `--palette-off-white: #fcfcfc`.

## Estado actual

- Versión publicada/actual en `package.json`: `0.15.0`.
- Migración de contexto completada hacia `CONTEXT.md`, `SPEC.md` y `HANDOFF.md`.
- Código fuente de componentes sin modificaciones durante esta migración.
