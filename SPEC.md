# SPEC.md — Core UI Design System

## Alcance funcional

Librería de componentes UI en React 19 + TypeScript + Tailwind CSS v4 diseñada para aplicaciones web accesibles, con soporte nativo para modo claro/oscuro mediante tokens semánticos en CSS, compatibilidad con React Server Components (RSC) y exportación de estilos compilados (`./style.css`), tokens sin compilar (`./tailwind.css`) y fuentes (`./fonts.css`).

## Componentes actuales (48 módulos en `src/components/`)

- **Fundación y Tipografía:** `Layout`, `Typography`, `VisuallyHidden`, `AspectRatio`, `ScrollRow`.
- **Acción y Navegación:** `Button`, `Breadcrumb`, `NavigationBar`, `Tabs`, `DropdownMenu`, `Popover`, `Tooltip`.
- **Formularios y Selección:** `Input`, `Textarea`, `Select`, `Combobox`, `Checkbox`, `CheckboxField`, `RadioGroup`, `Switch`, `SwitchField`, `Toggle`, `ToggleGroup`, `SelectionField`, `PickerField`, `QuantityStepper`, `FileInput`, `ImageUploader`, `Calendar`, `DatePicker`, `DateRangePicker`.
- **Visualización de Datos y Medios:** `Avatar`, `Badge`, `Chip`, `Card`, `Table`, `DataTable`, `Chart` (entry point `./charts`), `Timeline`, `Image`.
- **Feedback y Superposición:** `Alert`, `Dialog`, `Sheet`, `Toast`, `Progress`, `ProgressRing`, `Skeleton`, `EmptyState`.

## Criterios de calidad y consistencia

- **Accesibilidad (A11y):** Basada en primitivos Radix UI, soporte completo de teclado, atributos ARIA, `eslint-plugin-jsx-a11y` y `@storybook/addon-a11y`.
- **Táctil y móvil:** Objetivo táctil mínimo de `44px` en controles interactivos, detección con `pointer-coarse:`/`pointer-fine:`, `[-webkit-tap-highlight-color:transparent]` y `select-none` en controles accionables tipo botón.
- **Tokens semánticos:** Prohibido usar colores hardcodeados en componentes; todo color debe provenir de los tokens definidos en `src/tailwind.css` alineados con `00-brand-core/BRAND.md`.
- **Calidad de build y tipos:** Verificación estricta de directivas `'use client'` para RSC (`verify:client-directives`), tipado estricto con `tsc -b`, tests de tipos (`*.test-d.tsx`) y pruebas automatizadas en navegador con Vitest + Playwright.

## Fuera de alcance por ahora

- Modificación de tokens de color/tipografía o refactorización de componentes existentes.
- Incorporación del token `text-muted` de `BRAND.md` al DS (pendiente de definición de próximo hito).
- Generación o modificación de assets de marca (logos, patrones SVG) que pertenecen a `00-brand-core/`.
