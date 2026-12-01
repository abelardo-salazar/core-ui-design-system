# HANDOFF.md — Core UI Design System

**Estado:** En pausa — migración de contexto completada, listo para definir próximo hito.

## Resumen de la migración

- Se auditó `projects/core-ui-design-system/` (`package.json`, `src/tailwind.css`, `src/components/`, `CLAUDE.md`, `.claude/rules/components.md`, `.gitignore`) y se contrastó con `00-brand-core/BRAND.md`.
- Se crearon `CONTEXT.md`, `SPEC.md` y `HANDOFF.md` en la raíz del proyecto sin alterar el código fuente de los componentes.

## Pendientes / Discrepancias detectadas

- **Sin discrepancias críticas** entre `src/tailwind.css` y `00-brand-core/BRAND.md` (paleta Navy/Lavender, Forest/Mint, Olive/Lime, feedback, tipografía Ubuntu y radios coinciden).
- **Pendientes menores de alineación documental/tokens (para evaluar en próximo hito):**
  1. Evaluar si se incorpora el token `text-muted` (`#5E5C5B` claro / `#B8B8B8` oscuro, documentado en `BRAND.md` para documentos) a `src/tailwind.css`.
  2. Corregir en `00-brand-core/BRAND.md` la errata `#FCFCFF` → `#FCFCFC` en la sección *Jerarquía cromática* (modo claro), si se desea mantener consistencia literal.
  3. Decidir con el usuario si se elimina o archiva `CLAUDE.md` (y si `CONTEXT.md`, `SPEC.md`, `HANDOFF.md` se versionan en Git o se agregan a `.gitignore`).
