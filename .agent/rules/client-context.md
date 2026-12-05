# Contexto del Proyecto — Core UI Design System (`core-ui-design-system`)

> Contexto y restricciones exclusivas de la librería `@abelardo-salazar/core-ui-design-system`. Las convenciones generales viven en `base-conventions.md` y en las _skills_ compartidas.

## Producto y objetivo

- **Qué construimos:** Librería pública npm de componentes React 19 accesibles sobre Radix UI y Tailwind CSS v4 (Vite 7 Library Mode, Storybook 10, Vitest 4 + Playwright).
- **Fuente de verdad visual:** `src/tailwind.css` es la fuente única de verdad técnica de los tokens de marca (`00-brand-core/BRAND.md`): claro (Navy `#302b6e`, Forest `#235e43`, Olive `#426020`) y oscuro (Lavender `#b7b1ff`, Mint `#2dd287`, Lime `#9ed261`), tipografía `Ubuntu` vía `@fontsource/ubuntu`.

## Fuentes de verdad (orden de autoridad)

1. `ARCHITECTURE.md` — Si una tarea contradice `ARCHITECTURE.md`, detenerse y avisar antes de implementarla.
2. `CONTEXT.md` y `SPEC.md` — Estructura de barrels (`src/index.ts`, `src/charts.ts`, `src/locale.ts`) y scripts de verificación.

## Restricciones particulares de la librería

- **API pública:** No modificar la API pública de componentes en producción sin justificar el _breaking change_.
- **Dependencias:** No agregar dependencias externas sin verificar si ya existe algo en el repo; al agregar/actualizar `dependencies`, verificar en el lockfile si usa `'use client'` o estado compartido según `ARCHITECTURE.md`.
- **Directivas RSC y estilos:** Usar solo tokens semánticos y `ring-primary` para foco. Declarar `'use client'` y registrar en `scripts/client-entry-points.mjs` cuando corresponda. Incluir `[-webkit-tap-highlight-color:transparent]` y `select-none` según reglas táctiles (`44 px`).
- **Idioma:** Comentarios de código y salida de scripts en inglés; `README.md`, `ARCHITECTURE.md`, `CHANGELOG.md` y texto visible de stories en español neutro (sin voseo).
- **Versionado y docs:** Todo componente o prop nuevo lleva marca en `README.md` en el mismo PR (`**Desde X.Y.**` o `_(desde X.Y)_`) y entrada en `[Unreleased]` de `CHANGELOG.md`. Nunca publicar tags `v*` ni mergear sin autorización explícita.
- **Tests Storybook:** Todo componente nuevo o modificado lleva `play` functions en Storybook; usar `tags: ['real-css']` cuando la aserción dependa de CSS aplicado.
- **Verificación local:** `npm run lint`, `npm run format:check`, `npm run test`, `npm run build`, `npm run verify:tailwind-consumer`, `npm run verify:fonts`, `npm run verify:readme`.
