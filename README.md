# Core UI Design System

![Version](https://img.shields.io/badge/version-0.19.2-blue.svg)
![React](https://img.shields.io/badge/react-19.0.0+-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.9+-3178C6.svg)
![Registry](https://img.shields.io/badge/registry-npm-CB3837.svg)

**Última versión publicada:** `0.19.2`.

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

> `recharts` (usado por `Chart`) **no** es peerDependency: viene bundleado dentro del propio paquete, no hace falta instalarlo aparte. Desde `0.4.1`, `Chart` **no** vive en el barrel principal — se importa desde el subpath `@abelardo-salazar/core-ui-design-system/charts` (ver [Chart — Uso y Props](#chart--uso-y-props)). Así el import principal queda libre de `recharts` y sigue siendo seguro para Server Components.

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

Cada sección indica desde qué versión existe el componente (**Desde 0.4.**), y cada prop agregada después lleva _(desde X.Y)_. Las marcas son por minor. Sin marca: desde 0.3.0, la primera versión publicada (o un 0.3.x posterior). Si un componente se puede usar en un Server Component está en [Server Components](#server-components).

### 🧱 Átomos (Fundamentos)

| Componente  | Descripción                      | Props clave                                                                                  |
| :---------- | :------------------------------- | :------------------------------------------------------------------------------------------- |
| `Button`    | Botón interactivo polimórfico    | `variant`, `size`, `isLoading`, `asChild`, `fullWidth`, `startIcon`, `endIcon`, `className`  |
| `Heading`   | Títulos semánticos               | `level`, `as`, `className`                                                                   |
| `Text`      | Párrafos y texto cuerpo          | `size`, `weight`, `as`, `className`                                                          |
| `Badge`     | Etiquetas de estado              | `variant`, `size`, `interactive`, `className`                                                |
| `Avatar`    | Imagen de perfil con fallback    | `src`, `alt`, `fallback`, `className`                                                        |
| `Separator` | Divisor visual                   | `orientation`, `className`                                                                   |
| `Skeleton`  | Placeholder de carga             | `className`                                                                                  |
| `Chip`      | Etiqueta toggleable/removible    | `variant`, `size`, `pressed`, `defaultPressed`, `onPressedChange`, `onRemove`, `removeLabel` |
| `FormField` | Sí                               |
| `Image`     | Imagen con estado de carga/error | `src`, `alt`, `fallback`, `containerClassName`                                               |

### Button — Uso y Props

- **Exports:** `Button`, `buttonVariants`.
- **Props principales:**
  - `variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive'` — define el estilo visual (ver `buttonVariants.ts`).
  - `size?: 'sm' | 'md' | 'lg' | 'icon'` (default `'md'`) — define la altura y el padding. Alturas: `sm` = 32px, `md` = 44px, `lg` = 48px, `icon` = 44x44 (cuadrado). `sm` es un tamaño compacto, por debajo del objetivo táctil de 44px (WCAG 2.5.5 / Apple HIG) — para una acción secundaria de baja frecuencia, no para el control principal de una fila táctil.
  - `shape?: 'default' | 'pill'` (default `'default'`) _(desde 0.5)_ — `default` = `rounded-btn` (el radio estándar del DS); `pill` = `rounded-full`. Con `shape="pill"` y `size="icon"`, el resultado es un círculo de 44x44; el anillo de foco sigue la forma sin configuración adicional.
  - `isLoading?: boolean` — muestra un spinner (`ReloadIcon`) y deshabilita la interacción.
  - `asChild?: boolean` — usa `@radix-ui/react-slot` para renderizar un elemento distinto (p. ej. `<a>`) preservando estilos.
  - `startIcon?: React.ReactNode`, `endIcon?: React.ReactNode` — iconos antes/después del texto.
  - `fullWidth?: boolean` — si es `true` aplica `w-full`.
  - `className?: string` y todos los `React.ButtonHTMLAttributes<HTMLButtonElement>` estándar.

La implementación usa `class-variance-authority` (`buttonVariants`, exportado para que un consumidor arme su propio elemento con el mismo look) para combinar variantes y tamaños. Variantes por defecto: `variant: 'primary'`, `size: 'md'`, `shape: 'default'`.

> **Regla de alineación: `Button`, `Input` y el trigger de `Select` comparten la misma escala de alturas** (`sm` = 32px, `md` = 44px, `lg` = 48px — `Input`/`Select` no tienen `size="icon"`). En una misma fila (p. ej. un campo con un botón de búsqueda al lado, o un `Select` junto a un `Button`), usa el mismo `size` en los tres para que queden alineados por arriba y por abajo — ver el story `AlignedFormRow` en `FormDemo.stories.tsx`. Lo que se alinea es la altura, no el texto: el texto de los campos (`Input`, `Textarea`, `Combobox` y los disparadores de `Select`, `DatePicker` y `DateRangePicker`) mide 16px en todos los tamaños, intencionalmente mayor que el de `Button` (12px en `sm`, 14px en `md`), porque Safari en iOS hace zoom al enfocar un campo con texto menor a 16px.

> **Nota sobre `variant="destructive"` y el token `--error-focus-content`:** en primary/secondary/accent/neutral, tanto el color base como su `-focus` (hover) son oscuros en modo claro, así que un solo `-content` (blanco) sirve como color de texto para los dos estados. `error` es el único color del sistema donde eso no es cierto: el base (`--error`, `#ef4444`) es claro pero el `-focus` (`--error-focus`, `#b91c1c` en claro / `#f87171` en oscuro) es oscuro — la relación se invierte. Por eso `destructive` es la única variante que necesita `hover:text-error-focus-content` además de `hover:bg-error-focus`; sin ese token, el texto (`text-error-content`, negro) cae a 3.25:1 sobre el fondo de hover. No es un descuido de copiar/pegar de las otras variantes — no lo agregues a primary/secondary/accent/neutral, ahí un solo `-content` ya cubre ambos estados. Ver `src/tailwind.css` para el detalle y el cálculo de contraste en ambos temas.

Uso (ejemplos):

```tsx
// 1. Básico
<Button variant="primary">Guardar</Button>

// 2. Loading
<Button isLoading>Guardando...</Button>

// 3. Con iconos
<Button startIcon={<svg>...</svg>}>Ajustes</Button>

// 4. Polimórfico: renderizar como enlace
<Button asChild>
  <a href="https://example.com" target="_blank" rel="noreferrer">Ir a Example</a>
</Button>

// 5. Full width
<Button fullWidth>Enviar</Button>

// 6. Forma píldora — con size="icon" da un círculo de 44x44
<Button shape="pill">Aplicar filtro</Button>
<Button shape="pill" size="icon" aria-label="Agregar"><PlusIcon /></Button>
```

Nota: controla apariencia y tamaño via `variant`, `size`, `shape` y `className`. Si `asChild` es `true`, `Button` no renderiza un `button` nativo sino el elemento hijo con los estilos aplicados.

### Avatar — Uso y Props

- **Exports:** `Avatar`, `AvatarImage`, `AvatarFallback`.
- **`Avatar`**: Root wrapper. Props: `className?: string` y acepta los props del `@radix-ui/react-avatar` Root (por ejemplo `children`, `style`). Usa Tailwind para controlar tamaño (ej. `h-12 w-12`).
- **`AvatarImage`**: Props principales: `src?: string`, `alt?: string`, `className?: string`. Renderiza la imagen y usa `object-cover` para ajustar al contenedor.
- **`AvatarFallback`**: Props: `children?: React.ReactNode` (por ejemplo iniciales) y `className?: string`. Se muestra cuando la imagen no carga.

Uso (ejemplos):

```tsx
// 1. Básico
<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>

// 2. Fallback si la imagen falla
<Avatar>
  <AvatarImage src="/broken-image.jpg" alt="@user" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

// 3. Tamaño personalizado via Tailwind
<Avatar className="h-12 w-12">
  <AvatarImage src="https://github.com/google.png" alt="Google" />
  <AvatarFallback>GL</AvatarFallback>
</Avatar>
```

Nota: controla el tamaño y la apariencia via `className` en el `Avatar` root; los subcomponentes respetan estilos inherentes y clases adicionales.

### Typography — Uso y Props

- **Exports:** `Heading`, `Text`.
- **`Heading` Props principales:**
  - `level?: 'h1' | 'h2' | 'h3' | 'h4'` — controla la variante visual (tamaños/estilos definidos en `headingVariants`).
  - `as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'` — renderiza un elemento HTML distinto al nivel por defecto.
  - `className?: string` y `React.HTMLAttributes<HTMLHeadingElement>` estándar.

- **`Text` Props principales:**
  - `size?: 'sm' | 'md' | 'lg' | 'lead' | 'muted'` — controla tamaño y leading (ver `textVariants`).
  - `weight?: 'normal' | 'medium' | 'bold'` — controla el peso tipográfico.
  - `as?: React.ElementType` — renderizar como otro elemento (`p`, `span`, `div`, etc.).
  - `className?: string` y `React.HTMLAttributes<HTMLElement>` estándar.

Descripción: componentes tipográficos reutilizables que combinan `class-variance-authority` con utilidades Tailwind para ofrecer variantes semánticas y visuales consistentes. `Heading` expone variantes por `level` y permite cambiar el elemento HTML con `as`. `Text` proporciona tamaños y pesos para párrafos y texto contextual.

Uso (ejemplos):

```tsx
// Heading: usa 'level' para variantes visuales o 'as' para el tag semántico
<Heading level="h1">Product Design</Heading>
<Heading level="h2" as="h3">Section title (visual h2, semantic h3)</Heading>

// Text: control de tamaño y peso
<Text size="sm">Pequeño texto auxiliar</Text>
<Text size="md">Texto por defecto</Text>
<Text size="lead">Lead paragraph con mayor tamaño</Text>
<Text size="muted" weight="medium" className="text-base-content">Texto muted</Text>

// Usar 'as' para cambiar el elemento
<Text as="span" className="font-medium">Inline label</Text>
```

Nota: usa `className` para ajuste fino (color, margen, tracking). Para mantener semántica y accesibilidad, elige `as` y `level` de forma coherente (por ejemplo `level="h2"` para secciones principales).

### Badge — Uso y Props

- **Exports:** `Badge`, `badgeVariants`.
- **Props principales:**
  - `variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost'` — define el estilo visual.
  - `size?: 'sm' | 'md' | 'lg' | 'icon'` (default `'sm'`) — escala **propia de `Badge`** (no la de `Button`), compacta, pensada para una etiqueta de estado, no un control. Alturas reales (borde + padding vertical + line-height del propio `text-*`, sin `h-*` fijas salvo `icon`, medidas en navegador): `sm` ≈ 22px, `md` ≈ 26px, `lg` ≈ 30px, `icon` = 24px exactos (cuadrado, sin padding horizontal — para un ícono o un número corto).
  - `interactive?: boolean` (default `false`) _(desde 0.5)_ — con `interactive`, `Badge` renderiza un `<button type="button">` real: foco por teclado, `Enter`/`Space` y `disabled` nativos del navegador, sin que `Badge` sintetice ningún handler propio. Sin `interactive`, sigue siendo un `<div>`. `cursor-pointer`, el anillo de foco (`focus-visible:ring-2 ring-primary ring-offset-2`) y el hover por color **solo existen cuando `interactive` es `true`** — en un `<div>` no-interactivo serían CSS muerto (nunca se dispara `:focus-visible` sin `tabIndex`).
  - `className?: string` — clases adicionales.
  - **Con `interactive: true`:** acepta `React.ButtonHTMLAttributes<HTMLButtonElement>` (`onClick`, `disabled`, `type`, etc). **Sin `interactive`** (o `interactive: false`): acepta `React.HTMLAttributes<HTMLDivElement>` — atributos legítimos de un `<div>` (`title`, `id`, `style`, `role`, `aria-*`, `data-*`, `children`, etc.), **sin `onClick`, `disabled` ni `type`**. `BadgeProps` es una unión discriminada por `interactive`, pero la unión sola no alcanza para que esto se cumpla en el compilador: `Badge` está declarada con dos firmas sobrecargadas (una por rama) para que el chequeo de propiedades sobrantes de JSX se haga contra la firma concreta, no contra la unión completa. `<Badge onClick={fn}>`, `<Badge disabled>` o `<Badge type="submit">` sin `interactive` son errores de compilación (ver nota de migración abajo); `<Badge interactive onClick={fn}>` compila. Esta garantía tiene un test de tipos dedicado (`src/components/Badge/Badge.types.test-d.tsx`, compilado por `tsc -b`, con casos `@ts-expect-error` para cada combinación inválida) — no es solo una afirmación de este README.

La implementación usa `class-variance-authority` con variantes definidas en `badgeVariants.ts`. Las variantes por defecto son `variant: 'default'`, `size: 'sm'`, `interactive: false`.

> **Nota sobre `variant="destructive"` y el token `--error-focus-content`:** mismo caso que `Button` (`variant="destructive"`) — `error` es el único color del sistema donde el base es claro y su `-focus` (hover) es oscuro, así que el texto necesita un `-focus-content` propio (`hover:text-error-focus-content`) distinto del `-content` del estado base. Esta clase, como el resto del hover, solo se aplica con `interactive: true`. Ver la nota en la sección de `Button` y `src/tailwind.css` para el detalle completo.

Uso (ejemplos):

```tsx
// Estático (default) — <div>, sin hover ni foco, para una etiqueta de estado.
<div className="flex gap-2">
  <Badge>Default</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="destructive">Removed</Badge>
  <Badge variant="outline">Outline</Badge>
  <Badge variant="ghost">Ghost</Badge>
</div>

// Las cuatro escalas
<Badge size="sm">sm</Badge>
<Badge size="md">md</Badge>
<Badge size="lg">lg</Badge>
<Badge size="icon">9</Badge>

// Interactivo — <button> real, con onClick
<Badge interactive onClick={() => console.log('clicked')}>
  Interactive
</Badge>

// Enlace con el look de Badge: badgeVariants es la variante estilística, sin asChild/href —
// el consumidor arma su propio <a>/<Link> y le aplica las clases.
import Link from 'next/link';
<Link href="/billing" className={badgeVariants({ variant: 'secondary', interactive: true })}>
  Ver facturación
</Link>

// Personalizar tamaño/alto puntual (className sigue ganando sobre la variante vía twMerge)
<Badge className="text-[10px] px-1 py-0 h-5">Small</Badge>
```

**Migración desde `<Badge onClick={fn}>` (sin `interactive`):** antes compilaba y el click funcionaba, pero sobre un `<div>` sin foco por teclado ni semántica de botón — un bug de accesibilidad real y silencioso. Ahora `onClick`, `disabled` y `type` sin `interactive` son errores de compilación (verificado con un test de tipos dedicado, no solo con el texto de este README); cambiar a `<Badge interactive onClick={fn}>`.

**`interactive` debe ser un literal (`true`/`false` u omitido), no un `boolean` dinámico.** `Badge` tiene una firma por rama (`interactive: true` y `interactive?: false`) para que TypeScript rechace `onClick` sin `interactive`. Un valor de tipo `boolean`, como `interactive={isClickable}`, no encaja en ninguna de las dos y no compila (`No overload matches this call`). Si se decide en ejecución, usar dos `Badge` literales:

```tsx
const status = isClickable ? (
  <Badge interactive onClick={openDetail}>
    Pendiente
  </Badge>
) : (
  <Badge>Pendiente</Badge>
);
```

**`Badge` vs `Chip`:** un `Badge` interactivo compacto mide ~22px y **no cumple el objetivo táctil de 44px** (WCAG 2.5.5 / Apple HIG) — es para usos incidentales, una etiqueta que además abre algo al tocarla (p. ej. un estado que lleva al detalle). Para un control pensado para tocarse a propósito (filtros, chips seleccionables), usar `Chip`, que en `size="lg"` ya mide 44px de alto real, incluyendo el área de respuesta.

### Skeleton — Uso y Props

- **Exports:** `Skeleton`.
- **Props principales:**
  - `className?: string` — define ancho/alto, border-radius y utilidades Tailwind para personalizar el placeholder.
  - Acepta `React.HTMLAttributes<HTMLDivElement>` (eventos y atributos HTML estándar).

Descripción: componente ligero para placeholders en estados de carga. Aplica por defecto `animate-pulse rounded-md bg-base-300` — usa el token del DS (no un gris fijo), así que responde solo a modo oscuro sin necesitar una variante `dark:` explícita. Se usa para simular bloques de texto, imágenes o botones mientras se cargan datos. Para evitar salto de layout se recomienda usar patrones de carga que reserven el espacio final (por ejemplo, usar la estructura de `Card`).

Uso (ejemplos):

```tsx
// 1. Básico — placeholder inline o bloque
<Skeleton className="w-[100px] h-[20px] rounded-full" />

// 2. Patrón: tarjeta de carga (usar la estructura real de la Card)
<Card className="w-[350px]">
  <CardHeader className="gap-2">
    <Skeleton className="h-6 w-1/2" />
    <Skeleton className="h-4 w-4/5" />
  </CardHeader>

  <CardContent>
    <Skeleton className="h-[150px] w-full rounded-md" />
  </CardContent>

  <CardFooter>
    <Skeleton className="h-11 w-28" />
  </CardFooter>
</Card>

// 3. Patrón: lista de avatares + texto
<div className="flex flex-col space-y-6">
  {Array.from({ length: 3 }).map((_, i) => (
    <div key={i} className="flex items-center space-x-4">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
    </div>
  ))}
</div>
```

Nota: usa `className` para ajustar dimensiones y `rounded-*` según el patrón (avatar, tarjeta, líneas de texto). Combina `Skeleton` con los contenedores reales (por ejemplo `Card`) para mantener el layout estable durante la carga.

### Chip — Uso y Props

**Desde 0.4.**

- **Exports:** `Chip`.
- **Props principales:**
  - `variant?: 'default' | 'secondary' | 'outline' | 'ghost'` — estilo visual base (ver `chipVariants.ts`).
  - `size?: 'sm' | 'md' | 'lg'` (default `'sm'`) _(desde 0.5)_ — `sm` = alto derivado del contenido (comportamiento histórico); `md` = 32px de alto; `lg` = 44px de alto, el tamaño que cumple el objetivo táctil de 44px (WCAG 2.5.5 / Apple HIG). El cuerpo interactivo (`Toggle`) y el botón de cierre cubren siempre el alto completo de la píldora y siguen su silueta redondeada — no solo el texto responde al toque, y un toque justo afuera de la curva visible no activa nada. En `md`/`lg` el área de respuesta llega hasta el borde exterior de la raíz (el propio borde de 1px también responde); en `sm` llega hasta el borde interior, preservando el aspecto histórico pixel a pixel.
  - `pressed?: boolean` / `defaultPressed?: boolean` — toggle controlado / no controlado.
  - `onPressedChange?: (pressed: boolean) => void`.
  - `onRemove?: () => void` — si se pasa, agrega un botón de cierre (✕) independiente del cuerpo del chip.
  - `removeLabel?: string` (default `'Remove'`) — label accesible del botón de cierre.
  - `disabled?: boolean`.
  - `className?: string` y `React.HTMLAttributes<HTMLSpanElement>` (menos `onSelect`, reservado).

**Comportamiento no obvio:** el cuerpo del Chip solo se vuelve interactivo (un `@radix-ui/react-toggle` real) si el consumidor participa del protocolo `pressed`/`defaultPressed`/`onPressedChange` — si no se pasa ninguno, el cuerpo es texto plano (`<span>`), sin foco ni rol de botón. El botón de cierre (`onRemove`) nunca queda anidado dentro del cuerpo: son dos elementos interactivos hermanos e independientes (anidar un `<button>` dentro de otro `<button>`/Toggle sería HTML inválido), cada uno con su propio foco — `Tab` los separa.

Uso (ejemplos, extraídos de `Chip.stories.tsx`):

```tsx
// 1. Estático — sin Toggle ni botón de cierre
<Chip>Static</Chip>

// 2. Toggleable — cuerpo interactivo vía Radix Toggle real
<Chip
  defaultPressed={false}
  onPressedChange={(pressed) => console.log(pressed)}
  variant="outline"
>
  Design
</Chip>

// 3. Removable — un único botón de cierre, sin Toggle
<Chip onRemove={() => console.log('removed')}>Design</Chip>

// 4. Ambos — Toggle + botón de cierre, cada uno con su propio foco
<Chip
  defaultPressed={false}
  onPressedChange={(pressed) => console.log(pressed)}
  onRemove={() => console.log('removed')}
>
  Design
</Chip>

// 5. size="lg" — tamaño táctil (44px), botón de cierre a 44x44
<Chip size="lg" onRemove={() => console.log('removed')}>
  Design
</Chip>
```

Nota: el estado "on" del Toggle siempre gana sobre `variant` (`has-[[data-state=on]]:bg-primary`), mismo criterio que usan `Switch`/`Checkbox` para "esto está activo".

### Image — Uso y Props

**Desde 0.4.**

- **Exports:** `Image`.
- **Props principales:**
  - `fallback?: React.ReactNode` — nodo a mostrar si la imagen falla al cargar (patrón compositivo, igual que `AvatarFallback`).
  - `containerClassName?: string` — clases para el contenedor que envuelve el `<img>` y los estados de carga/error.
  - `onLoad?` / `onError?` — se llaman **una sola vez por `src`** (ver abajo).
  - Acepta `React.ImgHTMLAttributes<HTMLImageElement>` (`src`, `alt`, `className`, etc.).

**Comportamiento no obvio:** mientras carga, muestra un `Skeleton` cubriendo el contenedor. Si la carga falla y no se pasó `fallback`, **no renderiza nada** — no hornea un ícono de "imagen rota" por default; es una decisión explícita, no un olvido. El `<img>` se desmonta al fallar (si no, quedaría invisible pero seguiría en el DOM). Si cambia `src`, vuelve a pasar por el ciclo completo de carga en vez de conservar el estado de la imagen anterior. Sin `src`, muestra el `fallback` (o nada) y llama a `onError`. El resultado de la carga no se pierde aunque llegue antes de que React conecte sus manejadores (imagen en caché, o renderizado en servidor cuando la imagen terminó de cargar o falló antes de la hidratación): `onLoad`/`onError` se llaman igual, una sola vez por `src`. En ese caso el evento lo vuelve a disparar `Image` y `event.nativeEvent.isTrusted` es `false`. Es un client component (ver [Server Components](#server-components)): a diferencia de `Avatar`, no hay una primitiva de Radix disponible para una imagen rectangular, y el estado de carga/error solo se puede conocer vía `onLoad`/`onError` del `<img>` nativo. Pensada para usarse dentro de `AspectRatio` u otro contenedor con tamaño explícito — llena `h-full w-full` de su contenedor.

Uso (ejemplos, extraídos de `Image.stories.tsx`):

```tsx
// 1. Ciclo completo: Skeleton mientras carga -> imagen visible al cargar
<div className="h-32 w-32">
  <Image src="/photo.jpg" alt="Loaded photo" />
</div>

// 2. Error con fallback (compositivo, como AvatarFallback)
<div className="h-32 w-32">
  <Image
    src="/broken-image.jpg"
    alt="Broken"
    fallback={<span className="flex h-full w-full items-center justify-center bg-base-200 text-xs">No image</span>}
  />
</div>

// 3. Error sin fallback: no renderiza nada (comportamiento mínimo documentado)
<div className="h-32 w-32">
  <Image src="/broken-image.jpg" alt="Broken" />
</div>
```

### 🧬 Moléculas (Estructura)

| Componente          | Descripción                                          | API & Composición                                                                                                                                       |
| ------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`Card`**          | Contenedor de información.                           | **Subcomponentes:** `<CardHeader>`, `<CardTitle>`, `<CardDescription>`, `<CardContent>`, `<CardFooter>`                                                 |
| **`Dialog`**        | Modal accesible.                                     | `open`: boolean; `onOpenChange`: (open: boolean) => void; **Subcomponentes:** `<DialogTrigger>`, `<DialogContent>`                                      |
| **`Sheet`**         | Panel lateral (Drawer).                              | `side`: "top" \| "right" \| "bottom" \| "left"; `closeLabel`; **Subcomponentes:** `<SheetHeader>`, `<SheetBody>` (scroll), `<SheetFooter>`              |
| **`Container`**     | Wrapper de layout.                                   | `size`: 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full' — controla `max-width` (ver sección `Layout` para el detalle).                                           |
| **`AspectRatio`**   | Fuerza una relación de aspecto.                      | `ratio`: number (ej. `16 / 9`). Se compone con otro contenido (`Image`, etc.), no es una API todo-en-uno.                                               |
| **`ScrollRow`**     | Fila con desplazamiento horizontal.                  | `aria-label` (obligatorio), `controls?`, `labels?`; **Subcomponentes:** `<ScrollRowItem>`                                                               |
| **`Timeline`**      | Secuencia de solo lectura.                           | **Subcomponentes:** `<TimelineItem>` (`time?`, `dateTime?`), `<TimelineGroup>` (`title`, `headingLevel?`)                                               |
| **`Tabs`**          | Navegación por pestañas.                             | `defaultValue`/`value`/`onValueChange` en el root; **Subcomponentes:** `<TabsList>`, `<TabsTrigger>`, `<TabsContent>`                                   |
| **`NavigationBar`** | Navegación principal entre secciones.                | `aria-label` (obligatorio), `variant?`, `bottomBelow?`; **Subcomponentes:** `<NavigationBarItem>` (`icon?`, `active`, `asChild`, `badge`, `badgeLabel`) |
| **`Breadcrumb`**    | Migas de pan: dónde está la página en una jerarquía. | `aria-label` (obligatorio); **Subcomponentes:** `<BreadcrumbItem>` (`href`, `asChild`, `active`)                                                        |
| **`Toggle`**        | Botón que queda encendido o apagado.                 | `pressed`/`defaultPressed`/`onPressedChange`; `size`: 'sm'                                                                                              | 'md' | 'lg'; `icon`; `aria-label` (obligatorio sin `children`) |
| **`ToggleGroup`**   | Opciones que cambian un valor.                       | `type`: 'single' \| 'multiple'; `size`: 'sm' \| 'md' \| 'lg'; **Subcomponentes:** `<ToggleGroupItem>`                                                   |

### Layout — Uso y Props

- **Componentes cubiertos:** `Container`, `Separator`, `SkipToContent`.

- **`Container`**
  - **Exports:** `Container`.
  - **Props principales:** `size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'` — controla `max-width` (implementado vía `cva`); `className?: string`; acepta `React.HTMLAttributes<HTMLDivElement>`.
  - **Descripción:** contenedor centrado con `px` responsive y variantes de `max-width`. Usa `containerVariants` para combinar `size` con clases por defecto (`mx-auto w-full px-4 md:px-8`).
  - **Uso:**

```tsx
<Container size="md" className="py-8">
  <h1>Contenido centrado</h1>
</Container>
```

- **`Separator`**
  - **Exports:** `Separator`.
  - **Props principales:** `orientation?: 'horizontal' | 'vertical'` (por defecto `horizontal`); `decorative?: boolean` (por defecto `true`); `asChild?: boolean`; `className?: string`; acepta `React.HTMLAttributes<HTMLDivElement>`.
  - **Descripción:** componente ligero de separación visual, con variantes (`horizontal` / `vertical`) que fijan sus dimensiones (`h-[1px] w-full` o `h-full w-[1px]`). Con `decorative` (por defecto) lleva `role="none"` y queda fuera del árbol de accesibilidad; con `decorative={false}` lleva `role="separator"` y, si es vertical, `aria-orientation="vertical"`. `data-orientation` refleja la orientación en los dos casos.
  - **`asChild`:** renderiza el único hijo en lugar del `div` y le pasa `role`, `data-orientation`, las clases y la `ref`. Sirve, por ejemplo, para usar un `<hr>` o un `<li>` dentro de una lista.
  - **Uso:**

```tsx
// Horizontal
<Separator className="my-6" />

// Vertical (por ejemplo en un toolbar)
<Separator orientation="vertical" className="mx-3 h-5" />
```

- **`SkipToContent`**
  - **Exports:** `SkipToContent`.
  - **Props principales:** `href?: string` (por defecto `#main-content`); `children?: React.ReactNode` (por defecto `'Skip to content'`); `className?: string`; acepta `React.AnchorHTMLAttributes<HTMLAnchorElement>`.
  - **Descripción:** enlace accesible para saltar al contenido principal; está estilizado con `buttonVariants` y posicionamiento oculto hasta recibir foco (ideal para accesibilidad keyboard users / screen readers).
  - **z-index:** `z-60` por defecto, así que al recibir el foco queda por encima de una cabecera fija `z-50`; `className` puede cambiarlo.
  - **Uso:**

```tsx
// Insertar al principio del layout
<SkipToContent />

// Personalizar destino y texto
<SkipToContent href="#content">Saltar al contenido</SkipToContent>
```

Notas:

- `Container` es ideal para establecer el ancho máximo y padding responsive de la app; combina bien con `Separator` para dividir secciones.
- `SkipToContent` debe colocarse al inicio del DOM para ser efectivo; usa `buttonVariants` para mantener estilo consistente.

### Card — Uso y Props

- **Exports:** `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` y los tipos `CardProps` _(desde 0.11)_ y `CardTitleProps` _(desde 0.15)_.
- **`Card` (root):** `className?: string` y acepta `React.HTMLAttributes<HTMLDivElement>` (atributos y eventos estándar). Renderiza un contenedor `div` con estilos base (`rounded-box border bg-base-100 text-base-content shadow-sm`).
  - `size?: 'md' | 'sm'` _(desde 0.11)_ (default `'md'`) — padding de `CardHeader`, `CardContent` y `CardFooter`: 24px en `md`, 16px en `sm`. `CardContent` y `CardFooter` siguen sin padding superior.
- **Subcomponentes:**
  - `CardHeader`: contenedor para título y descripción. Props: `className?: string`.
  - `CardTitle`: se renderiza como un `h3` por defecto. Props: `className?: string`.
    - `as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'` _(desde 0.15)_ (default `'h3'`) — etiqueta del título; el aspecto es el mismo con cualquier nivel. La tarjeta no conoce su contexto: elige el nivel que sigue al heading que la rodea (`as="h2"` tras el `h1` de la página) para no saltar niveles.
  - `CardDescription`: texto secundario/mutado. Props: `className?: string`.
  - `CardContent`: cuerpo principal (padding y layout). Props: `className?: string`.
  - `CardFooter`: área de acciones (botones, enlaces). Props: `className?: string`.

La API está pensada para composición: puedes mezclar contenido arbitrario dentro de `Card` (imágenes, grids, formularios) y usar `className` en cada subcomponente para ajustar espaciado y alineación.

**Comportamiento no obvio de `size`:** el tamaño llega a las partes por CSS (`data-size` en la raíz), no por contexto de React, para que `Card` siga siendo server-safe. Por eso, con `size="sm"` el padding de las partes gana sobre su `className`; para cambiarlo, usar la misma variante (`group-data-[size=sm]/card:p-3`). Una `Card` anidada dentro de una `Card` `sm` también toma el padding `sm`, aunque declare `size="md"`: `group-data` alcanza a cualquier ancestro, no solo al más cercano. Es el mismo caso que `EmptyState`.

Uso (ejemplos simplificados extraídos de `Card.stories.tsx`):

```tsx
// 1. Simple (Notificación)
<Card className="w-87.5">
  <CardHeader>
    <CardTitle>Create project</CardTitle>
    <CardDescription>Deploy your new project in one-click.</CardDescription>
  </CardHeader>
  <CardContent>
    <p className="text-sm text-base-content/80">Your project will be deployed to the edge network instantly.</p>
  </CardContent>
  <CardFooter className="flex justify-between">
    <Button variant="ghost">Cancel</Button>
    <Button>Deploy</Button>
  </CardFooter>
</Card>

// 2. Form (Login)
<Card className="w-95">
  <CardHeader>
    <CardTitle>Login</CardTitle>
    <CardDescription>Enter your credentials to access the account.</CardDescription>
  </CardHeader>
  <CardContent className="space-y-4">
    <Input id="email" label="Email" placeholder="m@example.com" type="email" />
    <Input id="password" label="Password" type="password" />
  </CardContent>
  <CardFooter className="flex flex-col gap-4">
    <Button fullWidth>Sign In</Button>
    <Button variant="link" size="sm" className="text-xs">Forgot password?</Button>
  </CardFooter>
</Card>

// 3. Image / Blog style
<Card className="w-87.5 overflow-hidden">
  <div className="h-48 w-full bg-neutral/10 flex items-center justify-center">🖼️</div>
  <CardHeader>
    <CardTitle>Design Systems 101</CardTitle>
    <CardDescription>Learn how to build scalable UI libraries.</CardDescription>
  </CardHeader>
  <CardFooter>
    <Button variant="outline" fullWidth>Read Article</Button>
  </CardFooter>
</Card>
```

Notas:

- Usa `className` en el `Card` root y en subcomponentes para controlar anchura (`w-...`), espaciado y comportamiento responsive.
- `Card` favorece composición; no impone restricciones sobre el contenido dentro de `CardContent`.

### Dialog — Uso y Props

- **Exports:** `Dialog`, `DialogTrigger`, `DialogContent`, `DialogOverlay`, `DialogClose`, `DialogPortal`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`.
- **Principales props y comportamiento:**
  - `Dialog` (root): acepta `open?: boolean` y `onOpenChange?: (open: boolean) => void` si necesitas controlarlo desde estado externo; de lo contrario funciona como no controlado.
  - `DialogTrigger`: normalmente se usa como trigger y admite `asChild` para renderizar un elemento diferente (ej. `Button` o `a`).
  - `DialogContent`: props comunes: `className?: string`, `children?: React.ReactNode` y otros props de `@radix-ui/react-dialog` Content (e.g. `onInteractOutside`). Soporta clases de animación y `sm:max-w-...` para controlar anchura. `closeLabel?: string` (default `'Close'`) _(desde 0.5)_ es el nombre accesible de la ✕; su anillo de foco aparece solo al enfocarla con el teclado.
  - `DialogOverlay`: `className?: string` para ajustar color/transparencia/efecto backdrop.
  - `DialogClose`: botón que cierra el diálogo; puede usarse con `asChild` para que un `Button` actúe como cierre.
  - `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`: wrappers semánticos con `className?: string` para composición y tipografía.

La implementación usa `@radix-ui/react-dialog` y aplica estilos/animaciones (overlay, zoom/slide, foco) por defecto. Radix gestiona el foco, el trap y los atributos ARIA para accesibilidad; evita reimplementar ese comportamiento.

Uso (ejemplo simplificado — extraído de `Dialog.stories.tsx`):

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Edit Profile</Button>
  </DialogTrigger>

  <DialogContent className="sm:max-w-[425px]">
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>
        Make changes to your profile here. Click save when you're done.
      </DialogDescription>
    </DialogHeader>

    <div className="grid gap-4 py-4">
      <Input id="name" defaultValue="Pedro Duarte" />
      <Input id="username" defaultValue="@pedrodev" />
    </div>

    <DialogFooter>
      <DialogClose asChild>
        <Button variant="ghost">Cancel</Button>
      </DialogClose>
      <Button type="submit">Save changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

Notas:

- Usa `asChild` en `DialogTrigger` y `DialogClose` cuando quieres que elementos existentes (p. ej. `Button`) actúen como trigger/close manteniendo estilos.
- Controla anchura con `className` en `DialogContent` (p. ej. `sm:max-w-[425px]`).
- Para controlar el diálogo externamente, pasa `open` y `onOpenChange` al `Dialog` root.

### Sheet — Uso y Props

- **Exports:** `Sheet`, `SheetTrigger`, `SheetContent`, `SheetOverlay`, `SheetClose`, `SheetPortal`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`.
- **Props y comportamiento clave:**
  - `Sheet` (root): acepta `open?: boolean` y `onOpenChange?: (open: boolean) => void` para controlarlo externamente, o funciona no-controlado por defecto.
  - `SheetContent`: `side?: 'top' | 'right' | 'bottom' | 'left'` — controla desde qué lado aparece el sheet (por defecto `right`); `closeLabel?: string` (default `'Close'`) _(desde 0.5)_ — nombre accesible de la ✕; `className?: string`; `children?: React.ReactNode`.
  - `SheetHeader`, `SheetBody`, `SheetFooter`: la estructura recomendada del panel. `SheetBody` _(desde 0.5)_ es la zona con scroll; header y footer quedan fijos. Los tres aceptan `className?: string` y `React.HTMLAttributes<HTMLDivElement>`.
  - `SheetTrigger`: `asChild?: boolean`, `className?: string` — se usa para disparar el sheet y puede renderizar un elemento existente (ej. `Button`) conservando estilos.
  - `SheetOverlay`: `className?: string` — fondo/backdrop (opacidad, blur) que se muestra detrás del contenido.
  - `SheetClose`: botón que cierra el sheet; admite `asChild` para usar un `Button` o enlace como cierre.

La implementación utiliza `@radix-ui/react-dialog` con variantes visuales definidas en `sheetVariants.ts` (clases para `side` con animaciones y tamaños responsivos). El overlay y el content incluyen animaciones de entrada/salida; Radix gestiona foco y atributos ARIA para accesibilidad.

**Comportamiento no obvio:** `SheetContent` es una columna flex que separa sus hijos con 16px (`gap-4`); no hace falta padding propio entre header, body y footer. Con `SheetBody`, el contenido largo hace scroll dentro del body y header y footer quedan siempre visibles, en los cuatro lados. Sin `SheetBody`, el panel entero hace scroll y la ✕ se desplaza con el contenido. `top` y `bottom` ocupan como máximo el 85% del alto; `left` y `right`, el alto completo. El panel, la ✕ y el header respetan el safe area (`env(safe-area-inset-*)`) de los bordes que tocan el viewport, así que el título no queda debajo de la ✕ aunque haya muesca; solo surte efecto si la app declara `viewport-fit=cover` (en Next.js: `export const viewport = { viewportFit: 'cover' }`). La ✕ muestra el anillo de foco solo al enfocarla con el teclado.

Uso (ejemplo extraído de `Sheet.stories.tsx`):

```tsx
<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">Open right sheet</Button>
  </SheetTrigger>

  <SheetContent side="right" closeLabel="Cerrar">
    <SheetHeader>
      <SheetTitle>Edit profile</SheetTitle>
      <SheetDescription>
        Make changes to your profile here. Click save when you're done.
      </SheetDescription>
    </SheetHeader>

    <SheetBody>
      <div className="grid grid-cols-4 items-center gap-4">
        <label htmlFor="name" className="text-right text-sm font-medium">
          Name
        </label>
        <Input id="name" defaultValue="Pedro Duarte" className="col-span-3" />
      </div>
    </SheetBody>

    <SheetFooter>
      <SheetClose asChild>
        <Button type="submit">Save changes</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>
```

Notas:

- `side` controla la orientación y las clases aplicadas (`sheetVariants.ts` contiene las opciones con `top`, `bottom`, `left`, `right`).
- Dentro de un `Sheet`, un `Combobox` va en `mode="inline"` (ver [Combobox](#combobox--uso-y-props)).
- Usa `SheetTrigger` y `SheetClose` con `asChild` para integrar botones existentes sin perder estilos.
- `SheetOverlay` maneja el backdrop; personalízalo con `className` si necesitas distinta opacidad o blur.

### AspectRatio — Uso y Props

**Desde 0.4.**

- **Exports:** `AspectRatio`.
- **Props principales:** `ratio?: number` (ej. `16 / 9`, por defecto `1`); `asChild?: boolean`; acepta `React.HTMLAttributes<HTMLDivElement>`.
- **`asChild`:** renderiza el único hijo en lugar del `div` interior y le pasa las props, la `ref` y los estilos de posición. Sirve, por ejemplo, para que un `<img>` o un `<video>` llene el recuadro sin un `div` de más.

Descripción: fuerza una relación de aspecto sobre su contenido usando CSS puro (el "padding-bottom trick"), sin hooks ni estado (ver [Server Components](#server-components)). Renderiza dos `div`: uno exterior con `data-radix-aspect-ratio-wrapper` que fija la proporción, y uno interior en posición absoluta que la llena y recibe las props (`className`, `style`, `ref`, etc.). `AspectRatio` es un contenedor de composición, no una API todo-en-uno: se combina con otro contenido (por ejemplo `Image`), igual que `Popover`+`Calendar` se combinan para armar `DatePicker`.

Uso (ejemplos, extraídos de `AspectRatio.stories.tsx`):

```tsx
// 1. Ratio puro, con contenido propio
<div style={{ width: 320 }}>
  <AspectRatio ratio={16 / 9}>
    <div className="h-full w-full bg-primary" />
  </AspectRatio>
</div>

// 2. AspectRatio + Image (patrón típico: portada/thumbnail)
<div style={{ width: 320 }}>
  <AspectRatio ratio={16 / 9}>
    <Image src="/cover.jpg" alt="Cover photo" />
  </AspectRatio>
</div>
```

### ScrollRow — Uso y Props

**Desde 0.12.**

- **Exports:** `ScrollRow`, `ScrollRowItem`; tipos `ScrollRowProps`, `ScrollRowItemProps` y `ScrollRowLabels`.
- **`ScrollRow`:**
  - `aria-label: string` — obligatorio, lo exigen los tipos: nombra la región (`role="region"`).
  - `controls?: boolean` (default `false`) — agrega botones anterior y siguiente de 44px, solo con puntero fino.
  - `labels?: Partial<ScrollRowLabels>` — nombres de los botones, mezclados con los default en inglés: `previous` (`'Previous items'`) y `next` (`'Next items'`).
  - Acepta los atributos de `<div>`. `className` y `ref` van a la región.
- **`ScrollRowItem`:** un `<li>` que no se encoge y es punto de anclaje por su inicio. Acepta los atributos de `<li>`; el ancho de cada ítem lo pones tú (`className="w-40"`).

Fila de ítems que se desplaza de lado, para filas de tarjetas, galerías o chips de filtros activos. Es una región con una lista `<ul>`; los hijos son `ScrollRowItem`. El desplazamiento se ancla al inicio de cada ítem (`scroll-snap`). Con puntero grueso (pantallas táctiles) la barra de desplazamiento se oculta; con puntero fino se ve.

**Comportamiento no obvio:**

- **Botones solo con puntero fino.** En una pantalla táctil se desliza con el dedo, así que `controls` no muestra nada ahí. Cada botón desplaza un ancho visible y desaparece al llegar a su extremo; si tenía el foco, el foco pasa al otro botón (o a la región si los ítems pasan a caber).
- **Movimiento reducido.** Con `prefers-reduced-motion: reduce`, los botones desplazan sin animación.
- **El anillo de foco no se recorta.** La lista tiene 4px de padding, el mismo recurso que `TabsList`: el anillo de foco de un ítem cabe dentro del área que desplaza.
- **Sin contador.** No indica en qué posición estás ni cuántos ítems hay.

```tsx
<ScrollRow aria-label="Recetas recientes" controls>
  {recetas.map((receta) => (
    <ScrollRowItem key={receta.id} className="w-60">
      <RecetaCard receta={receta} />
    </ScrollRowItem>
  ))}
</ScrollRow>
```

### Timeline — Uso y Props

**Desde 0.12.**

- **Exports:** `Timeline`, `TimelineItem`, `TimelineGroup`; tipos `TimelineProps`, `TimelineItemProps` y `TimelineGroupProps`.
- **`Timeline`:** una `<ol>`. Acepta sus atributos (`aria-label`, `className`…) y el `ref`.
- **`TimelineItem`:** un `<li>` con el contenido como `children`.
  - `time?: React.ReactNode` — hora o fecha al final de la fila, con cifras tabulares.
  - `dateTime?: string` — valor legible por máquina de `time` (`"2026-11-07T09:30"`): lo renderiza como `<time>`. Solo con `time`; lo exigen los tipos.
- **`TimelineGroup`:** un `<li>` con un encabezado y una `<ol>` anidada de `TimelineItem`.
  - `title: React.ReactNode` — obligatorio, el texto del encabezado.
  - `headingLevel?: 2 | 3 | 4 | 5 | 6` (default `3`) — nivel del encabezado, para encajar en el esquema de la página.

Secuencia de solo lectura: un itinerario, el historial de estados de un pedido. Cada ítem tiene un marcador y una línea que lo une con el siguiente. Los marcadores son decorativos (`aria-hidden`): el orden lo da la lista. Es server-safe: sin hooks ni Context (ver [Server Components](#server-components)).

**Comportamiento no obvio:**

- **Sin `time`, el texto ocupa todo el ancho.** Con `time`, la hora va al final de la fila y el texto se acomoda a su lado.
- **La línea se corta entre grupos.** Cada lista dibuja su propia línea y el último ítem de cada una no la lleva, así que dos `TimelineGroup` seguidos se ven como tramos separados.
- **No es interactivo.** Si un ítem lleva un enlace o un botón, va dentro de su contenido.

```tsx
<Timeline aria-label="Itinerario">
  <TimelineGroup title="Sábado 7">
    <TimelineItem time="08:00" dateTime="2026-11-07T08:00">
      Desayuno
    </TimelineItem>
    <TimelineItem time="10:00" dateTime="2026-11-07T10:00">
      Museo
    </TimelineItem>
  </TimelineGroup>
  <TimelineGroup title="Domingo 8">
    <TimelineItem>Día libre</TimelineItem>
  </TimelineGroup>
</Timeline>
```

### Tabs — Uso y Props

**Desde 0.4.**

- **Exports:** `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`.
- **Props y comportamiento clave:**
  - `Tabs` (root): `defaultValue?: string`, `value?: string`, `onValueChange?: (value: string) => void` — controlado o no controlado.
  - `TabsList`: `className?: string` — contenedor tipo píldora (`bg-base-200`, `rounded-box`), con desplazamiento horizontal si no entra.
  - `TabsTrigger`: `value: string` (requerido), `disabled?: boolean`, `className?: string`.
  - `TabsContent`: `value: string` (requerido), `className?: string` — sin Portal, vive en el flujo normal del documento (a diferencia de `DropdownMenuContent`/`TooltipContent`).

**Comportamiento no obvio:** el `activationMode` por defecto de Radix Tabs es `"automatic"` — `ArrowRight`/`ArrowLeft` mueven el foco **y** activan el tab en el mismo paso, sin necesitar `Enter`/`Space` adicional. Pensado para grupos chicos (2-5 opciones), no para una fila larga de tabs de dashboard. `activationMode="manual"` conviene cuando mostrar un panel es costoso: las flechas solo mueven el foco y Space o Enter muestran el panel.

Uso (ejemplo, extraído de `Tabs.stories.tsx`):

```tsx
<Tabs defaultValue="prep" className="w-80">
  <TabsList>
    <TabsTrigger value="prep">Prep</TabsTrigger>
    <TabsTrigger value="cook">Cook</TabsTrigger>
    <TabsTrigger value="serve">Serve</TabsTrigger>
  </TabsList>
  <TabsContent value="prep">Corta los vegetales y marina la proteína.</TabsContent>
  <TabsContent value="cook">Cocina a fuego medio durante 12 minutos.</TabsContent>
  <TabsContent value="serve">Emplata y decora con hierbas frescas.</TabsContent>
</Tabs>
```

**Cuando no entra:** `TabsList` no pasa del ancho de su contenedor y se desplaza en horizontal, sin barra visible, con la pestaña activa a la vista. Cuando entra, se ajusta a sus pestañas como siempre. El contenedor debe limitar su ancho: dentro de un flex, agrégale `min-w-0`.

**Cuándo se muestra la pestaña activa:** la lista se desplaza hasta ella al montarse, al cambiar el valor, al terminar de cargar las fuentes _(desde 0.13)_ y al cambiar el tamaño de la lista _(desde 0.13)_, por ejemplo al rotar el dispositivo. Desplaza solo la lista, nunca la página. Un cambio en el contenido de una pestaña (un contador que sube, un texto que cambia) no la vuelve a mostrar, a propósito: movería la lista mientras el usuario la desplaza a mano.

**Con un contador:** usa `Badge` con `size="icon"`. Su número entra en el nombre accesible, en este caso "Mensajes 3". El `{' '}` separa las palabras en ese nombre, y sin él podrían quedar pegadas.

```tsx
<TabsTrigger value="inbox" className="gap-2">
  Mensajes{' '}
  <Badge size="icon" variant="secondary">
    3
  </Badge>
</TabsTrigger>
```

### Mostrar y ocultar contenido — receta con `<details>`

No es un componente del DS ni agrega API: es HTML nativo (`<details>` y `<summary>`) con los tokens del DS. Cubre "Leer la historia completa", "Ver el mensaje que se enviará" y "Leer más" con un avance visible. Antes de pedir un `Collapsible`, revisa si esta receta alcanza.

```tsx
import { ChevronDownIcon } from '@radix-ui/react-icons';

// The trigger: a native <summary> with the DS tokens. No JS: works in Server Components.
const summaryClass = [
  // flex and list-none hide the native marker.
  'flex w-fit min-h-11 cursor-pointer select-none list-none items-center gap-2 rounded-btn px-3',
  'text-sm font-medium text-base-content',
  '[-webkit-tap-highlight-color:transparent] pointer-fine:hover:bg-base-200 active:bg-base-200',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
].join(' ');

// "Read more": the first paragraph stays outside, the rest goes inside.
<article className="max-w-prose space-y-3">
  <p>Llegamos a Bacalar al atardecer…</p>
  <details className="group">
    <summary className={summaryClass}>
      {/* display: none takes the hidden text out of the accessible name. */}
      <span className="group-open:hidden">Leer la historia completa</span>
      <span className="hidden group-open:inline">Leer menos</span>
      <ChevronDownIcon aria-hidden className="size-4 group-open:rotate-180" />
    </summary>
    <div className="mt-3 space-y-3">
      <p>Al día siguiente…</p>
      <p>Antes de irnos…</p>
    </div>
  </details>
</article>;
```

Sin avance visible ("Leer la historia completa"), todo el texto va dentro del `<details>`. Para "Ver el mensaje que se enviará", usa el mismo `<summary>` y pon el mensaje en un `div` con `rounded-box border border-base-300 bg-base-200 p-4`.

**Comportamiento no obvio:**

- **Server-safe:** es HTML nativo, sin JS ni `'use client'`.
- **El navegador expone el estado:** sin `aria-expanded` ni `aria-controls`, en el árbol de accesibilidad de Chromium el `<summary>` tiene el rol `DisclosureTriangle` y su estado expandido o contraído. No se probó con lectores de pantalla. Enter y Espacio lo abren y lo cierran.
- **Texto que cambia con el estado:** el fragmento oculto con `display: none` sale del árbol de accesibilidad, así que el nombre del `<summary>` es solo el texto visible: "Leer la historia completa" cerrado y "Leer menos" abierto.
- **Toque y foco:** mide 44px de alto, se ve igual al presionarlo que con el hover y muestra el anillo `ring-primary` solo con el foco por teclado (no al hacer clic). Lleva la regla `-webkit-tap-highlight-color: transparent` (en Chromium el valor calculado es transparente); el destello de toque en iOS no se verificó.
- **Marcador:** el triángulo nativo no se ve; el chevron es decorativo (`aria-hidden`) y gira sin animación.
- **Verificado en** Chromium y WebKit (con Playwright). No se verificó en Firefox ni en Safari de iOS.
- **Lo que esta receta no muestra:**
  - **Secciones excluyentes:** varios `<details>` con el mismo atributo `name` forman un grupo en el que abrir uno cierra los demás, sin JS (ver [`<details>` en MDN](https://developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/details)). Se verificó en Chromium y WebKit, con clic y con Enter; no se verificó en Firefox.
  - **Animación:** la receta no anima la apertura ni el cierre.
  - **Estado controlado** (`open`/`onOpenChange`): es el único hueco sin cubrir, y todavía no hay componente para él. Si tienes un caso real, propónlo y se evalúa.

### NavigationBar — Uso y Props

**Desde 0.10.**

- **Exports:** `NavigationBar`, `NavigationBarItem`; tipos `NavigationBarProps`, `NavigationBarVariantProps` _(desde 0.11)_, `NavigationBarItemProps`.
- **Props principales:**
  - `NavigationBar`: `aria-label: string` (obligatorio por tipos), `className?: string` y `React.HTMLAttributes<HTMLElement>`. Renderiza un `<nav>` con una lista de ítems.
    - `variant?: 'bottom' | 'horizontal' | 'vertical'` (default `'bottom'`) _(desde 0.11)_:

      | Valor          | Forma                                                                  | Ítem activo                                     |
      | -------------- | ---------------------------------------------------------------------- | ----------------------------------------------- |
      | `'bottom'`     | Barra inferior: ícono sobre texto, ítems de 56px que reparten el ancho | Píldora detrás del ícono; sin ícono, subrayado  |
      | `'horizontal'` | Fila: ícono y texto lado a lado, 44px de alto, en una sola línea       | Borde inferior de 2px y texto en negrita media  |
      | `'vertical'`   | Columna a ancho completo, ítems de al menos 44px, texto al inicio      | Borde de 2px al inicio y texto en negrita media |

    - `bottomBelow?: 'sm' | 'md' | 'lg'` _(desde 0.11)_ — solo con `'horizontal'` o `'vertical'` (con `'bottom'` no compila): por debajo de ese breakpoint (640 / 768 / 1024px) la barra toma la forma `'bottom'`, con el padding del safe area incluido.
  - `NavigationBarItem`:
    - `icon?: React.ReactNode` _(desde 0.14)_ — decorativo: el texto visible nombra al ítem. Sin `icon`, el ítem es solo texto. Obligatorio por tipos si hay `badge`.
    - `active?: boolean` — sección actual: pone `aria-current="page"` y un indicador que no depende solo del color (la píldora detrás del ícono, o el borde de 2px en `'horizontal'` y `'vertical'`; ver la tabla).
    - `asChild?: boolean` — mete el ícono, el badge y las props del ítem dentro del único hijo, como el `Link` de tu router. Sin `asChild`, renderiza un `<a>` y acepta `href`.
    - `badge?: number` — contador, sobre el ícono: exige `icon` por tipos. Con `0` o `undefined` no se muestra.
    - `badgeLabel?: (count: number) => string` — obligatorio por tipos si hay `badge`. Su texto entra en el nombre accesible ("Mensajes 3 sin leer"); el número visible queda oculto para los lectores de pantalla.
    - `className?: string` y `React.AnchorHTMLAttributes<HTMLAnchorElement>`.

**Comportamiento no obvio:**

- **Cuándo usarla:** para la navegación principal entre secciones, con un enlace por sección. `Tabs` sirve para cambiar paneles dentro de una vista y no maneja `aria-current`.
- **Posición:** el componente no se posiciona solo, en ninguna variante: el `fixed` o `sticky` va por `className`, y el contenido debe reservar el espacio. Con `bottomBelow`, el cambio de posición entre breakpoints también es tuyo (por ejemplo, `max-md:fixed max-md:inset-x-0 max-md:bottom-0`). En la forma `'bottom'` aplica `padding-bottom` con `env(safe-area-inset-bottom)`; en `'horizontal'` y `'vertical'`, no. Para que esa variable tenga valor en iOS, el viewport de tu app necesita `viewport-fit=cover`.
- **Tamaño:** cada ítem mide al menos 56px de alto, y la barra, 64px más el safe area. Si una etiqueta ocupa dos líneas, la barra crece. Para que un toast no la tape, ver el ejemplo de `offset` en [Toast](#toast--uso-y-props).
- **Cantidad de ítems:** está pensada para 3 a 5, pero el componente no lo valida. Con 5 ítems a 320px de ancho, cada uno mide 64px: usa etiquetas cortas, porque una palabra más larga se parte.
- **`'horizontal'` sin espacio:** si los ítems no caben, la fila se desplaza de lado (`overflow-x-auto`) sin barra de scroll visible y sin JS. Al llegar con Tab a un ítem oculto, el navegador lo desplaza hasta mostrarlo; si el ítem ya se ve en parte, Chrome le da el foco sin desplazar la fila (el foco nunca queda oculto del todo). Las etiquetas no se parten.
- **Ítem activo a la vista en `'horizontal'`** _(desde 0.13)_: si la fila se desplaza, arranca mostrando el ítem activo (`aria-current="page"`), sin JS. Lo aplican Chrome y Edge 133+; en Firefox y Safari la fila arranca al inicio. Solo actúa cuando la fila se renderiza por primera vez: en un layout persistente entre navegaciones, donde el `<nav>` no se desmonta al cambiar de página, la fila no se vuelve a desplazar hacia el nuevo activo. Para muchos ítems sigue siendo recomendable `'vertical'`.
- **Cómo cambia cada ítem:** `NavigationBarItem` no recibe la variante. La lee del `<nav>` con atributos `data-*` y un grupo de Tailwind, sin Context, así que el ítem sigue siendo server-safe. En `'bottom'`, el `<nav>` no lleva esos atributos y su DOM es el de antes. Usa `NavigationBarItem` solo como hijo directo de un `NavigationBar`.
- **Ítems solo texto** _(desde 0.14)_: sin `icon`, el ítem no reserva espacio para el ícono y mantiene la misma altura táctil: 56px en `'bottom'` y 44px en `'horizontal'` y `'vertical'`. En `'horizontal'` y `'vertical'`, el activo conserva su borde de 2px. En `'bottom'` (y con `bottomBelow`, por debajo del breakpoint), donde el indicador es la píldora detrás del ícono, el activo sin ícono lleva un subrayado de 2px bajo el texto, así que no depende solo del color ni del peso.
- **`badge` exige `icon`:** el número se ubica sobre el ícono; sin ícono, no tiene dónde ir. `badgeLabel` sigue permitido sin `badge`.
- **Mezclar ítems con y sin ícono** en la misma barra no es un caso soportado: en `'bottom'` las alturas y los indicadores quedarían desparejos. El componente no lo valida.

```tsx
<NavigationBar aria-label="Principal" variant="horizontal">
  <NavigationBarItem href="/viajes">Viajes</NavigationBarItem>
  <NavigationBarItem href="/destinos" active>
    Destinos
  </NavigationBarItem>
  <NavigationBarItem href="/testimonios">Testimonios</NavigationBarItem>
  <NavigationBarItem href="/nosotros">Nosotros</NavigationBarItem>
</NavigationBar>
```

- **Server Components:** es server-safe, sin hooks ni handlers propios. Saber cuál es la sección activa sí suele requerir un hook del router, como en los ejemplos: ese componente tuyo necesita `'use client'`.
- **React Router:** usa `Link`, no `NavLink`: el `className` en forma de función de `NavLink` no se puede mezclar con `asChild`, y la píldora depende de `active`.

Layout completo, con la barra fija y el contenido sin quedar debajo de ella:

```tsx
import { HomeIcon, EnvelopeClosedIcon, PersonIcon } from '@radix-ui/react-icons';
import { NavigationBar, NavigationBarItem } from '@abelardo-salazar/core-ui-design-system';

function AppLayout({ children, unread }: { children: React.ReactNode; unread: number }) {
  return (
    <>
      {/* 4rem es el alto de la barra */}
      <main className="pb-[calc(4rem+env(safe-area-inset-bottom))]">{children}</main>
      <NavigationBar aria-label="Principal" className="fixed inset-x-0 bottom-0">
        <NavigationBarItem href="/" active icon={<HomeIcon />}>
          Inicio
        </NavigationBarItem>
        <NavigationBarItem
          href="/mensajes"
          icon={<EnvelopeClosedIcon />}
          badge={unread}
          badgeLabel={(n) => `${n} sin leer`}
        >
          Mensajes
        </NavigationBarItem>
        <NavigationBarItem href="/perfil" icon={<PersonIcon />}>
          Perfil
        </NavigationBarItem>
      </NavigationBar>
    </>
  );
}
```

Con `Link` de Next:

```tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

function AppNavigationBar() {
  const pathname = usePathname();

  return (
    <NavigationBar aria-label="Principal" className="fixed inset-x-0 bottom-0">
      <NavigationBarItem asChild active={pathname === '/'} icon={<HomeIcon />}>
        <Link href="/">Inicio</Link>
      </NavigationBarItem>
      <NavigationBarItem asChild active={pathname === '/perfil'} icon={<PersonIcon />}>
        <Link href="/perfil">Perfil</Link>
      </NavigationBarItem>
    </NavigationBar>
  );
}
```

Con `Link` de React Router:

```tsx
import { Link, useLocation } from 'react-router';

function AppNavigationBar() {
  const { pathname } = useLocation();

  return (
    <NavigationBar aria-label="Principal" className="fixed inset-x-0 bottom-0">
      <NavigationBarItem asChild active={pathname === '/'} icon={<HomeIcon />}>
        <Link to="/">Inicio</Link>
      </NavigationBarItem>
      <NavigationBarItem asChild active={pathname === '/perfil'} icon={<PersonIcon />}>
        <Link to="/perfil">Perfil</Link>
      </NavigationBarItem>
    </NavigationBar>
  );
}
```

### Breadcrumb — Uso y Props

**Desde 0.14.**

- **Exports:** `Breadcrumb`, `BreadcrumbItem`; tipos `BreadcrumbProps` y `BreadcrumbItemProps`.
- **Props principales:**
  - `Breadcrumb`: `aria-label: string` (obligatorio por tipos, sin texto por defecto), `className?: string` y `React.HTMLAttributes<HTMLElement>`. Renderiza un `<nav>` con una lista ordenada (`<ol>`).
  - `BreadcrumbItem`: renderiza un `<li>`.
    - Sin `active`: un enlace, con `href` obligatorio por tipos (o `asChild`, y el `href` va en tu `Link`). `href` y `React.AnchorHTMLAttributes<HTMLAnchorElement>` van al `<a>`.
    - `asChild?: boolean` — mete las props y las clases del ítem en el único hijo, como el `Link` de tu router, que queda como el único `<a>` del ítem.
    - `active?: true` — página actual: renderiza texto (un `<span>`, no un enlace) con `aria-current="page"`. Con `active`, `href` y `asChild` no compilan.
    - `className?: string` — se aplica al enlace o al texto del ítem actual.

**Comportamiento no obvio:**

- **Cuándo usarlo:** para mostrar dónde está la página dentro de una jerarquía (Destinos › Playa › Cancún) y volver a un nivel superior. `NavigationBar` es la navegación principal entre secciones hermanas, y `Tabs` cambia paneles dentro de una misma vista. Las migas complementan a `NavigationBar`, no la reemplazan.
- **`aria-label` obligatorio, sin texto por defecto:** una página puede tener varios `<nav>`, y cada uno necesita un nombre propio en el idioma de tu app (por ejemplo, `"Ruta de navegación"`).
- **El ítem actual no es enlace:** es texto con `aria-current="page"`, en negrita media y con el color del texto; los enlaces van atenuados (`text-base-content/70`, al menos 4,5:1 en tema claro y oscuro) y se subrayan con hover o al presionarlos. Tab salta el ítem actual.
- **Separadores decorativos:** el chevron entre ítems es un SVG con `aria-hidden`, fuera del enlace: no entra en el nombre accesible ni lo lee un lector de pantalla. El primero se oculta con CSS, sin que el ítem conozca su posición. En RTL se invierte. No se puede personalizar.
- **Se envuelve en varias líneas** cuando no cabe, sin colapso a "…", sin desplazamiento horizontal y sin estado. Una línea nueva empieza con "› Ítem", nunca termina en un chevron, y una etiqueta más ancha que la fila se parte dentro de su ítem. Entre líneas quedan 24px.
- **Área táctil:** cada enlace responde en 44px de alto (su línea de 20px más 12px arriba y abajo) sin cambiar su aspecto; el ancho es el del texto, para no pisar al vecino. Esa área sobresale 12px por encima y por debajo del `<nav>`: deja al menos ese espacio con un control vecino.
- **Enlace del router:** usa `asChild` con el `Link` de tu router (Next.js, React Router), como en el ejemplo de abajo.
- **`active` no admite un `boolean` junto a `href` o `asChild`:** `<BreadcrumbItem href={href} active={esUltimo}>` no compila. Como `esUltimo` puede ser `true`, y el ítem actual es texto y no un enlace, su `href` se perdería en silencio. Es estricto a propósito. Sin `href` tampoco compila (`<BreadcrumbItem active={esUltimo}>`): cuando `esUltimo` es `false`, sería un `<a>` sin `href`, que no es un enlace ni recibe el foco. Al recorrer una lista, bifurca en el JSX: el último es el ítem actual y los demás, enlaces.

  ```tsx
  {
    trail.map(({ href, label }, index) =>
      index === trail.length - 1 ? (
        <BreadcrumbItem key={href} active>
          {label}
        </BreadcrumbItem>
      ) : (
        <BreadcrumbItem key={href} href={href}>
          {label}
        </BreadcrumbItem>
      ),
    );
  }
  ```

- **Server Components:** es server-safe, sin hooks ni handlers propios.

```tsx
import Link from 'next/link';
import { Breadcrumb, BreadcrumbItem } from '@abelardo-salazar/core-ui-design-system';

const trail = [
  { href: '/destinos', label: 'Destinos' },
  { href: '/destinos/playa', label: 'Playa' },
  { href: '/destinos/playa/cancun', label: 'Cancún' },
];

<Breadcrumb aria-label="Ruta de navegación">
  {trail.map(({ href, label }, index) =>
    index === trail.length - 1 ? (
      <BreadcrumbItem key={href} active>
        {label}
      </BreadcrumbItem>
    ) : (
      <BreadcrumbItem key={href} asChild>
        <Link href={href}>{label}</Link>
      </BreadcrumbItem>
    ),
  )}
</Breadcrumb>;
```

### Toggle — Uso y Props

**Desde 0.10.**

- **Exports:** `Toggle`. Requiere el peer `@radix-ui/react-toggle`.
- **Props principales:**
  - `pressed?: boolean` / `defaultPressed?: boolean` — estado controlado / no controlado.
  - `onPressedChange?: (pressed: boolean) => void`.
  - `size?: 'sm' | 'md' | 'lg'` (default `'md'`) — 32 / 44 / 48px, la escala de `Button`.
  - `icon?: React.ReactNode` — ícono decorativo, oculto para tecnologías de asistencia.
  - `children` — el texto. Sin `children`, `icon` y `aria-label` son obligatorios por tipos, y el botón queda cuadrado.
  - `disabled?: boolean`, `className?: string` y los demás atributos de `<button>`.

Renderiza un `<button>` con `aria-pressed`: borde sin presionar y `primary` presionado, el mismo criterio de `Chip`. Pasa el ícono por `icon`, no por `children`: como `children`, los tipos no pueden exigirte el `aria-label`.

**Área táctil:** `size="sm"` responde en 44px con un `::after`, sin cambiar su aspecto ni su foco. Un `Toggle` `sm` de menos de 44px de ancho se pisa con un vecino a menos de 12px, así que deja al menos esa separación; para una barra más compacta, usa `ToggleGroup`.

**Cuándo usar cada uno:**

| Componente    | Úsalo para                                                                                                                        |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `Toggle`      | Un ajuste independiente que se enciende o se apaga: negrita, favorito, silenciar.                                                 |
| `Chip`        | Una etiqueta compacta, como un filtro seleccionable o un valor que también se puede quitar.                                       |
| `ToggleGroup` | Varias opciones relacionadas, con selección única o múltiple. Forman una sola parada de tabulación y se recorren con las flechas. |

```tsx
// 1. Con texto
<Toggle defaultPressed>Negrita</Toggle>

// 2. Controlado, con ícono y texto
const [favorite, setFavorite] = useState(false);
<Toggle icon={<StarIcon />} pressed={favorite} onPressedChange={setFavorite}>
  Favorito
</Toggle>

// 3. Solo ícono: aria-label obligatorio
<Toggle size="sm" icon={<FontBoldIcon />} aria-label="Negrita" />
```

### ToggleGroup — Uso y Props

**Desde 0.5.**

- **Exports:** `ToggleGroup`, `ToggleGroupItem`. Requiere el peer `@radix-ui/react-toggle-group`.
- **Props principales:**
  - `ToggleGroup`: `type: 'single' | 'multiple'` (requerido); `value`/`defaultValue`/`onValueChange` (`string` en modo único, `string[]` en múltiple); `size?: 'sm' | 'md' | 'lg'` (32 / 44 / 48px, default `'md'`); `orientation`, `disabled` y `loop` pasan directo a Radix.
  - `ToggleGroupItem`: `value: string` (requerido), `size?` (sobrescribe el del grupo), `disabled?`. Si solo muestra un ícono, necesita `aria-label`.

**Comportamiento no obvio:** `ToggleGroup` cambia un valor; `Tabs` cambia qué panel se ve. En modo único (`radiogroup`), una vez elegido un valor siempre hay uno: el clic sobre el ítem activo no lo desactiva y `onValueChange` nunca recibe `''`. En modo múltiple (`toolbar`, `aria-pressed`) puede quedar vacío. Las flechas mueven el foco **sin seleccionar** y Space o Enter seleccionan; en modo único esto se aparta a propósito del patrón de radio de ARIA, para que recorrer las opciones no dispare una consulta por cada una. El grupo mide lo mismo que sus ítems, así que queda alineado con un `Button` del mismo `size`. Tiene el estilo del segmento de `Tabs`: fondo `bg-base-200` e ítem activo `bg-primary`.

```tsx
<ToggleGroup type="single" defaultValue="list" aria-label="Vista">
  <ToggleGroupItem value="list" aria-label="Lista">
    <ListBulletIcon />
  </ToggleGroupItem>
  <ToggleGroupItem value="grid" aria-label="Cuadrícula">
    <GridIcon />
  </ToggleGroupItem>
</ToggleGroup>
```

### 🔲 Overlays

Contenido flotante posicionado relativo a un trigger (Portal + `@radix-ui/react-popper`), con animaciones de entrada/salida y la misma superficie visual (`bg-base-100`, `rounded-box`, `border-base-300`, `shadow-md`) en los tres.

| Componente     | Descripción                             | Props clave                                                                                                                                                                                                                      |
| :------------- | :-------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Popover`      | Contenido flotante disparado por click  | `align`, `sideOffset`; **Subcomponentes:** `<PopoverTrigger>`, `<PopoverAnchor>`, `<PopoverContent>`                                                                                                                             |
| `Tooltip`      | Texto flotante disparado por hover/foco | Requiere `<TooltipProvider>`; **Subcomponentes:** `<TooltipTrigger>`, `<TooltipContent>`                                                                                                                                         |
| `DropdownMenu` | Menú de acciones/opciones               | **Subcomponentes:** `<DropdownMenuTrigger>`, `<DropdownMenuContent>`, `<DropdownMenuItem>`, `<DropdownMenuCheckboxItem>`, `<DropdownMenuRadioGroup>`/`<DropdownMenuRadioItem>`, `<DropdownMenuLabel>`, `<DropdownMenuSeparator>` |

### Popover — Uso y Props

- **Exports:** `Popover`, `PopoverTrigger`, `PopoverAnchor`, `PopoverContent`.
- **Props principales:**
  - `Popover` (root): no controlado por defecto; acepta los props de `PopoverPrimitive.Root` (`open`, `onOpenChange`, etc.).
  - `PopoverTrigger`: `asChild?: boolean`.
  - `PopoverAnchor`: ancla de posicionamiento alternativa (sin ser el trigger que abre/cierra).
  - `PopoverContent`: `align?: 'start' | 'center' | 'end'` (default `'center'`), `sideOffset?: number` (default `4`), `className?: string`.

El contenido se monta en un Portal (fuera del árbol donde se declara) con `role="dialog"`, y usa la misma superficie visual que `Select`/`DropdownMenu`. `Calendar`+`Popover` es exactamente cómo está armado `DatePicker` — no una API distinta.

Uso (ejemplo, extraído de `Popover.stories.tsx`):

```tsx
<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open popover</Button>
  </PopoverTrigger>
  <PopoverContent aria-label="Popover example">
    <p>This is the popover content.</p>
  </PopoverContent>
</Popover>
```

### Tooltip — Uso y Props

**Desde 0.4.**

- **Exports:** `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent`.
- **Props principales:**
  - `TooltipProvider`: sin props propias — debe montarse **una sola vez** en un nivel alto del árbol (mismo rol que `<Toast />` en el root layout). Sin un `TooltipProvider` ancestro, `Tooltip` lanza un error (Radix no trae un contexto por defecto).
  - `Tooltip` (root): no controlado por defecto.
  - `TooltipTrigger`: `asChild?: boolean`.
  - `TooltipContent`: `align?: 'start' | 'center' | 'end'`, `sideOffset?: number` (default `4`), `className?: string`.

**Comportamiento no obvio:** el hover pasa por el delay por defecto de Radix (`delayDuration = 700ms`) antes de abrir. El foco por teclado, en cambio, abre **de inmediato**, sin ese delay (`TooltipTrigger.onFocus` llama a `context.onOpen()` directo, sin pasar por el timer que sí usa el hover). El contenido vive en un Portal con `role="tooltip"`.

**En dispositivos táctiles el contenido de `Tooltip` no está disponible — es una decisión de diseño aceptada, no un bug.** Radix nunca abre el tooltip ante un tap (ignora explícitamente `pointerType === 'touch'` en su handler de apertura), y `TooltipContent` añade `pointer-coarse:hidden` como capa defensiva de CSS: en un dispositivo cuyo input principal es de baja precisión (dedo) el panel queda oculto aunque algo intente mostrarlo. **`Tooltip` no es apto para información que el usuario necesite en touch.** Para esos casos usa [`Popover`](#popover--uso-y-props), que sí soporta tap de forma nativa.

Uso (ejemplo, extraído de `Tooltip.stories.tsx`):

```tsx
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Hover me</Button>
    </TooltipTrigger>
    <TooltipContent>
      <p>Saved to your library</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

### DropdownMenu — Uso y Props

**Desde 0.4.**

- **Exports:** `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuGroup`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`.
- **Alcance recortado a propósito:** sin `Sub`/`SubTrigger`/`SubContent` (submenús anidados) ni `Shortcut`.
- **Props y comportamiento clave:**
  - `DropdownMenu` (root): controlado/no controlado, mismo patrón que `Popover`.
  - `DropdownMenuContent`: `align?` (default `'start'`), `sideOffset?` (default `4`).
  - `DropdownMenuCheckboxItem` / `DropdownMenuRadioItem`: **totalmente controlados** en Radix — a diferencia de `Checkbox`/`Switch`, no existe `defaultChecked`/`defaultValue`; `checked`/`onCheckedChange` (o `value`/`onValueChange` en el `RadioGroup`) quedan enteramente a cargo de quien consume.

**Comportamiento no obvio:** seleccionar un `DropdownMenuItem`, `DropdownMenuCheckboxItem` o `DropdownMenuRadioItem` **cierra el menú** por default (Radix, sin `preventDefault` en `onSelect`); el foco vuelve al trigger al cerrar.

Uso (ejemplo simplificado, extraído de `DropdownMenu.stories.tsx`):

```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Open menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem onSelect={() => console.log('profile')}>Profile</DropdownMenuItem>
    <DropdownMenuItem>Billing</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuCheckboxItem checked={notifications} onCheckedChange={setNotifications}>
      Show notifications
    </DropdownMenuCheckboxItem>
    <DropdownMenuSeparator />
    <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
      <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>
```

### 📝 Formularios (Forms)

| Componente        | Descripción                            | Props clave                                                                                                                                                  |
| :---------------- | :------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Input`           | Campo de texto                         | `type`, `label?`, `error?`, `helperText?`, `startIcon?`, `endIcon?`, `clearable?`, `onClear?`, `clearLabel?`, `variant?`, `size?`, `disabled?`, `className?` |
| `FileInput`       | Selector de archivos                   | `accept?`, `multiple?`, `onFilesChange?`, `onReject?`, `label?`, `error?`, `variant?`, `size?`, `chooseLabel?`, `changeLabel?`, `dropzone?`, `dropLabel?`    |
| `ImageUploader`   | Galería de imágenes con portada        | `value`, `onValueChange`, `label` o `aria-label`, `max?`, `accept?`, `onReject?`, `labels?`                                                                  |
| `Textarea`        | Texto multilinea                       | Standard HTML props, `variant?`, `error?`, `className?`                                                                                                      |
| `Select`          | Dropdown avanzado                      | `value?`, `defaultValue?`, `onValueChange?`, `placeholder?`, `className?`                                                                                    |
| `SelectField`     | Select con etiqueta, error y ayuda     | `label` o `aria-label`, `error?`, `helperText?`, `placeholder?`, `size?` y los props de `Select`                                                             |
| `Slider`          | No                                     |
| `Switch`          | Toggle binario                         | `checked?`, `defaultChecked?`, `onCheckedChange?`, `disabled?`, `className?`                                                                                 |
| `SwitchField`     | Switch en una fila completa táctil     | `label`, `description?` y los props de `Switch`                                                                                                              |
| `Checkbox`        | Casilla de selección                   | `checked?`, `defaultChecked?`, `onCheckedChange?`, `disabled?`, `className?`                                                                                 |
| `CheckboxField`   | Casilla en una fila completa táctil    | `label`, `description?` y los props de `Checkbox`                                                                                                            |
| `RadioGroup`      | Grupo de opciones excluyentes          | `label` o `aria-label`, `error?`, `helperText?`, `orientation?`, `value?`, `onValueChange?`; hijos `RadioGroupItem` o `RadioCard`                            |
| `Calendar`        | Grilla de calendario                   | `mode`, `selected`, `onSelect`, `showOutsideDays?`, `size?`, `renderDayContent?` (todos los props de `DayPicker`)                                            |
| `Combobox`        | Selección con buscador (cmdk)          | `options`, `label` o `aria-label`, `multiple?`, `value?`, `defaultValue?`, `onValueChange?`, `mode?`, `size?`, `disabled?`, `filter?`, `onCreate?`           |
| `QuantityStepper` | Campo numérico con botones − / +       | `value?`, `defaultValue?`, `onChange?`, `min?`, `max?`, `step?`, `decrementLabel?`, `incrementLabel?`                                                        |
| `DatePicker`      | Selector de fecha (Popover + Calendar) | `date?`, `onDateChange?`, `minDate?`, `maxDate?`, `placeholder?`, `disabled?`, `className?`, `dialogLabel?`, `locale?`, `label?`, `error?`, `helperText?`    |
| `DateRangePicker` | Selector de rango de fechas            | `range?`, `onRangeChange?`, `minDate?`, `maxDate?`, `placeholder?`, `locale?`, `label?`, `error?`, `helperText?`                                             |

### Checkbox — Uso y Props

- **Exports:** `Checkbox`.
- **Props principales:**
  - `checked?: boolean` — controla el estado de la casilla (componente controlado).
  - `defaultChecked?: boolean` — estado inicial para uso no controlado.
  - `onCheckedChange?: (checked: boolean) => void` — callback al cambiar el estado.
  - `disabled?: boolean` — deshabilita la interacción.
  - `className?: string` — clases adicionales para personalizar tamaño y estilos.
  - Acepta los props de `@radix-ui/react-checkbox` (`React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>`).

La implementación envuelve `@radix-ui/react-checkbox` y expone `Checkbox` con estilos base y un `Indicator` que renderiza `CheckIcon` cuando está marcado.

Uso (ejemplos):

```tsx
// 1. No controlado
<Checkbox defaultChecked />

// 2. Controlado
const [checked, setChecked] = useState(false);
<Checkbox checked={checked} onCheckedChange={setChecked} />

// 3. Con label
<label className="flex items-center gap-2">
  <Checkbox />
  <span>Acepto términos</span>
</label>

// 4. Deshabilitado
<Checkbox disabled />

// 5. Personalizar tamaño/estilo
<Checkbox className="h-6 w-6 rounded-sm border" />
```

Nota: para accesibilidad, envuelve el `Checkbox` con un `label` o usa `aria-label` cuando no haya texto visible.

### CheckboxField — Uso y Props

**Desde 0.10.**

- **Exports:** `CheckboxField`.
- **Props principales:**
  - `label: React.ReactNode` — obligatorio; da el nombre accesible del control.
  - `description?: React.ReactNode` — segunda línea, enlazada con `aria-describedby`.
  - Acepta los props de `Checkbox` (`checked`, `onCheckedChange`, `disabled`, `name`…), salvo `children` y `asChild`. Van al control, igual que `id` y `ref`.
  - `className?: string` — se aplica a la fila, no al control.

Casilla a la izquierda y texto a la derecha, en una fila de al menos 48px que responde completa al toque. El control sigue siendo un `checkbox` real. Con `disabled` se atenúa el `label`, pero no la `description`: es el lugar para explicar el motivo.

```tsx
<CheckboxField
  label="Acepto los términos"
  description="Puedes retirar tu consentimiento cuando quieras"
  checked={accepted}
  onCheckedChange={setAccepted}
/>

<CheckboxField label="Envío gratis" description="Disponible en compras desde $50" disabled />
```

### RadioGroup — Uso y Props

**Desde 0.12.**

- **Exports:** `RadioGroup`, `RadioGroupItem`, `RadioCard`; tipos `RadioGroupProps`, `RadioGroupLabelProps`, `RadioGroupItemProps` y `RadioCardProps`. Requiere el peer `@radix-ui/react-radio-group`.
- **`RadioGroup`:**
  - `label` o `aria-label` — uno de los dos, lo exigen los tipos. El `label` visible nombra el grupo con `aria-labelledby`.
  - `error?: string` — marca el grupo con `aria-invalid` y lo describe con `aria-describedby`; reemplaza a `helperText`.
  - `helperText?: string` — texto de ayuda, enlazado con `aria-describedby`.
  - `orientation?: 'horizontal' | 'vertical'` — pasa a Radix: decide la disposición (columna por defecto, fila con salto de línea en `'horizontal'`) y qué flechas navegan. Sin ella, navegan las cuatro.
  - Acepta los props de Radix (`value`, `defaultValue`, `onValueChange`, `name`, `required`, `disabled`, `loop`…). `className` y `ref` van al `radiogroup`, donde están los ítems: es el lugar para cambiar su disposición (por ejemplo `grid grid-cols-2`).
- **`RadioGroupItem`:** `value`, `label: React.ReactNode` (obligatorio) y `description?: React.ReactNode`, más los props del ítem de Radix (`disabled`, `id`…). Es la fila de `CheckboxField` con un radio: al menos 48px, toda la fila responde al toque. `className` va a la fila y `ref` al radio.
- **`RadioCard`:** `value`, `title: React.ReactNode` (obligatorio) y `description?: React.ReactNode`, más los props del ítem de Radix. La tarjeta entera es el radio, de al menos 48px. `className` y `ref` van a la tarjeta.

Es un `radiogroup` real: Tab entra al grupo, las flechas mueven la selección dentro de él y se saltan los ítems deshabilitados. Una opción elegida no se puede desmarcar, a diferencia de `ToggleGroup` con `type="single"`. Dentro de un `<form>`, el valor elegido se envía con el `name` del grupo.

**Comportamiento no obvio:**

- **Nombre y descripción de `RadioCard`.** El nombre accesible es solo el `title`; la `description` la describe con `aria-describedby`, así que no se lee dos veces. `title` reemplaza al atributo nativo del mismo nombre.
- **Selección sin depender del color.** `RadioCard` elegida muestra un borde más grueso y un ícono de check; `RadioGroupItem` muestra un punto dentro del círculo.
- **Deshabilitados.** Con `disabled` se atenúa el `label` o el `title`, pero no la `description`: es el lugar para explicar el motivo ("Sold out").

```tsx
<RadioGroup label="Envío" value={envio} onValueChange={setEnvio} error={error}>
  <RadioGroupItem value="normal" label="Normal" description="De 3 a 5 días" />
  <RadioGroupItem value="express" label="Express" description="No disponible hoy" disabled />
</RadioGroup>

<RadioGroup label="Talla" name="talla" className="grid grid-cols-2">
  <RadioCard value="s" title="S" description="Pecho 86–91 cm" />
  <RadioCard value="l" title="L" description="Sold out" disabled />
</RadioGroup>
```

### Input — Uso y Props

- **Exports:** `Input`, `inputVariants`; tipos `InputProps`, `InputBaseProps`, `InputWithEndIconProps`, `ClearableInputProps`.
- **Props principales:**
  - `label?: string` — etiqueta accesible asociada al `input`.
  - `type?: string` — tipo estándar de `input` (`text`, `email`, `password`, etc.).
  - `error?: string` — mensaje de error; activa la variante visual `error` y `aria-invalid`.
  - `helperText?: string` — texto de ayuda descriptivo (vinculado mediante `aria-describedby`).
  - `startIcon?: React.ReactNode`, `endIcon?: React.ReactNode` — iconos dentro del campo (decorativos: su contenedor lleva `aria-hidden="true"`).
  - `clearable?: boolean` _(desde 0.5)_ — muestra un botón para vaciar el campo mientras tenga valor. No se admite junto con `endIcon` (ocupa su lugar).
  - `onClear?: () => void` _(desde 0.5)_ — se llama después de vaciar el campo. Solo con `clearable`.
  - `clearLabel?: string` (default `'Clear'`) _(desde 0.5)_ — `aria-label` del botón de limpiar. Solo con `clearable`.
  - `variant?: 'default' | 'error'` — variantes visuales (definidas en `inputVariants.ts`).
  - `size?: 'sm' | 'md' | 'lg'` (default `'md'`) — alturas: `sm` = 32px, `md` = 44px, `lg` = 48px; el texto mide 16px en los tres _(desde 0.13)_. Comparte escala con `Button` y el trigger de `Select` — ver la nota de alineación en la sección de `Button`.
  - `disabled?: boolean`, `className?: string` y el resto de `React.InputHTMLAttributes<HTMLInputElement>`.

La implementación genera un `id` accesible si no se pasa uno y enlaza `aria-invalid` y `aria-describedby` según `error`/`helperText`. Usa `inputVariants` (class-variance-authority) para combinar `variant` y `size`.

Uso (ejemplos, extraídos de `Input.stories.tsx`):

```tsx
// 1. Default
<Input label="Email" placeholder="name@example.com" type="email" />

// 2. Con error
<Input label="Username" defaultValue="admin" error="Este nombre de usuario ya está en uso." />

// 3. Con helper text
<Input label="Password" type="password" helperText="Debe tener al menos 8 caracteres." />

// 4. Con iconos
<Input label="Search" placeholder="Search products..." startIcon={<svg>...</svg>} />

// 5. Disabled
<Input label="API Key" value="sk-123456789" disabled />
```

Notas:

- `Input` ajusta padding cuando hay `startIcon`/`endIcon` (`pl-10`/`pr-10`) y enlaza mensajes (`error`/`helperText`) para lectores de pantalla.
- Para formularios controlados, usa `value` y `onChange` como en un `input` estándar.

**Comportamiento no obvio (`clearable`):** vaciar el campo dispara el `onChange` del consumidor, en modo controlado, no controlado y con `register` de react-hook-form; después se llama a `onClear` y el foco vuelve al input. El botón solo se ve mientras el campo tiene valor (también tras `reset()`/`setValue()` de RHF) y no aparece con `disabled` ni `readOnly`. No limpia con Escape, para no interferir con el cierre de un `Dialog`/`Sheet`. `clearable` acepta un `boolean` dinámico.

**Comportamiento no obvio (`type="time"`):** `Input` pasa `type` al `input` nativo, así que `type="time"` funciona sin un componente aparte, con el teclado y la accesibilidad del navegador. El formato que se muestra (12 h o 24 h) y el aspecto del control los decide el navegador según el idioma del sistema, no el atributo `lang` ni el locale de la app. El valor de `value` y `onChange`, en cambio, es siempre `"HH:mm"` en 24 h, cualquiera sea el formato mostrado: "2:30 PM" llega como `"14:30"`. Con `step` menor que 60 incluye segundos (`"HH:mm:ss"`), y un valor que no es una hora válida queda como `""`.

```tsx
<Input
  label="Hora de inicio"
  type="time"
  value={time}
  onChange={(event) => setTime(event.target.value)}
/>
```

**Tipos:** `InputProps` es una unión discriminada por `clearable` (`InputWithEndIconProps | ClearableInputProps`), así que `endIcon` junto a `clearable`, o `onClear`/`clearLabel` sin `clearable`, no compilan. Dos consecuencias para quien deriva tipos de `Input`:

- `interface X extends InputProps` no compila (una interface no puede extender una unión): extender `InputBaseProps`.
- `Omit<InputProps, K>` compila, pero pierde en silencio esa exclusión, porque `Omit` no reparte sobre uniones. Usar un Omit por rama:

```ts
import type { InputProps } from '@abelardo-salazar/core-ui-design-system';

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
export type SearchFieldProps = DistributiveOmit<InputProps, 'type'>;
```

```tsx
import { useState } from 'react';
import { Input } from '@abelardo-salazar/core-ui-design-system';

export function SearchField() {
  const [query, setQuery] = useState('');
  return (
    <Input
      label="Buscar"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      clearable
      clearLabel="Borrar búsqueda"
      onClear={() => console.log('búsqueda vacía')}
    />
  );
}
```

### FileInput — Uso y Props

**Desde 0.10.**

- **Exports:** `FileInput`; tipo `FileInputProps`.
- **Props principales:**
  - `accept?: string`, `multiple?: boolean` — los atributos nativos.
  - `onFilesChange?: (files: File[]) => void` — los archivos elegidos que pasan `accept`.
  - `onReject?: (files: File[], reason: 'type' | 'count') => void` — los rechazados, y por qué: `'type'` si no pasan `accept`, `'count'` si se soltaron varios sin `multiple`. El parámetro `reason` es _(desde 0.12)_.
  - `dropzone?: boolean` _(desde 0.12)_ (default `false`) — envuelve el botón en una zona que también acepta archivos soltados encima.
  - `dropLabel?: string` _(desde 0.12)_ (default `'Drop file here'`, o `'Drop files here'` con `multiple`) — texto de la zona.
  - `label?: string` — nombre visible del campo, asociado al `input`. Si no lo usas, el nombre accesible es solo el texto del botón.
  - `error?: string` — mensaje de error, con el mismo aspecto y los mismos atributos ARIA que en `Input`.
  - `variant?` (default `'outline'`) — las variantes de `Button`.
  - `size?: 'sm' | 'md' | 'lg'` (default `'md'`) — 32 / 44 / 48px, la escala de `Button`. `sm` es un tamaño compacto y no llega a los 44px de objetivo táctil.
  - `chooseLabel?: string` (default `'Choose file'`, o `'Choose files'` con `multiple`) y `changeLabel?: string` (default `'Change file'`, o `'Change files'` con `multiple`) — textos del botón.
  - `className?: string` — se aplica al botón. El resto de los atributos de `<input>`, como `name`, `required` o `onChange`, y el `ref`, van al `input`.

Es un `input` nativo, oculto de forma accesible, con un `<label>` que se ve como un botón y muestra al lado el nombre de lo elegido. Foco, teclado, `required` y envío de formularios son los del navegador. No lee los archivos.

**Validación:** `accept` solo filtra el diálogo, y el usuario puede elegir "todos los archivos", así que `FileInput` lo vuelve a comprobar por extensión (`.pdf`) o MIME (`image/*`, `application/json`). Si el navegador no conoce el tipo de un archivo, este solo pasa por extensión. El componente no muestra ningún mensaje por su cuenta: usa `onReject` para pasarle un `error`. Si algunos archivos son válidos, se conservan esos. Si no lo es ninguno, se mantiene la selección anterior y `onFilesChange` no se llama. El `input` nativo solo conserva los archivos mostrados, también al enviar el formulario.

**Vaciar el campo:** el `reset` del formulario lo vacía. Fuera de un formulario, cambia su `key`, porque el valor de un `input` de archivos no se puede controlar.

```tsx
const [error, setError] = useState<string>();

<FileInput
  label="Contrato"
  accept=".pdf"
  error={error}
  chooseLabel="Elegir archivo"
  changeLabel="Cambiar archivo"
  onFilesChange={(files) => {
    setError(undefined);
    setContrato(files[0]);
  }}
  onReject={() => setError('Sube un PDF.')}
/>;
```

**Zona para soltar:** con `dropzone`, el botón, su texto y el nombre elegido quedan dentro de un recuadro de borde punteado que lleva `data-dragging` mientras se arrastran archivos encima. Los archivos soltados siguen las mismas reglas que los elegidos y quedan en el `input` nativo; también disparan el `onChange` del `input`, como al elegirlos. Sin `multiple`, soltar más de un archivo los rechaza todos con `reason` `'count'` y se mantiene la selección anterior. La zona no tiene rol ni recibe el foco, y su texto está oculto para los lectores de pantalla: el botón sigue siendo el control para teclado y lectores. Con `disabled`, ignora lo que se suelta.

```tsx
<FileInput
  label="Adjuntos"
  accept="image/*"
  multiple
  dropzone
  dropLabel="Suelta las imágenes aquí"
  onReject={(files, reason) =>
    setError(reason === 'count' ? 'Sube un solo archivo.' : 'Solo imágenes.')
  }
/>
```

### ImageUploader — Uso y Props

**Desde 0.12.**

- **Exports:** `ImageUploader`; tipos `ImageUploaderProps`, `ImageUploaderItem`, `ImageUploaderLabels` y `ImageUploaderLabelProps`.
- **Props principales:**
  - `value: ImageUploaderItem[]` y `onValueChange: (value) => void` — obligatorios: el componente es solo controlado. Un ítem es `{ kind: 'file', id, file }` (elegido en esta sesión) o `{ kind: 'remote', id, src, alt? }` (ya subido, como las fotos que trae un registro al editarlo). El componente crea el `id` de las fotos nuevas.
  - `label` o `aria-label` — uno de los dos, lo exigen los tipos. Nombran el grupo (`role="group"`).
  - `accept?: string` (default `'image/*'`) — se vuelve a comprobar en cada archivo, con las mismas reglas que `FileInput`.
  - `max?: number` — máximo de fotos. Muestra el conteo ("3 of 10") y, al llegar, deshabilita el botón de agregar.
  - `onReject?: (files: File[], reason: 'type' | 'count') => void` — los archivos no agregados: `'type'` si no pasan `accept`, `'count'` si superan `max`.
  - `error?: string` y `helperText?: string` — como en `Input`: el error reemplaza la ayuda.
  - `disabled?: boolean` — deshabilita todos los botones e ignora lo que se suelta.
  - `labels?: Partial<ImageUploaderLabels>` — textos, mezclados con los default en inglés: `add`, `drop`, `cover`, `image(position, cover)`, `remove(image)`, `moveBefore(image)`, `moveAfter(image)`, `count(count, max)`, `removed(name)` y `moved(name, position, total)`. `image` arma el nombre de cada foto (default `'image 2'`, o `'image 1 (cover)'` para la portada) y los botones lo reciben, así que se traducen frases completas.
  - `id?: string` (del botón de agregar), `className?: string` (en la raíz) y `ref` (la raíz).

Muestra una grilla de miniaturas. La primera foto es la portada: lleva un badge visible y "cover" en el nombre de sus botones. Cada foto tiene botones para quitarla y para moverla antes o después, todos de 44px; el de mover no aparece en el extremo correspondiente. El `alt` de cada miniatura es el nombre del archivo sin la extensión, o el `alt` de la foto remota (sin él, el nombre de la foto, como `'image 2'`). Agregar suma fotos, no reemplaza las que ya hay. Toda la galería es una zona para soltar archivos, con `data-dragging` mientras se arrastran encima.

**Comportamiento no obvio:**

- **No envía archivos con el formulario.** El `input` nativo no tiene `name` y se vacía tras cada elección. Subir los archivos (los ítems `'file'`) es tarea de la app, por ejemplo al enviar el formulario.
- **Ciclo de las object URLs.** Las miniaturas de los ítems `'file'` usan `URL.createObjectURL`. Cada URL se revoca cuando su foto sale de `value` o cambia de archivo, y todas al desmontar. También funciona en `StrictMode`. No reutilices el `src` de una miniatura fuera del componente: puede revocarse en cualquier momento.
- **El foco no se pierde.** Al mover, el foco sigue en el mismo botón de la foto movida, o en el otro botón de mover si en el extremo ese desaparece. Al quitar, pasa a la siguiente foto, a la anterior o al botón de agregar. Mover y quitar se anuncian con [`announce()`](#announce--uso-y-opciones).
- **Galería llena.** Al llegar a `max`, el botón de agregar queda con `aria-disabled` pero sigue recibiendo el foco. Lo que se suelte va a `onReject` con `'count'`.

```tsx
const [fotos, setFotos] = useState<ImageUploaderItem[]>(
  registro.fotos.map((foto) => ({ kind: 'remote', id: foto.id, src: foto.url, alt: foto.alt })),
);

<ImageUploader
  label="Fotos"
  value={fotos}
  onValueChange={setFotos}
  max={10}
  onReject={(files, reason) => setError(reason === 'count' ? 'Máximo 10 fotos.' : 'Solo imágenes.')}
  labels={{ add: 'Agregar fotos', cover: 'Portada' }}
/>;
```

### Textarea — Uso y Props

- **Exports:** `Textarea`.
- **Props principales:**
  - `label?: string` — etiqueta accesible asociada al `textarea`.
  - `variant?: 'default' | 'error'` — controla la apariencia visual (implementado en `textareaVariants.ts`).
  - `error?: string` — mensaje de error; activa la variante visual `error` y `aria-invalid`.
  - `helperText?: string` — texto de ayuda descriptivo (vinculado mediante `aria-describedby`).
  - `className?: string` — clases Tailwind adicionales para ajustar tamaño/espaciado. El texto mide 16px _(desde 0.13)_; achicarlo por `className` vuelve a provocar el zoom de iOS al enfocar.
  - Acepta `React.TextareaHTMLAttributes<HTMLTextAreaElement>` y `VariantProps<typeof textareaVariants>`.

Descripción: textarea estilizada con `class-variance-authority` (`textareaVariants`) que aplica `min-h-[80px]`, bordes, padding y estados (`error`, `disabled`). Se usa para input multilinea en formularios y admite `rows`, `placeholder`, y otras props estándar de `textarea`.

Uso (ejemplos):

```tsx
// 1. Default
<Textarea label="comentario" placeholder="Escribe tu comentario..." />

// 2. Con error (visual y aria-invalid)
<Textarea label="comentario" error placeholder="Este campo es obligatorio" />

// 3. Controlado
const [value, setValue] = useState('');
<Textarea label="comentario" value={value} onChange={(e) => setValue(e.target.value)} />

// 4. Personalizar filas y tamaño
<Textarea label="comentario" rows={6} className="min-h-40" />

// 5. Deshabilitado
<Textarea label="comentario" disabled value="No editable" />
```

### Select — Uso y Props

- **Exports:** `Select`, `SelectGroup`, `SelectValue`, `SelectTrigger`, `SelectContent`, `SelectLabel`, `SelectItem`, `SelectSeparator`, `SelectScrollUpButton`, `SelectScrollDownButton`; tipo `SelectTriggerProps` _(desde 0.12)_.
- **Props y comportamiento clave:**
  - `Select` (root): `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void` — API para controlado/no-controlado.
  - `SelectTrigger`: `className?: string`, `asChild?: boolean` — dispara el panel y puede renderizar elementos existentes como trigger.
    - `size?: 'sm' | 'md' | 'lg'` _(desde 0.12)_ (default `'md'`) — 32 / 44 / 48px, la escala de `Input` y `Button`, para alinearlos en una misma fila (ver la nota de alineación en la sección de `Button`). El texto mide 16px en los tres tamaños, como en `Input` _(desde 0.13)_. `sm` es un tamaño compacto, por debajo del objetivo táctil de 44px y sin área táctil extendida, igual que en `Input`.
    - Estado de error _(desde 0.12)_: con `aria-invalid="true"`, el trigger toma solo el borde, el texto y el anillo de foco de error. Es CSS (`aria-[invalid=true]:`), así que alcanza con pasar el atributo.
  - `SelectContent`: `position?: 'popper'` (usa `popper` por defecto en la implementación), `className?: string` — controla el panel desplegable (animaciones, tamaño mínimo).
  - `SelectItem`: `value: string`, `disabled?: boolean`, `className?: string` — representa una opción; usa `ItemIndicator` (check) cuando está seleccionada.
  - `SelectGroup` y `SelectLabel`: para agrupar opciones y mostrar labels de grupo.
  - `SelectSeparator`: separador entre grupos/opciones.

La implementación usa `@radix-ui/react-select` y aplica estilos/accessibilidad por defecto (foco, roles, ARIA). `SelectTrigger` renderiza el valor actual via `SelectValue`.

Para un campo de formulario con etiqueta, error, texto de ayuda y `size`, usa [`SelectField`](#selectfield--uso-y-props).

Uso (ejemplo mínimo):

```tsx
<Select defaultValue="apple" onValueChange={(v) => console.log(v)}>
  <SelectTrigger className="w-56">
    <SelectValue placeholder="Selecciona una fruta" />
  </SelectTrigger>

  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
    <SelectItem value="orange">Orange</SelectItem>
  </SelectContent>
</Select>
```

Uso con grupos:

```tsx
<Select>
  <SelectTrigger className="w-56">
    <SelectValue placeholder="Selecciona..." />
  </SelectTrigger>
  <SelectContent>
    <SelectLabel>Fruits</SelectLabel>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectSeparator />
    <SelectLabel>Vegetables</SelectLabel>
    <SelectItem value="carrot">Carrot</SelectItem>
  </SelectContent>
</Select>
```

Notas:

- Para listas largas, `SelectScrollUpButton`/`SelectScrollDownButton` mejoran la experiencia; `SelectContent` calcula un ancho mínimo basado en el trigger.
- Usa `asChild` en `SelectTrigger` para renderizar un `Button` o `Input` preservando estilos del trigger.

### SelectField — Uso y Props

**Desde 0.11.**

`Select` listo como campo de formulario: trae el disparador, la etiqueta y el mensaje de error o de ayuda, con el mismo aspecto y el mismo enlace ARIA que `Input`. Los hijos son los `SelectItem`. La composición con `Select` y `SelectTrigger` sigue disponible y no cambia.

- **Exports:** `SelectField`; tipos `SelectFieldProps`, `SelectFieldLabelProps`.
- **Props principales:**
  - `label: string` **o** `aria-label: string` — uno de los dos, no ambos (lo exigen los tipos). `label` dibuja la etiqueta visible; `aria-label` nombra el campo sin etiqueta visible.
  - `children: React.ReactNode` (requerido) — los `SelectItem`, y `SelectGroup`, `SelectLabel` o `SelectSeparator` si hacen falta.
  - `error?: string` — marca el campo como inválido (`aria-invalid`) y enlaza el mensaje con `aria-describedby`. Reemplaza a `helperText`.
  - `helperText?: string` — texto de ayuda, también enlazado con `aria-describedby`.
  - `size?: 'sm' | 'md' | 'lg'` (32 / 44 / 48px, la escala de `Input`; default `'md'`). Se pasa a [`size` de `SelectTrigger`](#select--uso-y-props). `sm` es un tamaño compacto, por debajo del objetivo táctil de 44px y sin área táctil extendida, igual que en `Input`.
  - `placeholder?: string` — texto del disparador sin valor.
  - `value?`, `defaultValue?`, `onValueChange?`, `disabled?`, `name?`, `required?` y el resto de las props de `Select` pasan directo.
  - `id?: string` — id del disparador; sin él se genera uno.
  - `className?: string` — en el contenedor raíz (etiqueta + disparador + mensaje).

**Comportamiento no obvio:**

- El `ref` llega al disparador (`HTMLButtonElement`).
- Un clic en la etiqueta enfoca el disparador. Radix además abre la lista, salvo que el último puntero usado sobre el disparador haya sido un mouse.
- `name` solo tiene efecto dentro de un `<form>`: ahí Radix agrega el `<select>` nativo que envía el valor.

```tsx
<SelectField
  label="País"
  placeholder="Elige un país"
  value={country}
  onValueChange={setCountry}
  error={countryError}
  helperText="Define la moneda de la factura."
>
  <SelectItem value="ar">Argentina</SelectItem>
  <SelectItem value="mx">México</SelectItem>
</SelectField>
```

### Switch — Uso y Props

- **Exports:** `Switch`.
- **Props principales:**
  - `checked?: boolean` — estado controlado.
  - `defaultChecked?: boolean` — estado inicial (no controlado).
  - `onCheckedChange?: (checked: boolean) => void` — callback al cambiar el estado.
  - `disabled?: boolean` — deshabilita la interacción.
  - `className?: string` — clases Tailwind adicionales para ajustar tamaño/colores.
  - Acepta `React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>` (props de `@radix-ui/react-switch`).

Descripción: toggle binario construido sobre `@radix-ui/react-switch`. Proporciona estilos y animaciones por defecto (`data-[state=checked]`/`data-[state=unchecked]`), soporte para `disabled` y permite personalizar tamaño y apariencia mediante `className`.

Uso (ejemplos):

```tsx
// 1. No controlado
<Switch defaultChecked />

// 2. Controlado
const [on, setOn] = useState(false);
<Switch checked={on} onCheckedChange={setOn} />

// 3. Con label
<label className="flex items-center gap-2">
  <Switch />
  <span>Recibir notificaciones</span>
</label>

// 4. Deshabilitado
<Switch disabled />

// 5. Personalizar tamaño/estilo
<Switch className="h-8 w-14" />
```

Nota: para accesibilidad, envuelve el `Switch` en un `label` o provee `aria-label` cuando no haya texto visible. Usa `onCheckedChange` para integrar con formularios controlados.

### SwitchField — Uso y Props

**Desde 0.10.**

- **Exports:** `SwitchField`.
- **Props principales:**
  - `label: React.ReactNode` — obligatorio; da el nombre accesible del control.
  - `description?: React.ReactNode` — segunda línea, enlazada con `aria-describedby`.
  - Acepta los props de `Switch` (`checked`, `onCheckedChange`, `disabled`, `name`…), salvo `children` y `asChild`. Van al control, igual que `id` y `ref`.
  - `className?: string` — se aplica a la fila, no al control.

Texto a la izquierda y control a la derecha, en una fila de al menos 48px que responde completa al toque. El control sigue siendo un `switch` real. Con `disabled` se atenúa el `label`, pero no la `description`: es el lugar para explicar el motivo.

```tsx
<SwitchField
  label="Notificaciones"
  description="Avisos de pedidos y entregas"
  checked={enabled}
  onCheckedChange={setEnabled}
/>

<SwitchField label="Modo oscuro" description="No disponible en tu plan" disabled />
```

### Calendar — Uso y Props

- **Exports:** `Calendar`.
- **Props principales:** `CalendarProps` soporta todos los props reales de `DayPicker` (`@daypicker/react`): `mode: 'single' | 'multiple' | 'range'`, `selected`, `onSelect`, `showOutsideDays?: boolean` (default `true`), `labels`, etc. Además:
  - `size?: 'sm' | 'md' | 'lg'` (default `'sm'`) _(desde 0.10)_ — días de 36 / 44 / 56px; los encabezados de la semana lo siguen. Con el padding, la grilla ocupa 276 / 332 / 416px de ancho: `md` y `lg` son para contenedores anchos, porque no caben en 320px y el calendario no se adapta solo.
  - `renderDayContent?: (date: Date, modifiers: Modifiers) => React.ReactNode` _(desde 0.10)_ — contenido bajo el número, dentro del botón del día. Pensado para `lg`, y para contenido breve y no interactivo: lo que no quepa se recorta.

**Comportamiento no obvio:** `Calendar` es un wrapper de estilos sobre `@daypicker/react`, no una calendarización propia del DS. Por defecto usa versiones propias de `Chevron`, `PreviousMonthButton`, `NextMonthButton` y `DayButton`, con `buttonVariants` del DS (mismos estilos que `Button`). La prop `components` se mezcla con ellas clave por clave, igual que `classNames`: lo que pases gana y el resto sigue siendo del DS. Por ejemplo, con un `DayButton` propio, las flechas conservan su estilo y su área táctil. El estilo visual de cada día sale de los `modifiers` que provee DayPicker, no de una prop propia: `today` (borde + texto `primary` si no está seleccionado), `outside` (opacidad reducida), `disabled` (`pointer-events-none`), `range_middle` (fondo `primary/10`), `selected`/`range_start`/`range_end` (fondo `primary` sólido).

**Área táctil:** las flechas de navegación miden 28x28px, pero responden en 44x44px gracias a un `::after`, sin cambiar su aspecto ni su foco. Los días no se extienden, porque son una grilla contigua en la que un área mayor pisaría el día vecino. Con el default quedan en 36px, porque 44px no cabe en 320px de ancho; `size="md"` y `size="lg"` sí llegan a 44px en contenedores anchos. `DatePicker` usa el default y hereda todo esto. La extensión de las flechas cabe en el `p-3` de la raíz: si reduces ese padding con `className`, evita un `overflow` en un ancestro que la recorte.

Uso (ejemplo, extraído de `Calendar.stories.tsx`):

```tsx
<Calendar mode="single" selected={date} onSelect={setDate} />
```

**Equivalente textual del contenido:** el nombre del botón del día sale de `labels.labelDayButton`, de DayPicker, así que lo que dibuja `renderDayContent` no llega a las tecnologías de asistencia por sí solo. Si el contenido informa algo, repítelo ahí. Tu función reemplaza a la de DayPicker, que agrega "hoy" y "seleccionado": usa `modifiers` para conservarlos.

```tsx
<Calendar
  mode="single"
  size="lg"
  selected={date}
  onSelect={setDate}
  renderDayContent={(day) => (reservas(day) ? `${reservas(day)} res.` : null)}
  labels={{
    labelDayButton: (day, modifiers) =>
      [
        day.toLocaleDateString('es', { dateStyle: 'full' }),
        reservas(day) && `${reservas(day)} reservas`,
        modifiers.selected && 'seleccionado',
      ]
        .filter(Boolean)
        .join(', '),
  }}
/>
```

Con un `DayButton` propio en `components`, tu botón reemplaza al del DS: `renderDayContent` no se aplica y `size` solo afecta a los encabezados de la semana. Para que las flechas del teclado funcionen, tu botón debe enfocarse cuando `modifiers.focused` sea verdadero.

### DatePicker — Uso y Props

- **Exports:** `DatePicker`.
- **Props principales:**
  - `date?: Date` — fecha seleccionada.
  - `onDateChange?: (date: Date | undefined) => void`.
  - `minDate?: Date` y `maxDate?: Date` _(desde 0.14)_ — los días antes de `minDate` y después de `maxDate` quedan deshabilitados; los dos límites se pueden elegir. Ver el comportamiento abajo.
  - `placeholder?: string` (default `'Pick a date'`).
  - `dialogLabel?: string` (default `'Choose date'`) _(desde 0.5)_ — nombre accesible del popover.
  - `locale?: Locale` (de `date-fns`) _(desde 0.5)_ — se aplica a la fecha del disparador y al calendario. Con un locale de `date-fns` las etiquetas de navegación del calendario quedan en inglés; con los locales que exporta el DS desde el subpath `/locale` (`import { es } from '@abelardo-salazar/core-ui-design-system/locale'`) también se traducen. Ese subpath reexporta los locales de DayPicker (los de `date-fns` con las etiquetas traducidas), es server-safe y solo empaqueta los locales que se importan. No importar desde `@daypicker/react`: es dependencia del DS, no de la app (con pnpm no se resuelve).
  - `disabled?: boolean`.
  - `className?: string` — se aplica al `Button` trigger. Su texto mide 16px, como el de los demás campos, en lugar de los 14px de `Button` _(desde 0.13)_.
  - `label?: string` _(desde 0.12)_ — nombre visible del campo. Nombra el disparador junto con su texto, así que se lee la etiqueta y la fecha elegida.
  - `error?: string` _(desde 0.12)_ — mensaje de error, con el mismo aspecto y los mismos atributos que en `SelectField`: `aria-invalid` y `aria-describedby` en el disparador. Reemplaza a `helperText`.
  - `helperText?: string` _(desde 0.12)_ — texto de ayuda, enlazado con `aria-describedby`.

**Campo:** sin `label`, `error` ni `helperText`, el disparador se ve como antes y su nombre accesible es su texto; queda dentro de un envoltorio con `display: contents`, que no participa del layout. Con alguna de ellas, ese envoltorio pasa a ser el campo (etiqueta, disparador y mensaje). Como el envoltorio está siempre, el disparador no se vuelve a montar al aparecer un error y no pierde el foco. La etiqueta es un `<span>` enlazado con `aria-labelledby`, no un `<label>`: hacer clic en ella no abre el calendario.

**Comportamiento no obvio:** `DatePicker` es **100% controlado, sin estado interno propio** — compone `Popover` + `Button` (trigger) + `Calendar` (`mode="single"`) tal cual ya existen en el DS, no una API monolítica aparte. El consumidor maneja `date`/`onDateChange` desde afuera, igual que lo haría en una app real. Formatea la fecha visible con `date-fns` (`format(date, 'PPP', { locale })`). El calendario abre en el mes de `date` (sin `date`, en el mes actual) y la navegación sigue libre. Para el `locale`, ver [Locales](#locales--subpath-locale): no se puede pasar desde un Server Component.

**Comportamiento no obvio de `minDate` y `maxDate`** _(desde 0.14)_:

- **Los límites son inclusivos.** El día de `minDate` y el de `maxDate` se pueden elegir.
- **La comparación es por día, en la zona horaria local.** La hora de `minDate` o `maxDate` no importa: un `minDate` a las 23:59 deja ese día habilitado.
- **Una `date` fuera de rango no se corrige.** El disparador la muestra, el calendario la marca como seleccionada (y deshabilitada) y `onDateChange` no se llama. Marcarla como inválida le toca al consumidor, con `error`.
- **Mes en que abre el calendario.** Con `date`, el de `date`, aunque esté fuera de rango. Sin `date`, el mes actual, acotado al rango: si hoy es anterior a `minDate`, abre en el mes de `minDate`; si es posterior a `maxDate`, en el de `maxDate`. `DateRangePicker` sigue la misma regla _(desde 0.14)_.
- **Teclado.** Las flechas no se detienen en un día deshabilitado: en el borde del rango, el foco se queda en el último día habilitado. La navegación entre meses sigue libre.
- **`minDate` posterior a `maxDate`:** el comportamiento no está definido. No se valida ni lanza un error; pasar límites coherentes le toca al consumidor.

```tsx
// "Arma tu viaje": salida desde mañana.
const tomorrow = addDays(new Date(), 1); // trae la hora actual: no hace falta startOfDay
const [departure, setDeparture] = useState<Date>();

<DatePicker
  label="Fecha de salida"
  minDate={tomorrow}
  date={departure}
  onDateChange={setDeparture}
  error={
    departure && isBefore(departure, startOfDay(tomorrow))
      ? 'Elige una fecha desde mañana'
      : undefined
  }
/>;
```

Uso (ejemplo, extraído de `DatePicker.stories.tsx`):

```tsx
function ControlledDatePicker() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  return <DatePicker date={date} onDateChange={setDate} />;
}

<DatePicker
  label="Fecha de entrega"
  helperText="De lunes a sábado"
  error={error}
  date={date}
  onDateChange={setDate}
/>;
```

### DateRangePicker — Uso y Props

**Desde 0.12.**

- **Exports:** `DateRangePicker`; tipos `DateRangePickerProps` y `DateRange` (`{ from: Date | undefined; to?: Date | undefined }`, el de DayPicker, re-exportado para no importar `@daypicker/react`).
- **Props principales:**
  - `range?: DateRange` — rango elegido.
  - `onRangeChange?: (range: DateRange) => void` — recibe solo rangos completos, con `from` y `to`.
  - `minDate?: Date` y `maxDate?: Date` — los días antes de `minDate` y después de `maxDate` quedan deshabilitados.
  - `placeholder?: string` (default `'Pick dates'`) y `dialogLabel?: string` (default `'Choose dates'`) — texto del disparador sin rango y nombre accesible del popover.
  - `locale?: Locale` (de `date-fns`) — como en [DatePicker](#datepicker--uso-y-props): se aplica a las dos fechas del disparador y al calendario.
  - `label?`, `error?` y `helperText?` — el mismo campo que `DatePicker`.
  - `disabled?: boolean` y `className?: string` (se aplica al disparador, con texto de 16px como en `DatePicker` _(desde 0.13)_).

Componente aparte de `DatePicker`, así los tipos de los dos siguen simples. Es controlado, sin estado propio del rango: compone `Popover`, `Button` y `Calendar` en `mode="range"`. El disparador muestra las dos fechas con el formato corto del locale (`Jan 12, 2026 – Jan 15, 2026`).

**Comportamiento no obvio:**

- **Cada apertura empieza un rango nuevo.** El primer día elegido es el inicio y el segundo, el fin; el popover se cierra al completar el rango. Si el segundo día es anterior al primero, pasa a ser el inicio (`to` nunca es anterior a `from`). Elegir el mismo día dos veces da un rango de un día.
- **Cerrar a mitad de camino conserva el rango anterior.** Si se cierra el popover después de elegir solo el inicio, `onRangeChange` no se llama.
- **Mes en que abre el calendario** _(desde 0.14)_. Con `range`, el de `range.from`, aunque esté fuera de rango. Sin `range`, el mes actual, acotado a los límites: si hoy es anterior a `minDate`, abre en el mes de `minDate`; si es posterior a `maxDate`, en el de `maxDate`. Es la misma regla que `DatePicker`. Antes abría siempre en el mes de `minDate`, aunque fuera de hace años.
- **`minDate` posterior a `maxDate`:** el comportamiento no está definido. No se valida ni lanza un error; pasar límites coherentes le toca al consumidor.

```tsx
const [rango, setRango] = useState<DateRange>();

<DateRangePicker
  label="Fechas del viaje"
  range={rango}
  onRangeChange={setRango}
  minDate={new Date()}
  locale={es}
  placeholder="Elegir fechas"
/>;
```

### Locales — subpath `/locale`

**Desde 0.5.**

- **Import:** `@abelardo-salazar/core-ui-design-system/locale`.
- **Exports:** los locales de DayPicker (`es`, `enUS`, `ptBR`, `fr`, etc.: los de `date-fns`, con meses y etiquetas de navegación del calendario traducidos) y sus tipos (`DayPickerLocale`, `DayPickerLocaleLabels`, y los tipos de locale de `date-fns`, como `Locale`).
- **Dónde se usan:** en `locale` de `DatePicker` y de `Calendar`.

**Comportamiento no obvio:** el subpath son datos, sin `'use client'`, y solo se empaqueta el locale que se importa. Se puede importar desde un Server Component, pero un locale contiene funciones, así que **no se puede pasar como prop desde un Server Component a `DatePicker` o `Calendar`** (que son client components): React no serializa funciones. El error no aparece en `next build` sino al renderizar la página (`Functions cannot be passed directly to Client Components`). Importarlo en el componente cliente que renderiza el `DatePicker`. Con un locale de `date-fns` (en vez de este subpath), las etiquetas de navegación del calendario ("Go to the Next Month") quedan en inglés. No importar desde `@daypicker/react/locale`: es dependencia del DS, no de la app (con pnpm no se resuelve y su versión puede no coincidir).

```tsx
'use client';

import { useState } from 'react';
import { DatePicker } from '@abelardo-salazar/core-ui-design-system';
import { es } from '@abelardo-salazar/core-ui-design-system/locale';

export function BookingDate() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  return (
    <DatePicker
      date={date}
      onDateChange={setDate}
      locale={es}
      placeholder="Elige una fecha"
      dialogLabel="Elegir fecha"
    />
  );
}
```

### Combobox — Uso y Props

**Desde 0.5.**

- **Exports:** `Combobox`; funciones `comboboxFilter` y `comboboxTextMatch` _(desde 0.11)_; tipos `ComboboxProps`, `ComboboxSingleProps`, `ComboboxMultipleProps`, `ComboboxLabelProps`, `ComboboxModeProps`, `ComboboxListVisibility`, `ComboboxOption`, `ComboboxCreateProps` _(desde 0.11)_. Requiere el peer `cmdk`.
- **Props principales:**
  - `options: ComboboxOption[]` (requerido). Cada opción lleva `value: string`, `label: string` y `disabled?: boolean`, además de:
    - `description?: string` _(desde 0.10)_ — segunda línea bajo el `label`; sobre todo, explica por qué una opción está deshabilitada. Forma parte del nombre accesible de la opción y, en una opción deshabilitada, no se atenúa. El filtro por defecto no la busca, y el valor elegido y el `Chip` muestran solo el `label`.
    - `group?: string` _(desde 0.10)_ — encabezado del grupo. Cada grupo aparece donde está su primera opción, con todas las suyas aunque no sean contiguas en `options`. Las opciones sin `group` van fuera de grupos, en su lugar. Un grupo sin resultados del filtro desaparece.
  - `label: string` **o** `aria-label: string` — uno de los dos, no ambos (lo exigen los tipos). `label` dibuja la etiqueta visible, con el estilo de la de `Input`; `aria-label` nombra el campo sin etiqueta visible.
  - `multiple?: boolean` — sin `multiple`: `value?`/`defaultValue?: string` (`''` sin valor) y `onValueChange?: (value: string) => void`. Con `multiple`: `string[]` y `(value: string[]) => void`.
  - `mode?: 'popover' | 'inline'` (default `'popover'`).
  - `listVisibility?: 'always' | 'focus' | 'query'` _(desde 0.7)_ — solo con `mode="inline"` (con `'popover'` no compila). Cuándo se ve la lista; default `'always'`:

    | Valor      | La lista se ve                         | Al elegir (múltiple)                      | Escape                                              |
    | ---------- | -------------------------------------- | ----------------------------------------- | --------------------------------------------------- |
    | `'always'` | Siempre                                | El texto se conserva                      | Sin efecto en la lista (cierra el `Sheet`/`Dialog`) |
    | `'focus'`  | Mientras el buscador tiene el foco     | Se vacía el texto; la lista sigue visible | Oculta la lista; el siguiente cierra el contenedor  |
    | `'query'`  | Con foco y texto (sin contar espacios) | Se vacía el texto; la lista se oculta     | Oculta la lista; el siguiente cierra el contenedor  |

    Con `'focus'` y `'query'`, el valor de modo único también se muestra como `Chip` (con la lista oculta no se vería de otra forma); su ✕ vacía el valor.

  - `filter?: (option: ComboboxOption, query: string) => boolean` _(desde 0.11)_ — decide qué opciones muestra la búsqueda; default `comboboxFilter`. `query` llega recortada y sin normalizar, y no se llama con el buscador vacío (se muestran todas). Para comparar texto igual que el default, `comboboxTextMatch(text, query)`: `true` si `query` aparece en `text` sin distinguir mayúsculas ni acentos. `comboboxFilter(option, query)` es `comboboxTextMatch(option.label, query)`. Ninguna de las dos depende de `'use client'`.
  - `onCreate?: (text: string) => void` _(desde 0.11)_ — ofrece la opción "crear" al final de la lista. Recibe el texto recortado y **no cambia el valor**: el consumidor agrega la opción a `options` y la selecciona con `value`. Por eso, con `onCreate` los tipos exigen `value` y `onValueChange` y no admiten `defaultValue`.
  - `createLabel?: (text: string) => string` _(desde 0.11)_ — texto y nombre accesible de la opción "crear"; default `` (text) => `Create "${text}"` ``. Solo con `onCreate`.
  - `size?: 'sm' | 'md' | 'lg'` (32 / 44 / 48px, la escala de `Input` y `Select`; default `'md'`). El texto del disparador y del campo de búsqueda mide 16px en los tres _(desde 0.13)_; las opciones de la lista siguen el tamaño.
  - `disabled?: boolean` — deshabilita el disparador, el buscador y los Chips.
  - `id?: string` — id del botón (en `mode="inline"`, del contenedor). No se usa para etiquetar: usar `label`.
  - Textos, en inglés por defecto: `placeholder` (`'Select...'`), `searchPlaceholder` (`'Search...'`), `emptyLabel` (`'No results.'`), `removeLabel: (label: string) => string` (default `` (label) => `Remove ${label}` ``).
  - `className?: string` — en el contenedor raíz (etiqueta + campo).

**Comportamiento no obvio:**

- **Popover:** un disparador con el estilo de `Select` abre el buscador y la lista. En modo único, elegir cierra el popover y devuelve el foco al disparador (elegir la opción actual no la deselecciona). En múltiple, el popover queda abierto. Escape cierra y devuelve el foco. Un clic en la etiqueta abre el popover.
- **En línea:** buscador y lista en el flujo del formulario, sin disparador; un clic en la etiqueta enfoca el buscador. **Dentro de un `Sheet` o `Dialog`, usar `mode="inline"`** (no se impone por código). Para un `Sheet` inferior, `listVisibility="query"` evita una lista larga siempre abierta y el scroll anidado dentro de `SheetBody`.
- **Lista condicionada (`'focus'`/`'query'`):**
  - `aria-expanded` del buscador refleja si la lista se ve. En el HTML del servidor queda en `true` hasta hidratar (cmdk lo fija así).
  - Al perder el foco, la lista se oculta; el texto se conserva. Elegir con el puntero no saca el foco del buscador, así que el clic no se pierde por el blur. Quitar un Chip con el ✕ sí lo saca y lo devuelve al buscador después.
  - Con la lista oculta no hay opciones montadas: Enter y las flechas no eligen ni resaltan nada, y el mensaje `emptyLabel` no aparece. Con `'query'`, las flechas no abren la lista: hay que escribir.
  - **Escape dentro de `Sheet`/`Dialog`:** con la lista visible, el primer Escape la oculta sin cerrar el contenedor; con la lista oculta, Escape cierra el contenedor como siempre. No requiere nada del consumidor: el Combobox previene el Escape antes de que llegue a Radix. Un `onEscapeKeyDown` propio en `SheetContent`/`DialogContent` se sigue llamando, con `event.defaultPrevented === true` en ese primer Escape. Un contenedor que no sea de Radix y escuche Escape en `window` en captura, registrado antes, lo vería primero.
- **Múltiple:** las opciones elegidas se muestran como `Chip` con ✕, fuera del botón (en línea, encima del buscador). Al quitar uno, el foco pasa al Chip siguiente o, si no hay, al botón (al buscador en línea). Los Chips siguen el `size` del Combobox; medido en navegador real, el campo del popover con un Chip mide 32 / 44 / 53px (`lg` supera los 48 de `Input`: el Chip `lg` mide 44) y crece al pasar a varias líneas.
- **Filtro:** por defecto busca solo en `label`, ni en `description` ni en `group`. Encuentra el texto en cualquier parte de la etiqueta, sin distinguir mayúsculas ni acentos ("mexico" encuentra "México"), y conserva el orden de `options`. Para buscar en otros campos, pasar un `filter` que combine `comboboxTextMatch` sobre ellos. Los grupos se arman después de filtrar: una opción encontrada por su `group` o su `description` aparece bajo su grupo. El filtro no tolera errores de tipeo ni reordena los resultados, tampoco con `filter`: quedan fuera por decisión.

  ```tsx
  const filter = (option: ComboboxOption, query: string) =>
    [option.label, option.group, option.description].some(
      (text) => text !== undefined && comboboxTextMatch(text, query),
    );
  ```

- **Accesibilidad:** el disparador anuncia la etiqueta y el valor actual ("País, México"); el popover, el buscador y la lista toman el nombre de la etiqueta. La asociación ya viene en el HTML del servidor y sigue los cambios de `label`. Las opciones elegidas llevan `aria-checked="true"`; `aria-selected` marca la opción resaltada con el teclado.
- **Crear (`onCreate`):** la opción aparece al final, fuera de los grupos, solo si el texto recortado no está vacío y no coincide con el `label` de ninguna opción, sin distinguir mayúsculas ni acentos ("peru" no ofrece crear si existe "Perú"). Es una igualdad, no una búsqueda parcial: "Per" sí la ofrece. Se compara contra todas las `options`, incluidas las deshabilitadas, no solo contra las que deja pasar `filter`. Se navega con las flechas y se elige con Enter o con el puntero, como las demás. Mientras aparece no se muestra `emptyLabel`. Al elegirla, el buscador queda como al elegir una opción: en el popover de modo único se cierra; con `'focus'`/`'query'` se vacía el texto; con `'always'` el texto se conserva, y cuando el consumidor agrega la opción esta aparece marcada y "crear" desaparece. Con `listVisibility="query"` aparece junto con la lista, nunca antes. Si la creación es asíncrona, el consumidor decide qué mostrar mientras tanto: el Combobox no tiene estado de carga.
- Fuera de esta versión: búsqueda asíncrona y estado de carga.

```tsx
import { useState } from 'react';
import { Combobox, type ComboboxOption } from '@abelardo-salazar/core-ui-design-system';

const countries: ComboboxOption[] = [
  { value: 'ar', label: 'Argentina' },
  { value: 'mx', label: 'México' },
  { value: 'pe', label: 'Perú', disabled: true },
];

export function CountryField() {
  const [country, setCountry] = useState('');
  return <Combobox label="País" options={countries} value={country} onValueChange={setCountry} />;
}

export function CountriesFilter() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <Combobox
      aria-label="Países"
      multiple
      mode="inline"
      options={countries}
      value={selected}
      onValueChange={setSelected}
      placeholder="Elige..."
      searchPlaceholder="Buscar..."
      emptyLabel="Sin resultados."
      removeLabel={(label) => `Quitar ${label}`}
    />
  );
}
```

### QuantityStepper — Uso y Props

**Desde 0.4.**

- **Exports:** `QuantityStepper`; tipo `QuantityStepperProps`.
- **Props principales:**
  - `value?: number`, `defaultValue?: number` (default: `min` si es finito, si no `0`), `onChange?: (value: number) => void` — controlado o no controlado. `onChange` recibe un número, no un evento.
  - `min?: number`, `max?: number` (sin límite por defecto), `step?: number` (default `1`).
  - `disabled?: boolean`.
  - `decrementLabel?: string` (default `'Decrease quantity'`), `incrementLabel?: string` (default `'Increase quantity'`) _(desde 0.5)_ — nombres accesibles de los botones − y +.
  - `aria-label?: string` (default `'Quantity'`) — nombre accesible del campo numérico.
  - `className?: string` — en el contenedor (`role="group"`); el resto de los atributos de `<input>` van al campo.

**Comportamiento no obvio:** los botones − y + se deshabilitan de verdad (no solo ignoran el clic) cuando el siguiente paso saldría de `min`/`max`. Lo que se escribe en el campo se recorta a `[min, max]`; el campo puede quedar vacío mientras se edita y, al perder el foco vacío, vuelve a `0` recortado al rango. Botones y campo miden 44px, alineados con `Button` e `Input` `md`.

```tsx
import { useState } from 'react';
import { QuantityStepper } from '@abelardo-salazar/core-ui-design-system';

export function CartQuantity() {
  const [quantity, setQuantity] = useState(1);
  return (
    <QuantityStepper
      value={quantity}
      onChange={setQuantity}
      min={1}
      max={10}
      aria-label="Cantidad"
      decrementLabel="Quitar uno"
      incrementLabel="Agregar uno"
    />
  );
}
```

### 📢 Feedback (Notificaciones)

| Componente     | Descripción                              | Props clave                                                                                                                        |
| :------------- | :--------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| `Toast`        | Notificaciones no-modales (Sonner)       | Ver props de `<Toaster />` más abajo                                                                                               |
| `Progress`     | Barra de progreso lineal                 | `value`, `max?`, `variant?: 'primary'\|'success'\|'warning'\|'error'`, `className?`                                                |
| `ProgressRing` | Progreso circular (anillo SVG)           | `value`, `max?`, `variant?`, `size?`, `strokeWidth?`, `showValueLabel?`                                                            |
| `EmptyState`   | Estado vacío (sin datos, sin resultados) | `size?: 'sm'\|'md'`; **Subcomponentes:** `<EmptyStateIcon>`, `<EmptyStateTitle>`, `<EmptyStateDescription>`, `<EmptyStateActions>` |
| `Alert`        | Aviso inline persistente (no-modal)      | `variant?: 'info'\|'success'\|'warning'\|'error'`, `icon?`, `live?`; **Subcomponentes:** `<AlertTitle>`, `<AlertDescription>`      |

El sistema de Toast utiliza **Sonner**.

**Configuración Global:**
Props aceptadas por `<Toaster />`:

- `position`: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "top-center" | "bottom-center"
- `richColors`: boolean (Colores más vibrantes)
- `closeButton`: boolean
- `offset`, `mobileOffset`: distancia a los bordes de la ventana (ver [Toast — Uso y Props](#toast--uso-y-props))

**Métodos de Disparo:**

```ts
toast('Mensaje base');
toast.success('Operación exitosa');
toast.error('Hubo un error');
toast.info('Nueva actualización');
toast.warning('Ten cuidado');
```

---

### Toast — Uso y Props

- **Exports:** `Toast` (Toaster) y `toast` (helper para disparar toasts).
- **Props principales (Toaster / Sonner):**
  - `position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center'` (default `'bottom-right'`) — posición del contenedor.
  - `richColors?: boolean` — colores más vibrantes.
  - `closeButton?: boolean` — mostrar botón de cierre en cada toast.
  - `offset?: string | number | { top?, right?, bottom?, left? }` (default `24px` más el safe area de cada lado _(desde 0.13)_) — distancia a los bordes de la ventana en anchos mayores a 600px. Un número son píxeles y un string, cualquier longitud CSS. El valor suelto se aplica a los cuatro lados; en el objeto, cada lado omitido queda en `24px`, sin el safe area.
  - `mobileOffset?: string | number | { top?, right?, bottom?, left? }` (default `16px` más el safe area de cada lado _(desde 0.13)_) — igual que `offset`, para anchos de hasta 600px (un lado omitido queda en `16px`). No hereda de `offset`: si solo pasas `offset`, en móvil sigue el default.
  - Acepta `React.ComponentProps<typeof import('sonner').Toaster>` (props del `Toaster` de Sonner).

Descripción: envoltorio ligero sobre `sonner` que provee un `Toaster` con tema y clases por defecto y el helper `toast` para disparar notificaciones. El componente `Toast` debe renderizarse una sola vez (por ejemplo en el `App` o en el layout global) para que los toasts se muestren correctamente.

Uso (ejemplos):

```tsx
// 1. Renderizar el Toaster una sola vez (App.tsx o decorator de Storybook)
import { Toast } from '@abelardo-salazar/core-ui-design-system';

function App() {
  return (
    <>
      <Toast />
      <MainApp />
    </>
  );
}

// 2. Disparar toasts desde cualquier parte del código
import { toast } from '@abelardo-salazar/core-ui-design-system';

toast('Mensaje base');
toast.success('Operación exitosa', { description: 'Guardado correctamente' });
toast.error('Hubo un error al guardar');

// 3. Toast con acción
toast('Evento creado', {
  description: 'Domingo, 3 Dic, 09:00',
  action: {
    label: 'Undo',
    onClick: () => console.log('Undo'),
  },
});

// 4. App con barra inferior fija de 64px: el toast queda 16px por encima de ella
<Toast
  offset={{ bottom: 'calc(80px + env(safe-area-inset-bottom))' }}
  mobileOffset={{ bottom: 'calc(80px + env(safe-area-inset-bottom))' }}
/>;
```

En el ejemplo 4 hacen falta las dos props: solo con `offset`, el toast tapa la barra en anchos de hasta 600px. Usa la forma de objeto: con un valor suelto, `mobileOffset={80}` también se aplica a los lados y deja el toast en 215px de ancho en una pantalla de 375px, en lugar de 343px.

**Comportamiento no obvio:** los offsets por defecto suman el safe area _(desde 0.13)_ (`env(safe-area-inset-*)`) de cada lado, así que con `viewport-fit=cover` un toast arriba no queda bajo la muesca ni uno abajo sobre el indicador de inicio. Solo surte efecto si la app declara `viewport-fit=cover` (en Next.js: `export const viewport = { viewportFit: 'cover' }`); sin eso, `env()` vale 0 y la posición es la de Sonner. Pasar `offset` o `mobileOffset` reemplaza el default completo de esa prop: los lados que indiques llevan tu valor y los que omitas quedan en `24px` / `16px`, sin el safe area. Por eso un offset propio debería incluirlo también, con `calc()`, como en el ejemplo 4:

```tsx
<Toast position="top-center" mobileOffset={{ top: 'calc(8px + env(safe-area-inset-top))' }} />
```

Consejos:

- Renderiza `Toast` una sola vez cerca de la raíz de la app o en un decorator de Storybook (ver `Toast.stories.tsx`).
- Personaliza comportamiento visual/colores pasando las props del `Toaster` o ajustando las clases que el wrapper aplica.
- Los toasts son no-modales; no bloquean el foco y no deben usarse para contenido crítico que requiera confirmación inmediata.

### Progress — Uso y Props

- **Exports:** `Progress`.
- **Props principales:**
  - `value?: number` — valor actual.
  - `max?: number` (default `100`).
  - `variant?: 'primary' | 'success' | 'warning' | 'error'` (default `'primary'`) — ver `progressVariants.ts`.
  - `aria-label?: string` (default `'Progress'` si no se pasa — `role="progressbar"` exige nombre accesible).
  - `className?: string` y `React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>` (`@radix-ui/react-progress`).

Descripción: barra horizontal sobre `@radix-ui/react-progress`. El ancho del indicador se calcula como `translateX(-${100 - percentage}%)` a partir de `value`/`max`.

Uso (ejemplos, extraídos de `Progress.stories.tsx`):

```tsx
// 1. Default (variant primary)
<Progress value={50} />

// 2-4. Variantes de color
<Progress value={80} variant="success" />
<Progress value={60} variant="warning" />
<Progress value={30} variant="error" />

// 5. Vacío / 6. Completo
<Progress value={0} />
<Progress value={100} />
```

### ProgressRing — Uso y Props

- **Exports:** `ProgressRing`.
- **Props principales:**
  - `value: number` (requerido) — valor actual.
  - `max?: number` (default `100`).
  - `variant?: 'primary' | 'success' | 'warning' | 'error'` (default `'primary'`) — ver `progressRingVariants.ts`.
  - `size?: number` (default `64`) — diámetro del anillo en px.
  - `strokeWidth?: number` (default `6`).
  - `showValueLabel?: boolean` (default `false`) — opt-in: a tamaños chicos el porcentaje no cabe.
  - `aria-label?: string` (default `'Progress'`).
  - `className?: string` y `Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>`.

Descripción: SVG puro (dos `<circle>` — uno de fondo y otro de progreso animado vía `strokeDasharray`/`strokeDashoffset`), sin dependencia de Radix. `role="progressbar"` con `aria-valuenow`/`aria-valuemin`/`aria-valuemax`. El `value` se clampa entre `0` y `max` (un valor por encima de `max` no rompe el cálculo del arco).

Uso (ejemplos, extraídos de `ProgressRing.stories.tsx`):

```tsx
// 1. Default (sin label)
<ProgressRing value={50} />

// 2. Con label centrado (opt-in)
<ProgressRing value={72} showValueLabel />

// 3. Tamaño y grosor personalizados
<ProgressRing value={40} size={120} strokeWidth={10} showValueLabel />

// 4. Valor por encima del máximo (clamping a 100%)
<ProgressRing value={150} max={100} showValueLabel />
```

### Alert — Uso y Props

**Desde 0.4.**

- **Exports:** `Alert`, `AlertTitle`, `AlertDescription`.
- **Props principales:**
  - `variant?: 'info' | 'success' | 'warning' | 'error'` (default `'info'`) — ver `alertVariants.ts`.
  - `icon?: React.ReactNode` — reemplaza el ícono default de la variante (patrón compositivo, igual que `fallback` en `Image`).
  - `live?: 'assertive' | 'polite' | 'off'` _(desde 0.10)_ — cómo se anuncia: `assertive` → `role="alert"`, `polite` → `role="status"`, `off` → sin `role`. Si no se pasa, sale de `variant`.
  - `className?: string` y `React.HTMLAttributes<HTMLDivElement>`.

**Comportamiento no obvio (accesibilidad):** por defecto, el `role` del `Alert` se **deriva de `variant`**. `info`/`success` son "así está el estado" → `role="status"` (cortés: espera a que el lector de pantalla termine de leer lo que esté leyendo). `warning`/`error` son "algo salió mal" → `role="alert"` (asertivo: interrumpe al lector de pantalla). La prop `live` reemplaza ese default sin cambiar el aspecto. **Regla:** usa `assertive` para el resultado de una acción recién hecha y `off` para los avisos persistentes, como un `warning` que se monta en cada visita a una vista y, con el default, se anunciaría cada vez. `off` no usa `role="region"`, para no sobrecargar la página de landmarks. También el ícono se resuelve por variante — `InfoCircledIcon`/`CheckCircledIcon`/`ExclamationTriangleIcon`/`CrossCircledIcon` respectivamente — a menos que se pase `icon` explícitamente: si `icon` es `undefined` se usa el default; si se pasa **cualquier** valor, incluidos `null` o `false`, se usa tal cual, lo que permite ocultar el ícono explícitamente sin una prop separada. `AlertTitle` se renderiza como un `<div>`, no un `<h*>`, a propósito — un `Alert` puede aparecer en cualquier punto del árbol (inyectado por un formulario, un toast, etc.) sin que el componente pueda saber qué nivel de heading le corresponde ahí.

Uso (ejemplos, extraídos de `Alert.stories.tsx`):

```tsx
// 1. Info (default) — role="status"
<Alert>
  <AlertTitle>Heads up</AlertTitle>
  <AlertDescription>This is a general information message.</AlertDescription>
</Alert>

// 2. Success — role="status"
<Alert variant="success">
  <AlertTitle>Success</AlertTitle>
  <AlertDescription>Your changes have been saved.</AlertDescription>
</Alert>

// 3. Warning / Error — role="alert"
<Alert variant="warning">
  <AlertTitle>Warning</AlertTitle>
  <AlertDescription>This action may have unintended consequences.</AlertDescription>
</Alert>

// 4. Ícono personalizado (override)
<Alert variant="success" icon={<span>🚀</span>}>
  <AlertTitle>Deployed</AlertTitle>
  <AlertDescription>Your app is live.</AlertDescription>
</Alert>

// 5. Sin ícono, explícito (distingue "no pasé icon" de "no quiero icon")
<Alert icon={null}>
  <AlertTitle>No icon</AlertTitle>
  <AlertDescription>This alert explicitly opts out of any icon.</AlertDescription>
</Alert>

// 6. Aviso persistente: no se anuncia cada vez que se monta la vista
<Alert variant="warning" live="off">
  <AlertTitle>Aviso</AlertTitle>
  <AlertDescription>Contenido del aviso.</AlertDescription>
</Alert>
```

Un `Alert` con `role="status"` (`info`/`success` sin `live`, o `live="polite"`) que se **monta** dinámicamente no se anuncia: los lectores de pantalla solo anuncian cambios dentro de una región viva que ya existía. Para avisar el resultado de una acción, usar `live="assertive"`, [`announce()`](#announce--uso-y-opciones) o dejar el `Alert` montado y cambiar su contenido. `alertVariants` y `alertIconVariants` (las clases de la raíz y del ícono por `variant`) también se exportan.

### EmptyState — Uso y Props

**Desde 0.5.**

- **Exports:** `EmptyState`, `EmptyStateIcon`, `EmptyStateTitle`, `EmptyStateDescription`, `EmptyStateActions`; tipos `EmptyStateProps`, `EmptyStateTitleProps`.
- **Props principales:**
  - `EmptyState`: `size?: 'sm' | 'md'` (default `'md'`) — `sm` para tablas y tarjetas, `md` para una página; `className?: string` y `React.HTMLAttributes<HTMLDivElement>`.
  - `EmptyStateIcon`: el ícono (decorativo, `aria-hidden`), dentro de un círculo.
  - `EmptyStateTitle`: `as?: 'p' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'` (default `'p'`) — usar un heading cuando el estado vacío encabeza una sección.
  - `EmptyStateDescription`: texto secundario.
  - `EmptyStateActions`: fila de botones o enlaces.
  - Todas las partes aceptan `className?: string`.

**Comportamiento no obvio:** la raíz no tiene `role`. Si el estado vacío aparece como resultado de una acción (un filtro sin resultados), anunciarlo con [`announce()`](#announce--uso-y-opciones). El `size` llega a las partes por CSS, no por contexto de React, para que todo siga siendo server-safe. Por eso, en la raíz el `className` gana sobre el padding de `size`, pero en las partes los ajustes de `sm` ganan sobre el `className`; para cambiarlos, usar la misma variante (`group-data-[size=sm]/empty-state:…`). `DataTable` usa un `EmptyState` `sm` como estado vacío por defecto.

```tsx
import {
  Button,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@abelardo-salazar/core-ui-design-system';

export function NoResults({ onReset }: { onReset: () => void }) {
  return (
    <EmptyState size="sm">
      <EmptyStateIcon>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      </EmptyStateIcon>
      <EmptyStateTitle as="h2">Sin resultados</EmptyStateTitle>
      <EmptyStateDescription>Prueba con otros filtros.</EmptyStateDescription>
      <EmptyStateActions>
        <Button variant="outline" onClick={onReset}>
          Quitar filtros
        </Button>
      </EmptyStateActions>
    </EmptyState>
  );
}
```

### ♿ Accesibilidad

| Export           | Descripción                                                   | API                                                           |
| :--------------- | :------------------------------------------------------------ | :------------------------------------------------------------ |
| `VisuallyHidden` | Oculta contenido a la vista, visible para lectores            | `as?`, `className?`                                           |
| `announce()`     | Anuncia un mensaje a los lectores de pantalla sin montar nada | `announce(message, { politeness?: 'polite' \| 'assertive' })` |

### VisuallyHidden — Uso y Props

**Desde 0.5.**

- **Exports:** `VisuallyHidden`; tipo `VisuallyHiddenProps`.
- **Props principales:** `as?: React.ElementType` (default `'span'`); `className?: string` y `React.HTMLAttributes<HTMLElement>`.

**Comportamiento no obvio:** renderiza un `span`, que no puede envolver contenido de bloque; para envolver un `SheetTitle` o `DialogTitle` que el diseño no muestra (Radix exige el título), usar `as="div"`.

```tsx
import {
  Button,
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  VisuallyHidden,
} from '@abelardo-salazar/core-ui-design-system';

export function MenuSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Menú</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <VisuallyHidden as="div">
          <SheetTitle>Menú principal</SheetTitle>
        </VisuallyHidden>
        <nav>…</nav>
      </SheetContent>
    </Sheet>
  );
}
```

### announce() — Uso y opciones

**Desde 0.5.**

- **Exports:** `announce`; tipo `AnnounceOptions`.
- **Firma:** `announce(message: string, options?: { politeness?: 'polite' | 'assertive' }): void` (default `'polite'`).

**Comportamiento no obvio:** no hay que montar nada: la primera llamada crea la región viva. La región no queda oculta con un `Dialog` o `Sheet` abierto, y no depende de que se haya importado el CSS del paquete. Repetir el mismo mensaje lo vuelve a anunciar; el texto se borra solo a los pocos segundos, y en el servidor la función no hace nada. Pensada para confirmaciones ("Producto agregado") y resultados de acciones que no mueven el foco. `'assertive'` interrumpe al lector: reservarlo para errores. No se ha probado con un lector de pantalla real.

```tsx
import { announce, Button } from '@abelardo-salazar/core-ui-design-system';

export function AddToCart({ onAdd }: { onAdd: () => void }) {
  return (
    <Button
      onClick={() => {
        onAdd();
        announce('Producto agregado al carrito');
      }}
    >
      Agregar
    </Button>
  );
}
```

### 📊 Datos

| Componente  | Descripción                                                             | API & Composición                                                                                                                                                                                            |
| :---------- | :---------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Table`     | 8 primitivos HTML de tabla, estilizados                                 | `<Table>`, `<TableHeader>`, `<TableBody>`, `<TableFooter>`, `<TableRow>`, `<TableHead>`, `<TableCell>`, `<TableCaption>`                                                                                     |
| `DataTable` | Tabla con sorting, filtro global y paginación                           | `columns: ColumnDef<typeof features, TData>[]`, `data`, `searchPlaceholder?`, `className?` (sobre `@tanstack/react-table` v9)                                                                                |
| `Chart`     | Charts de Bar/Line/Area/Pie/Ring sobre recharts — **subpath `/charts`** | `ChartContainer`, `ChartTooltipContent`, `ChartLegendContent` + re-exports de recharts (`BarChart`, `LineChart`, `AreaChart`, `PieChart`, etc.), todo desde `@abelardo-salazar/core-ui-design-system/charts` |

### Table — Uso y Props

**Desde 0.4.**

- **Exports:** `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption` y el tipo `TableResponsive` _(desde 0.11)_.

8 primitivos de bajo nivel, cada uno mapea 1:1 a su elemento HTML de tabla (`<table>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`, `<caption>` respectivamente) con estilos del DS. Todos aceptan `className?: string` y los atributos/eventos HTML estándar de su elemento — no traen ninguna lógica de datos (para eso está `DataTable`).

- **Props del modo tarjeta:**
  - `responsive?: boolean | 'sm' | 'md' | 'lg'` _(desde 0.4; `'sm'`, `'md'` y `'lg'` desde 0.11)_, en `Table` (default `false`) — debajo del breakpoint indicado (`'sm'` 640px, `'md'` 768px, `'lg'` 1024px de ancho de viewport), cada fila se muestra como una tarjeta y cada celda como una línea. `true` equivale a `'lg'`.
  - `data-label?: string` _(desde 0.4)_, en `TableCell` — etiqueta de la columna que la celda muestra en modo tarjeta. Sin `responsive`, no se ve.

**Comportamiento no obvio:** `Table` envuelve el `<table>` en un `<div className="relative w-full overflow-x-auto">` — el scroll horizontal para tablas con muchas columnas es responsabilidad del propio primitivo, no de quien lo consume. El `ref` se forwardea al `<table>`, no al `div` wrapper. `TableRow` aplica `hover:bg-base-200` (mismo token de highlight que `SelectItem`/`DropdownMenuItem`, pero en `hover` en vez de `focus`, porque una fila de tabla no es un ítem navegable por teclado por defecto).

**Modo tarjeta (`responsive`):**

- El cambio es solo CSS y depende del viewport, no del ancho del contenedor.
- El `<thead>` se oculta con `sr-only`: no se ve, pero sigue disponible para los lectores de pantalla.
- Una celda sin `data-label` no muestra etiqueta. `Table` no la deduce del encabezado: con los primitivos, se pasa a mano en cada `TableCell` (`DataTable` [la genera sola](#datatable--uso-y-props)).
- La etiqueta se dibuja con `::before` en la celda, así que no nombra a un control que esté dentro. El control necesita su propio nombre accesible, por ejemplo con `aria-label`.

```tsx
<Table responsive>
  <TableHeader>
    <TableRow>
      <TableHead>Nombre</TableHead>
      <TableHead>Cantidad</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell data-label="Nombre">Ada Lovelace</TableCell>
      <TableCell data-label="Cantidad">
        <Input type="number" aria-label="Cantidad de Ada Lovelace" />
      </TableCell>
    </TableRow>
  </TableBody>
</Table>
```

Uso (ejemplo simplificado, extraído de `Table.stories.tsx`):

```tsx
<Table>
  <TableCaption>Listado de facturas recientes.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Factura</TableHead>
      <TableHead>Estado</TableHead>
      <TableHead className="text-right">Monto</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {invoices.map((row) => (
      <TableRow key={row.invoice}>
        <TableCell className="font-medium">{row.invoice}</TableCell>
        <TableCell>{row.status}</TableCell>
        <TableCell className="text-right">{row.amount}</TableCell>
      </TableRow>
    ))}
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell colSpan={2}>Total</TableCell>
      <TableCell className="text-right">$750.00</TableCell>
    </TableRow>
  </TableFooter>
</Table>
```

Nota: `TableCaption` y `TableFooter` son opcionales — una tabla mínima (sin caption ni footer) es un uso válido y común.

### DataTable — Uso y Props

**Desde 0.4.**

- **Exports:** `DataTable`, `features` (el objeto de features de `@tanstack/react-table` v9, re-exportado desde el mismo módulo).
- **Props principales:**
  - `columns: ColumnDef<typeof features, TData>[]` (requerido) — ver nota abajo, tienen que tiparse contra `typeof features`.
  - `data: TData[]` (requerido).
  - `searchPlaceholder?: string` (default `'Search...'`) — la caja de búsqueda global **siempre es visible**, no es opcional vía prop. También es su nombre accesible.
  - `emptyState?: React.ReactNode` _(desde 0.5)_ (default: `EmptyState` `sm` con el título `'No results.'`).
  - `previousLabel?: string` (default `'Previous'`), `nextLabel?: string` (default `'Next'`) _(desde 0.5)_.
  - `pageLabel?: (page: number, total: number) => string` _(desde 0.5)_ (default `` (page, total) => `Page ${page} of ${total}` ``) — `page` empieza en 1.
  - `responsive?: boolean | 'sm' | 'md' | 'lg'` _(desde 0.11)_ (default `true`) — se pasa tal cual a [`responsive` de `Table`](#table--uso-y-props): un breakpoint cambia desde qué ancho las filas se muestran como tarjetas y `false` deja la tabla a todo ancho.
  - `className?: string`.

**Comportamiento no obvio:** construida sobre `@tanstack/react-table` v9. Las columnas deben tiparse contra `typeof features` (exportado por este mismo módulo, vía `createColumnHelper<typeof features, TData>()`) — es un requisito real de los generics de v9, no un detalle estilístico. `features` combina `rowSortingFeature` + `columnFilteringFeature` + `globalFilteringFeature` + `rowPaginationFeature`, pero **`columnFilteringFeature` está registrada únicamente porque el sistema de tipos de v9 la exige como prerequisito** de `globalFilteringFeature`/`filteredRowModel`/`filterFns` — `DataTable` no expone ningún filtro por columna, solo el filtro global (la caja de búsqueda). Alcance v1: sorting + filtro global + paginación; sin selección de filas, visibilidad de columnas, resize, agrupación/agregación ni pinning.

Uso (ejemplo, extraído de `DataTable.stories.tsx`):

```tsx
import { createColumnHelper } from '@tanstack/react-table';
import { DataTable, features } from '@abelardo-salazar/core-ui-design-system';

interface Person {
  id: string;
  name: string;
  email: string;
  role: string;
}

const columnHelper = createColumnHelper<typeof features, Person>();
const columns = [
  columnHelper.accessor('name', { header: 'Nombre' }),
  columnHelper.accessor('email', { header: 'Email' }),
  columnHelper.accessor('role', { header: 'Rol' }),
];

<DataTable columns={columns} data={people} />;
```

Notas:

- Hacer click en un `TableHead` ordenable alterna el sort de esa columna (ícono `CaretUpIcon`/`CaretDownIcon`/`CaretSortIcon`, con `text-primary` cuando la columna está efectivamente ordenada).
- El filtro global resetea la paginación a la primera página.
- **Modo tarjeta:** `DataTable` activa siempre el modo `responsive` de [`Table`](#table--uso-y-props), con sus mismas reglas; no es configurable. El `data-label` de cada celda sale solo del encabezado de la columna, sin forma de indicar otro: si `header` es un string, ese texto; si es una función o JSX, o si no hay `header`, el `id` de la columna, que se ve tal cual en la tarjeta. Para una etiqueta legible, usa un `header` de tipo string. La celda del estado vacío no lleva etiqueta.
- Área táctil: los botones de paginación se ven en 32px (`sm`), pero responden en 44px de alto gracias a un `::after`, sin cambiar su aspecto ni su foco. Esa área sobresale 6px por debajo de la raíz de `DataTable`: deja al menos ese espacio antes del siguiente control y evita un `overflow` que la recorte justo en el borde inferior.

### Chart — Uso y Props

**Desde 0.4.**

> **Import desde el subpath `/charts`, no desde el barrel principal.** `Chart` arrastra
> `recharts`, que llama `createContext()` a nivel de módulo — incluirlo en el barrel raíz
> rompía el paquete entero para cualquier consumidor de React Server Components (Next.js App
> Router), aun sin usar `Chart`. Desde `0.4.1` `Chart` tiene su propio entry point,
> `client-only` completo:
>
> ```tsx
> // ✅ Chart va por su subpath propio
> import {
>   ChartContainer,
>   ChartTooltipContent,
>   ChartLegendContent,
>   ChartTooltip,
>   ChartLegend,
>   BarChart,
>   Bar,
>   XAxis,
>   YAxis,
>   CartesianGrid,
>   type ChartConfig,
> } from '@abelardo-salazar/core-ui-design-system/charts';
>
> // ✅ El resto del DS sigue igual, desde el barrel principal
> import { Card, Heading } from '@abelardo-salazar/core-ui-design-system';
> ```
>
> El resto de la API de `Chart` no cambió — es exclusivamente una reestructuración de dónde
> se importa. Versión publicada afectada por el bug: **`0.4.0`** (única versión donde `Chart`
> existía).

- **Exports:** `ChartContainer`, `ChartTooltipContent`, `ChartLegendContent`, `ChartConfig` (tipo), `CHART_COLOR_TOKENS`, más re-exports directos de `recharts` (sin wrapper propio, mismo criterio que `Popover` re-exportando `PopoverAnchor`): `BarChart`/`Bar`, `LineChart`/`Line`, `AreaChart`/`Area`, `PieChart`/`Pie`/`Cell`/`Label`, `XAxis`, `YAxis`, `CartesianGrid`, `ResponsiveContainer`, `ChartTooltip` (el `Tooltip` de recharts, renombrado — choca en compilación con el `Tooltip` propio del DS vía `export *`), `ChartLegend` (el `Legend` de recharts, renombrado por consistencia con `ChartTooltip`).
- **Props principales:**
  - `ChartContainer`: `config: ChartConfig` (`Record<string, { label?: ReactNode; color: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'info' | 'muted' }>`, requerido; `'muted'` _(desde 0.11)_), `children` (el chart de recharts), más `React.ComponentPropsWithoutRef<'div'>`.
  - `ChartTooltipContent`: `config: ChartConfig` (requerido), `hideLabel?: boolean`, `indicator?: 'dot' | 'line'` (default `'dot'`) — el resto (`active`/`payload`/`label`) lo inyecta Recharts.
  - `ChartLegendContent`: `config: ChartConfig` (requerido) — el resto (`payload`) lo inyecta Recharts.

Alcance: **Bar, Line, Area, Pie — incluyendo Ring (donut)**. `recharts` **no** es peerDependency: viene bundleado dentro del paquete del DS.

**Comportamiento no obvio:**

- `ChartContainer` inyecta `--color-<key>` como variable CSS por cada entrada de `config`, apuntando al token real del DS (`var(--color-primary)`, etc). Las piezas de datos referencian esa variable vía `fill`/`stroke` (ej. `fill="var(--color-escritorio)"`), nunca un color fijo — así responden solas a claro/oscuro. Esto es más simple que el recipe original de `ChartContainer` de shadcn/ui (que además inyecta un bloque `<style>` duplicado por tema): acá no hace falta, los tokens del DS ya cambian de valor solos con `.dark`.
- `'muted'` _(desde 0.11)_ es para series de referencia o auxiliares (un objetivo, un promedio). No tiene token propio en el DS: es un tono de `base-content`, la misma mezcla que `text-base-content/65`, con al menos 3:1 de contraste sobre `base-100` en claro y en oscuro. `neutral` no está en la lista porque en oscuro es blanco puro. Para puntos sueltos, como en `MutedReferenceSeries` de `Chart.stories.tsx`, usar un `Line` con `stroke="none"`, `connectNulls={false}` y puntos huecos en `var(--color-<key>)`.
- "**Ring**" (donut) no es un componente propio: se logra componiendo `Pie` con `innerRadius`/`outerRadius` (el hueco) y un texto central armado a mano.
- **`<Label position="center">` no sirve para el texto central de un Ring** — probado contra un `Pie` real, no renderiza nada en `recharts@3.10.1`. Es un bug/quirk conocido de la propia librería ([issue #6030 de recharts](https://github.com/recharts/recharts/issues/6030)): para `position="center"` específicamente, `Label` resuelve el viewBox contra el contexto _cartesiano_ en vez del _polar_, y un `PieChart` sin ejes nunca provee ese contexto cartesiano. Para el texto central de un Ring, usa un `<text x="50%" y="50%">` crudo como hijo de `Pie` (`Pie` renderiza sus `children` tal cual, sin filtrarlos) — los porcentajes se resuelven contra el viewport del propio `<svg>`, sin JS ni conocer el tamaño del contenedor. Ver `RingChartExample` en `Chart.stories.tsx` para el patrón completo.
- Para `Pie`, el tooltip y la leyenda resuelven cada porción por `name`/`value`, no por `dataKey` — en un `Pie`, `dataKey` es el mismo string (el campo del valor numérico, ej. `"value"`) en **todas** las porciones; lo que distingue cada porción es `name` (tooltip) / `value` (leyenda), resuelto por Recharts vía `nameKey`.

Uso (ejemplos, extraídos de `Chart.stories.tsx`):

```tsx
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  type ChartConfig,
} from '@abelardo-salazar/core-ui-design-system/charts';

// 1. BarChart
const chartConfig: ChartConfig = {
  escritorio: { label: 'Escritorio', color: 'primary' },
  movil: { label: 'Móvil', color: 'secondary' },
};

<ChartContainer config={chartConfig} className="aspect-video w-full">
  <BarChart data={data}>
    <CartesianGrid vertical={false} />
    <XAxis dataKey="month" tickLine={false} axisLine={false} />
    <YAxis tickLine={false} axisLine={false} />
    <ChartTooltip content={<ChartTooltipContent config={chartConfig} />} />
    <ChartLegend content={<ChartLegendContent config={chartConfig} />} />
    <Bar dataKey="escritorio" fill="var(--color-escritorio)" radius={4} />
    <Bar dataKey="movil" fill="var(--color-movil)" radius={4} />
  </BarChart>
</ChartContainer>;

// 2. Pie
const teamConfig: ChartConfig = {
  design: { label: 'Design', color: 'primary' },
  engineering: { label: 'Engineering', color: 'secondary' },
};

<ChartContainer config={teamConfig} className="aspect-video w-full">
  <PieChart>
    <ChartTooltip content={<ChartTooltipContent config={teamConfig} />} />
    <ChartLegend content={<ChartLegendContent config={teamConfig} />} />
    <Pie data={teamData} dataKey="headcount" nameKey="team">
      {teamData.map((entry) => (
        <Cell key={entry.team} fill={`var(--color-${entry.team})`} />
      ))}
    </Pie>
  </PieChart>
</ChartContainer>;

// 3. Ring (donut) — Pie + innerRadius/outerRadius + <text> central compuesto a mano
<ChartContainer config={teamConfig} className="aspect-video w-full">
  <PieChart>
    <ChartTooltip content={<ChartTooltipContent config={teamConfig} />} />
    <Pie data={teamData} dataKey="headcount" nameKey="team" innerRadius={55} outerRadius={85}>
      {teamData.map((entry) => (
        <Cell key={entry.team} fill={`var(--color-${entry.team})`} />
      ))}
      <text x="50%" y="50%" textAnchor="middle">
        <tspan x="50%" dy="-0.3em" className="fill-base-content text-2xl font-bold">
          {total}
        </tspan>
        <tspan x="50%" dy="1.4em" className="fill-base-content/65 text-xs">
          Personas
        </tspan>
      </text>
    </Pie>
  </PieChart>
</ChartContainer>;
```

### 🧾 Tipos y utilidades exportados

Además de los componentes, cada entry point exporta los tipos de sus props y algunas utilidades, para extender o envolver componentes sin redeclarar sus tipos.

**`@abelardo-salazar/core-ui-design-system`**

| Grupo                   | Exports                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tipos de props          | `AlertProps`, `AspectRatioProps`, `BadgeProps`, `ButtonProps`, `CalendarProps`, `CheckboxProps`, `ChipProps`, `ContainerProps`, `DataTableProps`, `DatePickerProps`, `HeadingProps`, `ImageProps`, `ProgressProps`, `ProgressRingProps`, `SwitchProps`, `TextProps`, `TextareaProps`                                                                                                                                                              |
| Tipos de props (0.5.0)  | `ComboboxProps`, `ComboboxSingleProps`, `ComboboxMultipleProps`, `ComboboxLabelProps`, `ComboboxOption`, `EmptyStateProps`, `EmptyStateTitleProps`, `InputProps`, `InputBaseProps`, `InputWithEndIconProps`, `ClearableInputProps`, `QuantityStepperProps`, `SheetContentProps`, `SkipToContentProps`, `ToggleGroupProps`, `ToggleGroupSingleProps`, `ToggleGroupMultipleProps`, `ToggleGroupItemProps`, `VisuallyHiddenProps`, `AnnounceOptions` |
| Tipos de props (0.7.0)  | `ComboboxModeProps`, `ComboboxListVisibility`                                                                                                                                                                                                                                                                                                                                                                                                     |
| Tipos de props (0.10.0) | `NavigationBarProps`, `NavigationBarItemProps`, `SwitchFieldProps`, `CheckboxFieldProps`, `ToggleProps`, `FileInputProps`                                                                                                                                                                                                                                                                                                                         |
| Tipos de props (0.11.0) | `SelectFieldProps`, `SelectFieldLabelProps`                                                                                                                                                                                                                                                                                                                                                                                                       |
| Tipos de props (0.12.0) | `ImageUploaderProps`, `ImageUploaderItem`, `ImageUploaderLabels`, `ImageUploaderLabelProps`, `RadioGroupProps`, `RadioGroupLabelProps`, `RadioGroupItemProps`, `RadioCardProps`, `ScrollRowProps`, `ScrollRowItemProps`, `ScrollRowLabels`, `DateRangePickerProps`, `DateRange`, `TimelineProps`, `TimelineItemProps`, `TimelineGroupProps`, `SelectTriggerProps`                                                                                 |
| Variantes (`cva`)       | `buttonVariants`, `badgeVariants`, `inputVariants`, `alertVariants`, `alertIconVariants` — devuelven las clases de cada variante, para dar el mismo aspecto a un elemento propio (por ejemplo, un `Link` con `buttonVariants({ variant: 'outline' })`)                                                                                                                                                                                            |
| Utilidades              | `cn(...inputs)` — combina clases con `clsx` y resuelve conflictos de Tailwind con `tailwind-merge` (la última gana); `toast` (ver [Toast](#toast--uso-y-props)); `features` (ver [DataTable](#datatable--uso-y-props)); `announce` (ver [announce()](#announce--uso-y-opciones))                                                                                                                                                                  |

**`@abelardo-salazar/core-ui-design-system/charts`**: además de los componentes de [Chart](#chart--uso-y-props) y `Sparkline` (`SparklineProps`, `SparklineTone`, `SparklineVariant`), `ChartConfig`, `ChartColorToken` y `CHART_COLOR_TOKENS` (los tokens de color válidos en `config`), los tipos `ChartContainerProps`, `ChartTooltipProps`, `ChartTooltipContentProps`, `ChartLegendProps`, `ChartLegendContentProps`, y los tipos de props de los re-exports de recharts: `AreaProps`, `BarProps`, `CartesianGridProps`, `CellProps`, `LabelProps`, `LineProps`, `PieProps`, `ResponsiveContainerProps`, `XAxisProps`, `YAxisProps`.

**`@abelardo-salazar/core-ui-design-system/tour`**: `SpotlightTour` (tour guiado por pasos con spotlight sobre elementos objetivo, navegación por teclado y focus trap; tipos `SpotlightTourProps`, `SpotlightTourStep`, `SpotlightTourLabels`, `SpotlightPlacement`). Se importa desde el subpath `./tour` para no inflar el bundle base.

**`@abelardo-salazar/core-ui-design-system/locale`**: ver [Locales](#locales--subpath-locale).

```tsx
import { cn, type ButtonProps, Button } from '@abelardo-salazar/core-ui-design-system';

export function ToolbarButton({ className, ...props }: ButtonProps) {
  return <Button variant="ghost" size="sm" className={cn('gap-1', className)} {...props} />;
}
```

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
