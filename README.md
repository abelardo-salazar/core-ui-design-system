# Core UI Design System

![Version](https://img.shields.io/badge/version-0.19.2-blue.svg)
![React](https://img.shields.io/badge/react-19.0.0+-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.9+-3178C6.svg)
![Registry](https://img.shields.io/badge/registry-npm-CB3837.svg)

**Última versión publicada:** `0.19.2` (cambios pendientes en [Unreleased](./CHANGELOG.md#unreleased)).

**Storybook:** [abelardo-salazar.github.io/core-ui-design-system](https://abelardo-salazar.github.io/core-ui-design-system/). Documenta la última versión publicada, no lo que aún está sin publicar en `main`.

**Core UI** es la biblioteca de componentes oficial para nuestros productos digitales. Construida sobre **React 19**, **Radix UI** y **Tailwind CSS v4**, ofrece componentes accesibles (A11y), ligeros y listos para producción.

---

## 📦 1. Instalación

El paquete se publica en el registro público de npm desde la versión 0.9.0. Se instala sin token ni configuración de `.npmrc`:

```bash
npm install @abelardo-salazar/core-ui-design-system
```

> **GitHub Packages queda congelado.** Las versiones hasta la 0.8.0 siguen allí, pero no recibe versiones nuevas: desde 0.9.0 el paquete sale solo en npm. Si tu `.npmrc` mapea `@abelardo-salazar` a `npm.pkg.github.com`, quita esas dos líneas antes de instalar 0.9.0 o posterior; los pasos están en el [CHANGELOG](./CHANGELOG.md).

### Peer Dependencies

El paquete declara React, Radix UI, TanStack Table, cmdk (lo usa `Combobox`) y Sonner como `peerDependencies` — tu proyecto debe instalarlos aparte (evita instancias duplicadas y permite que Next.js resuelva sus propias directivas `'use client'`). Instala el set completo:

```bash
npm install react@^19.0.0 react-dom@^19.0.0 \
  @radix-ui/react-avatar@^1.1.11 \
  @radix-ui/react-checkbox@^1.3.3 \
  @radix-ui/react-dialog@^1.1.15 \
  @radix-ui/react-dropdown-menu@^2.1.24 \
  @radix-ui/react-popover@^1.1.23 \
  @radix-ui/react-progress@^1.1.16 \
  @radix-ui/react-radio-group@^1.5.1 \
  @radix-ui/react-select@^2.2.6 \
  @radix-ui/react-switch@^1.2.6 \
  @radix-ui/react-tabs@^1.1.21 \
  @radix-ui/react-toggle@^1.1.18 \
  @radix-ui/react-toggle-group@^1.1.20 \
  @radix-ui/react-tooltip@^1.2.16 \
  @tanstack/react-table@^9.1.2 \
  cmdk@^1.1.1 \
  sonner@^2.0.7
```

> Todas las `peerDependencies` específicas de componentes (Radix UI, TanStack Table, `cmdk`, `sonner` y `tailwindcss`) están marcadas como `optional: true` en `peerDependenciesMeta`, por lo que solo necesitas instalar las de los componentes que uses. Solo `react` y `react-dom` son obligatorias.
>
> `recharts` (usado por `Chart`) está en `dependencies` y externalizado en el build (no se duplica en `dist/node_modules/`), por lo que no hace falta instalarlo aparte. Desde `0.4.1`, `Chart` vive en el subpath `@abelardo-salazar/core-ui-design-system/charts` (ver [Chart — Uso y Props](./docs/API.md#chart--uso-y-props)). Así el import principal queda libre de `recharts` y sigue siendo seguro para Server Components.
>
> **Compatibilidad ESM / CJS:** este paquete es **ESM-only** (requerido por `preserveModules` para preservar directivas `'use client'` en RSC). En entornos modernos (Vite, Next.js, Vitest) funciona de forma nativa; en Jest CJS legacy puede requerirse `transformIgnorePatterns` o configuración ESM.

---

## ⚙️ 2. Setup Inicial

Hay dos hojas de estilos, según si tu proyecto usa Tailwind. Se importa **una sola**, una sola vez.

### Con Tailwind v4

Para proyectos con Tailwind v4 (4.1 o posterior; `tailwindcss` es peer opcional del paquete). En tu hoja de estilos global (`globals.css`, `index.css`…), después de Tailwind:

```css
@import 'tailwindcss';
@import '@abelardo-salazar/core-ui-design-system/tailwind.css';
```

- `./tailwind.css` trae los tokens, las capas base y `tailwindcss-animate` sin compilar: los compila tu Tailwind, junto con tus clases, en una sola compilación.
- Las clases que usan los componentes del paquete se detectan solas; no agregues un `@source` hacia `node_modules`.
- Las utilidades de los tokens quedan disponibles para tu código, con opacidad incluida: `bg-primary/5`, `text-base-content/65`, `border-error/40`.
- **No la combines con `style.css`**: `style.css` ya viene compilado, y junto a tu Tailwind quedan dos compilaciones en las mismas capas. Algunas utilidades responsive de los componentes dejan de aplicarse (por ejemplo, el `md:px-8` de `Container`). El porqué está en [ARCHITECTURE § Orden de utilidades entre dos compilaciones](./ARCHITECTURE.md#orden-de-utilidades-entre-dos-compilaciones).

**La fuente se importa aparte.** `./tailwind.css` no trae la fuente: eliges cómo cargarla. El token `--font-sans` vale `'Ubuntu', ui-sans-serif, system-ui, sans-serif`. Usa una sola de estas opciones:

- **`./fonts.css`** _(desde 0.8)_: Ubuntu autoalojada, con los archivos de fuente dentro del paquete y sin peticiones a terceros. Trae las mismas variantes que `style.css` (pesos 300, 400, 500 y 700, normal e itálica), y el navegador solo descarga las que usa tu página. Impórtala junto a los demás `@import`, al principio de la hoja (un `@import` después de otras reglas se ignora), después de `./tailwind.css`:

  ```css
  @import 'tailwindcss';
  @import '@abelardo-salazar/core-ui-design-system/tailwind.css';
  @import '@abelardo-salazar/core-ui-design-system/fonts.css';
  ```

  Las rutas de los archivos son relativas a `fonts.css`. `@tailwindcss/vite` y `@tailwindcss/postcss` (el de Next) las reescriben al incluir el archivo. `@tailwindcss/cli` no las reescribe: si compilas con el CLI, usa `next/font` o un `@font-face` propio.

- Con un `@font-face` propio, basta con que la familia se llame `Ubuntu`.
- Con `next/font`, sin importar `./fonts.css`, exponla en `--font-sans` con la opción `variable`. Así `--font-sans` apunta a la familia que declara `next/font`, sin depender de su nombre, y suma la fuente de respaldo con métricas ajustadas que genera (`Ubuntu Fallback`), que evita saltos de layout mientras carga. Verificado con Next 15.5:

```tsx
// app/layout.tsx
import { Ubuntu } from 'next/font/google';

const ubuntu = Ubuntu({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-sans',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={ubuntu.variable}>
      <body>{children}</body>
    </html>
  );
}
```

### Sin Tailwind

Importa `style.css`, ya compilado y con la fuente Ubuntu incluida, en el punto de entrada de tu aplicación (ej. `main.tsx`, `App.tsx` o `layout.tsx`):

```tsx
// main.tsx
import '@abelardo-salazar/core-ui-design-system/style.css'; // 👈 Importante

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

### Server Components

Qué componentes se pueden usar en un Server Component (React Server Components, por ejemplo el App Router de Next.js) sin pasar a cliente:

- **Sí:** el componente no declara `'use client'` y se renderiza en el servidor.
- **No:** el componente lleva `'use client'` en el paquete publicado. Se puede importar y renderizar desde un Server Component, pero es un client component: sus props tienen que ser serializables, así que no recibe funciones (handlers, `locale`…) desde el servidor.

Importar desde el barrel principal es seguro en un Server Component; los subpaths `/charts` y `/tour` son cliente entero.

| Componente                                                                                                                                                                                                                         | Server Component |
| :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------- |
| `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`                                                                                                                                                               | No               |
| `Alert`, `AlertTitle`, `AlertDescription`                                                                                                                                                                                          | Sí               |
| `AppShell`, `AppShellSidebar`, `AppShellSidebarGroup`, `AppShellSidebarItem`, `AppShellHeader`, `AppShellMain`, `AppShellBottomBar`, `AppShellBottomBarItem`, `AppShellBottomBarAction`                                            | No               |
| `AspectRatio`                                                                                                                                                                                                                      | Sí               |
| `Avatar`, `AvatarImage`, `AvatarFallback`                                                                                                                                                                                          | No               |
| `Badge`                                                                                                                                                                                                                            | Sí               |
| `Banner`                                                                                                                                                                                                                           | Sí               |
| `Breadcrumb`, `BreadcrumbItem`                                                                                                                                                                                                     | Sí               |
| `Button`                                                                                                                                                                                                                           | No               |
| `Calendar`                                                                                                                                                                                                                         | No               |
| `Card`, `CardHeader`, `CardFooter`, `CardTitle`, `CardDescription`, `CardContent`                                                                                                                                                  | Sí               |
| Todo el subpath `/charts` (`ChartContainer`, `ChartTooltipContent`, `ChartLegendContent`, `Sparkline`, `DonutChart` y los re-exports de recharts)                                                                                  | No               |
| `Checkbox`                                                                                                                                                                                                                         | No               |
| `CheckboxField`                                                                                                                                                                                                                    | No               |
| `ChecklistCard`                                                                                                                                                                                                                    | No               |
| `Chip`                                                                                                                                                                                                                             | No               |
| `ColorIconPicker`                                                                                                                                                                                                                  | No               |
| `ColorPicker`, `DEFAULT_COLOR_SWATCHES`                                                                                                                                                                                            | No               |
| `Combobox`                                                                                                                                                                                                                         | No               |
| `ContextualHelp`                                                                                                                                                                                                                   | No               |
| `CopyButton`                                                                                                                                                                                                                       | No               |
| `DataTable`                                                                                                                                                                                                                        | No               |
| `DatePicker`                                                                                                                                                                                                                       | No               |
| `DateRangePicker`                                                                                                                                                                                                                  | No               |
| `Dialog`, `DialogPortal`, `DialogOverlay`, `DialogTrigger`, `DialogClose`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`                                                                     | No               |
| `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuGroup`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuLabel`, `DropdownMenuSeparator` | No               |
| `EmptyState`, `EmptyStateIcon`, `EmptyStateTitle`, `EmptyStateDescription`, `EmptyStateActions`                                                                                                                                    | Sí               |
| `FileInput`                                                                                                                                                                                                                        | No               |
| `FilterBar`                                                                                                                                                                                                                        | No               |
| `FormField`                                                                                                                                                                                                                        | Sí               |
| `IconBadge`                                                                                                                                                                                                                        | Sí               |
| `IconPicker`                                                                                                                                                                                                                       | No               |
| `Image`                                                                                                                                                                                                                            | No               |
| `ImageUploader`                                                                                                                                                                                                                    | No               |
| `Input`                                                                                                                                                                                                                            | No               |
| `Kbd`                                                                                                                                                                                                                              | Sí               |
| `Container`                                                                                                                                                                                                                        | Sí               |
| `Separator`                                                                                                                                                                                                                        | Sí               |
| `SkipToContent`                                                                                                                                                                                                                    | Sí               |
| `ListItem`                                                                                                                                                                                                                         | Sí               |
| `NavigationBar`, `NavigationBarItem`                                                                                                                                                                                               | Sí               |
| `NumberInput`, `CurrencyInput`                                                                                                                                                                                                     | No               |
| `OfflineBanner`                                                                                                                                                                                                                    | Sí               |
| `PageHeader`, `PageHeaderRow`, `PageHeaderHeading`, `PageHeaderTitle`, `PageHeaderDescription`, `PageHeaderActions`, `PageHeaderInlineActions`                                                                                     | Sí               |
| `Pagination`, `PaginationContent`, `PaginationEllipsis`, `PaginationItem`, `PaginationLink`, `PaginationNext`, `PaginationPrevious`                                                                                                | Sí               |
| `Popover`, `PopoverTrigger`, `PopoverAnchor`, `PopoverContent`                                                                                                                                                                     | No               |
| `Progress`                                                                                                                                                                                                                         | No               |
| `ProgressRing`                                                                                                                                                                                                                     | Sí               |
| `QuantityStepper`                                                                                                                                                                                                                  | No               |
| `RadioGroup`, `RadioGroupItem`, `RadioCard`                                                                                                                                                                                        | No               |
| `ScrollRow`, `ScrollRowItem`                                                                                                                                                                                                       | No               |
| `SearchBar`                                                                                                                                                                                                                        | No               |
| `SectionCardHeader`                                                                                                                                                                                                                | Sí               |
| `SegmentedBar`, `SegmentedProgressBar`                                                                                                                                                                                             | Sí               |
| `SegmentedControl`                                                                                                                                                                                                                 | No               |
| `Select`, `SelectGroup`, `SelectValue`, `SelectTrigger`, `SelectContent`, `SelectLabel`, `SelectItem`, `SelectSeparator`, `SelectScrollUpButton`, `SelectScrollDownButton`                                                         | No               |
| `SelectField`                                                                                                                                                                                                                      | No               |
| `Sheet`, `SheetPortal`, `SheetOverlay`, `SheetTrigger`, `SheetClose`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`                                                                  | No               |
| `Skeleton`                                                                                                                                                                                                                         | Sí               |
| `Slider`                                                                                                                                                                                                                           | No               |
| Todo el subpath `/tour` (`SpotlightTour`)                                                                                                                                                                                          | No               |
| `StatCard`, `SummaryStatCard`                                                                                                                                                                                                      | Sí               |
| `StateBoundary`                                                                                                                                                                                                                    | Sí               |
| `Stepper`, `StepperItem`, `StepperContent`                                                                                                                                                                                         | No               |
| `Switch`                                                                                                                                                                                                                           | No               |
| `SwitchField`                                                                                                                                                                                                                      | No               |
| `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`                                                                                                                           | Sí               |
| `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`                                                                                                                                                                                   | No               |
| `Textarea`                                                                                                                                                                                                                         | No               |
| `Timeline`, `TimelineItem`, `TimelineGroup`                                                                                                                                                                                        | Sí               |
| `Toast`                                                                                                                                                                                                                            | No               |
| `Toggle`                                                                                                                                                                                                                           | No               |
| `ToggleGroup`, `ToggleGroupItem`                                                                                                                                                                                                   | No               |
| `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent`, `ActionTooltip`, `SimpleTooltip`                                                                                                                                 | No               |
| `Heading`, `Text`                                                                                                                                                                                                                  | Sí               |
| `VisualRadioGroup`, `VisualMultiSelectGroup`                                                                                                                                                                                       | No               |
| `ConfirmDialog`                                                                                                                                                                                                                    | No               |
| `TagChip`                                                                                                                                                                                                                          | No               |
| `TagFilterBar`                                                                                                                                                                                                                     | No               |
| `TagSelector`                                                                                                                                                                                                                      | No               |
| `QuickDateInput`, `DEFAULT_QUICK_DATE_PRESETS`                                                                                                                                                                                     | No               |
| `VisuallyHidden`                                                                                                                                                                                                                   | Sí               |

### Uso en WebView (Capacitor)

Esta sección junta lo que el DS hace por su cuenta en una WebView y lo que le toca a la app al empaquetarse con Capacitor. Las APIs de Capacitor que se nombran son las de su documentación oficial para la versión 8.

**Requisito: `viewport-fit=cover`.** Sin esto, `env(safe-area-inset-*)` vale 0 y ninguno de los ajustes de safe area del DS tiene efecto.

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
```

En Next.js: `export const viewport = { viewportFit: 'cover' }`. En Android, con Capacitor 8, el plugin `SystemBars` (incluido en `@capacitor/core`) maneja los insets:

- **WebView de Chromium 140 o posterior, con `viewport-fit=cover`:** la WebView va de borde a borde y `env()` trae los insets reales.
- **WebView anterior a Chromium 140:** Capacitor agrega padding nativo a la WebView, que queda dentro del área segura, y pone los insets en 0 a propósito, tanto en `env()` como en las variables `--safe-area-inset-*` que inyecta.

En los dos casos el DS no necesita nada más que `viewport-fit=cover`. Esto está verificado en el código de `@capacitor/android` 8.6.0 con la configuración por defecto de `SystemBars`; con otro valor de `insetsHandling`, el manejo puede cambiar.

**Lo que el DS ya hace:**

- **Sin zoom de iOS al enfocar un campo** _(desde 0.13)_: el texto de los campos mide 16px en todos los tamaños (`Input`, `Textarea`, `Select`, `Combobox`, los disparadores de `DatePicker` y `DateRangePicker`). Si lo achicas con `className`, el zoom vuelve. Ver [Input](#input--uso-y-props).
- **Respuesta al toque** _(desde 0.13)_: los componentes interactivos muestran su estado presionado (`active:`) y no muestran el destello gris del navegador. Ver [la decisión en ARCHITECTURE](./ARCHITECTURE.md#estado-presionado-y-destello-de-toque).
- **Sin selección de texto al mantener presionado** _(desde 0.13)_ un botón o un control con aspecto de botón. Los campos siguen siendo seleccionables. Ver [la decisión en ARCHITECTURE](./ARCHITECTURE.md#estado-presionado-y-destello-de-toque).
- **Safe area:**
  - [Sheet](#sheet--uso-y-props): el panel, la ✕ y el header.
  - [NavigationBar](#navigationbar--uso-y-props): solo en la forma `'bottom'`, con `padding-bottom`.
  - [Toast](#toast--uso-y-props): los valores por defecto de `offset` y `mobileOffset` _(desde 0.13)_.
- **Alto visible en Sheet:** `top` y `bottom` miden como máximo el 85% del alto visible (`dvh`), no del alto con las barras del navegador ocultas. Ver [Sheet](#sheet--uso-y-props).
- **Ítem activo a la vista en `NavigationBar` `'horizontal'`** _(desde 0.13)_: lo hace con `scroll-initial-target`. Lo aplica la WebView de Android (Chromium 133 o posterior), pero no la de iOS. Ver [NavigationBar](#navigationbar--uso-y-props).

**Lo que le toca a la app:**

- **`-webkit-touch-callout: none` en tu propio CSS.** En iOS, mantener presionado un enlace o una imagen abre la vista previa y el menú de «abrir en otra pestaña», que en una app no tienen sentido. El DS no lo aplica porque en la web móvil ese menú sí es útil. Si el mismo código sirve también la web, aplícalo solo en la build nativa, por ejemplo con una clase en `<html>` que pongas al detectar la plataforma.

  ```css
  html.native a,
  html.native img {
    -webkit-touch-callout: none;
  }
  ```

- **Un listener vacío de `touchstart`, si en iOS no se ve el estado presionado.** WebKit puede no aplicar `:active` si la página no registra ninguno. Falta verificarlo en un dispositivo, así que agrégalo solo si hace falta: `document.addEventListener('touchstart', () => {}, { passive: true })`.
- **El destello de toque en tus propios elementos.** El DS lo quita solo en sus componentes, nunca con una regla global, así que tus enlaces y botones conservan el destello gris. Quítalo en su clase (`[-webkit-tap-highlight-color:transparent]`) y dales un `active:`, porque sin destello y sin estado presionado el toque queda sin respuesta. También puedes usar una regla global en tu CSS.
- **Cerrar `Dialog` y `Sheet` con el botón atrás de Android.** Ninguno de los dos lo escucha. Con `@capacitor/app`, el evento `backButton` (solo Android) avisa del botón, y registrarlo desactiva el comportamiento por defecto, así que tu listener también maneja el historial y la salida. Controla el overlay con `open` y `onOpenChange` para poder cerrarlo desde ahí:

  ```tsx
  import { App } from '@capacitor/app';

  // Registered once, at app startup. closeOpenOverlay() closes the open Dialog or Sheet
  // (through the state you pass to its `open`) and returns true; false if none is open.
  App.addListener('backButton', ({ canGoBack }) => {
    if (closeOpenOverlay()) return;
    if (canGoBack) window.history.back();
    else App.exitApp();
  });
  ```

- **El teclado y los elementos fijos abajo (`Sheet` con `side="bottom"`, `NavigationBar` fija).**
  - **En iOS** lo decide `plugins.Keyboard.resize` de `@capacitor/keyboard`:
    - `'native'` (default) redimensiona toda la WebView. Lo fijo abajo sube sobre el teclado, y el alto en `dvh` de `Sheet` se achica con ella, así que su footer y el campo enfocado siguen a la vista.
    - `'body'` redimensiona solo el `<body>`, sin cambiar el viewport. Lo fijo abajo se posiciona respecto del viewport, así que no se mueve y el teclado lo tapa.
    - `'none'` no redimensiona nada, y el teclado tapa lo que esté abajo.
  - **En Android** esa opción no aplica: cómo se redimensiona la WebView depende de la configuración nativa de la actividad. Si la app se muestra a pantalla completa (por ejemplo, con la barra de estado superpuesta), `resizeOnFullScreen: true` de `Keyboard` corrige que el teclado no redimensione la WebView.
  - **Una `NavigationBar` fija abajo** que sube con el teclado ocupa espacio mientras se escribe. Si molesta, ocúltala entre los eventos `keyboardWillShow` y `keyboardWillHide` del mismo plugin.
- **La barra de estado y `safe-area-inset-top` en tus encabezados.** Con `viewport-fit=cover`, el contenido llega hasta debajo de la barra de estado. En Android 15 y posteriores, Capacitor 8 lo impone siempre: ahí `setOverlaysWebView` y `setBackgroundColor` de `@capacitor/status-bar` ya no están disponibles. El DS solo reserva ese espacio en `Sheet` y en los defaults de `Toast`; tus encabezados fijos o `sticky` (y una `NavigationBar` `'horizontal'` arriba) necesitan el suyo:

  ```tsx
  <header className="sticky top-0 bg-base-100 pt-[env(safe-area-inset-top)]">…</header>
  ```

  El color del texto de la barra se elige con `StatusBar.setStyle`: `Style.Dark` pone texto claro para fondos oscuros, y `Style.Light`, texto oscuro para fondos claros.

---

## 🎨 3. Theming (Custom Properties)

El sistema de colores y radios se define en tokens semánticos (CSS Custom Properties) que viven dentro de Tailwind v4 en `@layer base { :root {...} }` (tema claro) y `:root:has(.dark), .dark {...}` (tema oscuro). Cualquier componente de color (`bg-primary`, `text-primary-content`, etc.) apunta a estos tokens indirectamente vía `var(...)`, así que **sobreescribir el token cambia el color en todos los componentes que lo usan**, sin tocar el paquete.

### Tokens overrideables

Estos son los tokens semánticos soportados como superficie pública de theming, con su valor default:

| Token                   | Claro (default) | Oscuro (default)             |
| ----------------------- | --------------- | ---------------------------- |
| `--primary`             | `#302b6e`       | `#b7b1ff`                    |
| `--primary-focus`       | `#28245b`       | `#cfcbff`                    |
| `--primary-content`     | `#ffffff`       | `#000000`                    |
| `--secondary`           | `#235e43`       | `#2dd287`                    |
| `--secondary-focus`     | `#1c4b36`       | `#40d692`                    |
| `--secondary-content`   | `#ffffff`       | `#000000`                    |
| `--accent`              | `#426020`       | `#9ed261`                    |
| `--accent-focus`        | `#354c19`       | `#aad875`                    |
| `--accent-content`      | `#ffffff`       | `#000000`                    |
| `--neutral`             | `#282524`       | `#ffffff`                    |
| `--neutral-focus`       | `#0d0c0c`       | `#e5e5e5`                    |
| `--neutral-content`     | `#ffffff`       | `#000000`                    |
| `--base-100`            | `#ffffff`       | `#141414`                    |
| `--base-200`            | `#fcfcfc`       | `#1f1f1f`                    |
| `--base-300`            | `#f3f4f6`       | `#292929`                    |
| `--base-content`        | `#282524`       | `#ffffff`                    |
| `--info`                | `#3b82f6`       | (igual, no cambia en oscuro) |
| `--success`             | `#22c55e`       | (igual, no cambia en oscuro) |
| `--warning`             | `#eab308`       | (igual, no cambia en oscuro) |
| `--error`               | `#ef4444`       | (igual, no cambia en oscuro) |
| `--error-content`       | `#000000`       | (igual, no cambia en oscuro) |
| `--error-focus`         | `#b91c1c`       | `#f87171`                    |
| `--error-focus-content` | `#ffffff`       | `#000000`                    |

> `--info`, `--success` y `--warning` **no** tienen variantes `-focus`/`-content` en el sistema actual — solo `--error` las tiene completas (por el contraste de texto que necesita, ver comentarios en `src/tailwind.css`). No agregues `--info-focus`, `--success-content`, etc. asumiendo simetría: no existen y no tienen efecto salvo que también se definan.

#### Fuente: `--font-sans`

`--font-sans` es la familia de todo el DS (la declara `html` y la hereda todo el texto). Su valor por defecto es `'Ubuntu', ui-sans-serif, system-ui, sans-serif`, igual en los dos temas. Se sobrescribe como los colores, con CSS sin capa (ver la sección siguiente):

```css
:root {
  --font-sans: 'Inter', ui-sans-serif, system-ui, sans-serif;
}
```

Cargar la otra fuente queda a tu cargo. Con `style.css` o `./fonts.css`, los `@font-face` de Ubuntu siguen declarados, pero el navegador solo descarga un archivo de fuente cuando algún texto usa esa familia: si ningún texto usa Ubuntu, sus archivos no se descargan.

### Patrón sancionado: override sin capa (`@layer`)

La única forma de override que garantiza ganar sobre los tokens del design system **sin importar el orden de import** entre tu hoja de estilos y la del paquete es CSS declarado **fuera de cualquier `@layer`**, apuntando a `:root` (claro) y `.dark` (oscuro):

```css
/* tu-tema.css — en cualquier orden respecto a la hoja del design system (tailwind.css o style.css) */
:root {
  --primary: #1d4ed8;
  --primary-focus: #1e40af;
  --primary-content: #ffffff;

  --base-100: #f8fafc;
  --base-content: #0f172a;
}

.dark {
  --primary: #93c5fd;
  --primary-focus: #bfdbfe;
  --primary-content: #0f172a;

  --base-100: #0f172a;
  --base-content: #f8fafc;
}
```

Esto funciona porque, por especificación de CSS Cascade Layers, **cualquier regla sin capa tiene prioridad sobre cualquier regla dentro de una `@layer`**, sin importar en qué orden se importen las hojas de estilo. Verificado en navegador real (Chromium vía Playwright, contra Storybook sirviendo el CSS compilado real del paquete): un override sin capa insertado incluso _antes_ del CSS del design system en el `<head>` sigue ganando.

### ⚠️ Qué NO hacer: override dentro de tu propio `@layer base`

Si tu proyecto también usa Tailwind y sigues su convención de customización de tema poniendo tus overrides dentro de tu propio `@layer base { :root {...} }`, **la prioridad deja de estar garantizada** y pasa a depender del orden de import entre tu hoja de estilos y la del design system:

- Si tu `@layer base` se importa **después** del CSS del design system → tu override gana.
- Si tu `@layer base` se importa **antes** del CSS del design system → tu override **NO gana**: el valor del design system prevalece.

Esto es así porque ambas hojas declaran la misma capa con nombre `base`, y dentro de una capa con nombre compartido el desempate para igual especificidad es el orden normal de cascada (la declaración que aparece más tarde en el documento gana) — ya no aplica la prioridad especial de "sin capa". Es un mecanismo frágil: un reorden de imports, un bump de una dependencia que cambia cuándo se inyecta su CSS, o un bundler que reordena hojas de estilo puede invertir silenciosamente cuál de las dos gana.

Verificado en navegador real (misma configuración de prueba): un override en `@layer base` importado _antes_ del CSS del design system efectivamente **no** tuvo efecto — el token quedó en su valor default del paquete.

**Por eso el patrón sancionado es siempre el override sin capa** (sección anterior), incluso en proyectos que ya usan `@layer base` para otras cosas.

### `--palette-*` es interno, no es la API de theming

`src/tailwind.css` también define tokens `--palette-*` (`--palette-navy`, `--palette-red-dark`, etc.) que son la implementación interna de los tokens semánticos (`--primary: var(--palette-navy)`, por ejemplo). **No están pensados para ser overrideados directamente** y no forman parte de la superficie pública de theming — pueden renombrarse o reestructurarse en cualquier momento sin que eso cuente como breaking change. Sobrescribe siempre el token semántico (`--primary`, `--base-100`, etc.), nunca `--palette-*`.

---

## 📚 Contenido

- [Core UI Design System](#core-ui-design-system)
  - [📦 1. Instalación](#-1-instalación)
    - [Peer Dependencies](#peer-dependencies)
  - [⚙️ 2. Setup Inicial](#️-2-setup-inicial)
    - [Con Tailwind v4](#con-tailwind-v4)
    - [Sin Tailwind](#sin-tailwind)
    - [Server Components](#server-components)
    - [Uso en WebView (Capacitor)](#uso-en-webview-capacitor)
  - [🎨 3. Theming (Custom Properties)](#-3-theming-custom-properties)
    - [Tokens overrideables](#tokens-overrideables)
    - [Patrón sancionado: override sin capa (`@layer`)](#patrón-sancionado-override-sin-capa-layer)
    - [⚠️ Qué NO hacer: override dentro de tu propio `@layer base`](#️-qué-no-hacer-override-dentro-de-tu-propio-layer-base)
    - [`--palette-*` es interno, no es la API de theming](#--palette--es-interno-no-es-la-api-de-theming)
  - [📚 Contenido](#-contenido)
  - [🧩 4. Documentación de API](#-4-documentación-de-api)
    - [🧱 Átomos (Fundamentos)](#-átomos-fundamentos)
    - [Button — Uso y Props](#button--uso-y-props)
    - [Avatar — Uso y Props](#avatar--uso-y-props)
    - [Typography — Uso y Props](#typography--uso-y-props)
    - [Badge — Uso y Props](#badge--uso-y-props)
    - [Skeleton — Uso y Props](#skeleton--uso-y-props)
    - [Chip — Uso y Props](#chip--uso-y-props)
    - [Image — Uso y Props](#image--uso-y-props)
    - [🧬 Moléculas (Estructura)](#-moléculas-estructura)
    - [Layout — Uso y Props](#layout--uso-y-props)
    - [Card — Uso y Props](#card--uso-y-props)
    - [Dialog — Uso y Props](#dialog--uso-y-props)
    - [Sheet — Uso y Props](#sheet--uso-y-props)
    - [AspectRatio — Uso y Props](#aspectratio--uso-y-props)
    - [ScrollRow — Uso y Props](#scrollrow--uso-y-props)
    - [Timeline — Uso y Props](#timeline--uso-y-props)
    - [Tabs — Uso y Props](#tabs--uso-y-props)
    - [Mostrar y ocultar contenido — receta con `<details>`](#mostrar-y-ocultar-contenido--receta-con-details)
    - [NavigationBar — Uso y Props](#navigationbar--uso-y-props)
    - [Breadcrumb — Uso y Props](#breadcrumb--uso-y-props)
    - [Toggle — Uso y Props](#toggle--uso-y-props)
    - [ToggleGroup — Uso y Props](#togglegroup--uso-y-props)
    - [🔲 Overlays](#-overlays)
    - [Popover — Uso y Props](#popover--uso-y-props)
    - [Tooltip — Uso y Props](#tooltip--uso-y-props)
    - [DropdownMenu — Uso y Props](#dropdownmenu--uso-y-props)
    - [📝 Formularios (Forms)](#-formularios-forms)
    - [Checkbox — Uso y Props](#checkbox--uso-y-props)
    - [CheckboxField — Uso y Props](#checkboxfield--uso-y-props)
    - [RadioGroup — Uso y Props](#radiogroup--uso-y-props)
    - [Input — Uso y Props](#input--uso-y-props)
    - [FileInput — Uso y Props](#fileinput--uso-y-props)
    - [ImageUploader — Uso y Props](#imageuploader--uso-y-props)
    - [Textarea — Uso y Props](#textarea--uso-y-props)
    - [Select — Uso y Props](#select--uso-y-props)
    - [SelectField — Uso y Props](#selectfield--uso-y-props)
    - [Switch — Uso y Props](#switch--uso-y-props)
    - [SwitchField — Uso y Props](#switchfield--uso-y-props)
    - [Calendar — Uso y Props](#calendar--uso-y-props)
    - [DatePicker — Uso y Props](#datepicker--uso-y-props)
    - [DateRangePicker — Uso y Props](#daterangepicker--uso-y-props)
    - [Locales — subpath `/locale`](#locales--subpath-locale)
    - [Combobox — Uso y Props](#combobox--uso-y-props)
    - [QuantityStepper — Uso y Props](#quantitystepper--uso-y-props)
    - [📢 Feedback (Notificaciones)](#-feedback-notificaciones)
    - [Toast — Uso y Props](#toast--uso-y-props)
    - [Progress — Uso y Props](#progress--uso-y-props)
    - [ProgressRing — Uso y Props](#progressring--uso-y-props)
    - [Alert — Uso y Props](#alert--uso-y-props)
    - [EmptyState — Uso y Props](#emptystate--uso-y-props)
    - [♿ Accesibilidad](#-accesibilidad)
    - [VisuallyHidden — Uso y Props](#visuallyhidden--uso-y-props)
    - [announce() — Uso y opciones](#announce--uso-y-opciones)
    - [📊 Datos](#-datos)
    - [Table — Uso y Props](#table--uso-y-props)
    - [DataTable — Uso y Props](#datatable--uso-y-props)
    - [Chart — Uso y Props](#chart--uso-y-props)
    - [🧾 Tipos y utilidades exportados](#-tipos-y-utilidades-exportados)
  - [💻 Desarrollo Local](#-desarrollo-local)
  - [🤖 Integración Continua (CI)](#-integración-continua-ci)
    - [Publicación (mantenedores)](#publicación-mantenedores)
  - [⚖️ Licencia](#️-licencia)

---

## 🧩 4. Documentación de API

La referencia completa de props, variantes y ejemplos de los 81 componentes se movió a **[docs/API.md](./docs/API.md)** para mantener este README conciso y fácil de leer.

- **Referencia de API por componente:** [docs/API.md](./docs/API.md)
- **Matriz de paridad Web ↔ Native:** [docs/PARITY-MATRIX.md](./docs/PARITY-MATRIX.md)
- **Storybook interactivo:** [abelardo-salazar.github.io/core-ui-design-system](https://abelardo-salazar.github.io/core-ui-design-system/)

## 💻 Desarrollo Local

Si deseas contribuir o modificar la librería:

1. Clonar el repositorio.
2. Instalar dependencias: `npm install`.
3. Iniciar Storybook (Documentación interactiva):

```bash
npm run storybook
```

4. Compilar librería:

```bash
npm run build
```

Las notas de arquitectura (theming, `src/tailwind.css` y las dos hojas de estilos) y la convención de versiones y tags para publicar viven en [ARCHITECTURE.md](./ARCHITECTURE.md).

---

## 🤖 Integración Continua (CI)

Cada Pull Request contra `main` (y cada push a `main`) dispara el workflow
**`.github/workflows/ci.yml`** (GitHub Actions), con un único job, `verify`, que es el check
obligatorio para mergear. Corre sobre **Node 22 LTS**, con un límite de 20 minutos; si llega un
push nuevo a la misma rama, se cancela el run anterior. Pasos, en orden:

1. Dependency review (solo en Pull Requests) — `actions/dependency-review-action` compara las
   dependencias del PR contra `main` y falla si el PR introduce una vulnerabilidad `high` /
   `critical`; `moderate` / `low` no bloquean. Va primero porque no necesita instalar nada.
2. `npm ci` — instalación determinística desde `package-lock.json` (con caché de npm).
3. Chromium para Playwright: el navegador se guarda en caché con una clave que sigue la versión
   de `playwright` del lockfile; solo si no hay caché se instala con
   `npx playwright install chromium --only-shell` (Chrome Headless Shell, sin las dependencias
   del sistema vía apt, que el runner ya trae).
4. `npm run lint` — ESLint.
5. `npm run format:check` — Prettier.
6. `npm run verify:readme` — el README sigue al paquete: el badge y la línea de versión
   coinciden con `package.json#version`; el primer encabezado del CHANGELOG es `[Unreleased]` o
   el de esa versión, y la línea de versión menciona los cambios sin publicar solo si lo es
   `[Unreleased]`; la tabla de [Server Components](#server-components) lista cada componente
   exportado, con «No» si su archivo está en `CLIENT_ENTRY_POINTS` y «Sí» si no.
7. `npx tsc -b` — typecheck.
8. `npm run build` — `verify-client-directives` (pre: `CLIENT_ENTRY_POINTS` sincronizado y
   ningún componente server-safe que arme handlers propios) + `tsc -b` + `vite build` +
   `verify-client-directives --post-build` (post: `dist/index.js` sin `recharts`,
   `dist/locale.js` sin el barrel raíz ni `recharts`, `sideEffects` con los módulos con efectos
   de las dependencias empaquetadas, y ningún módulo de `dist/node_modules` cuyo original empiece
   con `'use client'`) + `verify-third-party-notices` (cada paquete de
   `dist/node_modules`, y el de cada archivo de `dist/fonts`, aparece en
   `dist/THIRD-PARTY-NOTICES.txt`).
9. `npm run verify:tailwind-consumer` — empaqueta con `npm pack`, arma sin red un consumidor
   con Tailwind v4 que importa `./tailwind.css` y lo compila con `@tailwindcss/cli`. Qué
   verifica y por qué: [ARCHITECTURE § Orden de utilidades entre dos compilaciones](./ARCHITECTURE.md#orden-de-utilidades-entre-dos-compilaciones).
10. `npm run verify:fonts` — sobre el mismo tarball: cada `url()` de fuente de `fonts.css` y
    `style.css` apunta a un archivo del paquete, ninguno menciona Google Fonts, y un consumidor
    con Tailwind que importa `./tailwind.css` y `./fonts.css` compila con las rutas resueltas.
    Por qué: [ARCHITECTURE § Fuente autoalojada](./ARCHITECTURE.md#fuente-autoalojada).
11. `npm run test` — Vitest en modo browser (Chromium headless), con las stories como tests, en
    dos proyectos que corren uno después del otro:

    - `storybook`: todas las stories salvo las de tag `real-css`. No aplica las utilidades de
      Tailwind, así que sus aserciones van sobre clases y DOM.
    - `storybook-css`: solo las stories con tag `real-css`, las que necesitan el CSS aplicado
      (posición, z-index, `elementFromPoint`). Para sumar una, agregar `tags: ['real-css']`.

12. `npm run build-storybook` — la documentación compila. No corre en `release.yml`: una falla de
    la documentación no debe bloquear la publicación del paquete.

Cualquier paso que falle marca el PR en rojo.

Además, el workflow **`.github/workflows/audit.yml`** corre `npm audit --audit-level=high` sobre
`main` cada semana (y a mano, desde la pestaña Actions). Detecta avisos nuevos contra
dependencias que no cambiaron; no forma parte del check obligatorio, así que no bloquea PRs.
Por qué está separado: [ARCHITECTURE § Detección de vulnerabilidades](./ARCHITECTURE.md#detección-de-vulnerabilidades).

### Publicación (mantenedores)

El paquete se publica empujando un tag; nadie corre `npm publish` a mano. Por qué: [ARCHITECTURE § Tags](./ARCHITECTURE.md#tags).

1. PR de release: `npm version X.Y.Z --no-git-tag-version` (sube `package.json` y `package-lock.json`), la entrada del CHANGELOG pasa de `[Unreleased]` a `[X.Y.Z] - <fecha>` con el delta neto contra la última versión publicada, y el badge y la línea de versión del README pasan a `X.Y.Z`. `verify:readme` falla si alguno queda desalineado.
2. Merge del PR a `main`.
3. Tag anotado sobre el commit del merge y push del tag:

   ```bash
   git fetch origin main
   sha=$(gh pr view <número-del-PR> --json mergeCommit --jq .mergeCommit.oid)
   git tag -a vX.Y.Z -m "vX.Y.Z" "$sha"
   git push origin vX.Y.Z
   ```

4. **`.github/workflows/release.yml`** publica. Antes de instalar nada, falla si el tag no es `v` + `package.json#version`, si su commit no está en `main`, si ese commit no cambia `package.json#version` respecto de su primer padre (el tag va sobre el merge del PR de release; qué hacer si entró algo después: [ARCHITECTURE § Tags](./ARCHITECTURE.md#tags)) o si esa versión ya está en npm (un E404 de `npm view` cuenta como "no publicada": el paquete todavía no existe en npm). Después corre los mismos pasos que `verify`, salvo el dependency review y el build de Storybook, y publica en el registro público de npm con trusted publishing (OIDC) y provenance, sin ningún token guardado en el repositorio. El paquete tiene configurado en npmjs.com como trusted publisher este repositorio y el workflow `release.yml`, sin environment; si se renombra el repo o el workflow, hay que actualizarlo allí. El workflow pide los permisos `contents: read` e `id-token: write`.
5. **`.github/workflows/storybook.yml`** despliega Storybook en GitHub Pages. El mismo push del tag lo dispara: espera a que esa versión esté en npm publicada desde ese commit y construye ese tag. Si no aparece en 40 minutos, falla sin desplegar.

Storybook también se puede desplegar a mano desde `main`, con **Run workflow** en la pestaña Actions, por ejemplo para corregir stories sin publicar una versión. El workflow falla antes de instalar nada si se lanza desde otro ref, si el primer encabezado de versión del CHANGELOG es `[Unreleased]` o si la versión de `package.json` no está en npm, porque entonces `main` tiene API sin publicar. Por qué: [ARCHITECTURE § Documentación publicada](./ARCHITECTURE.md#documentación-publicada).

## ⚖️ Licencia

El design system se distribuye bajo la licencia [MIT](./LICENSE), que viaja dentro del paquete
publicado.

El paquete también redistribuye, en `dist/node_modules`, código de dependencias de terceros
(recharts, d3, date-fns, entre otras). Sus licencias y avisos de copyright están en
`dist/THIRD-PARTY-NOTICES.txt`, que el build genera y verifica. Por qué: [ARCHITECTURE § Licencia MIT y avisos de terceros](./ARCHITECTURE.md#licencia-mit-y-avisos-de-terceros).

---

**Core UI Design System** © 2026 Abelardo Jose Salazar Patiño. Licencia [MIT](./LICENSE).
