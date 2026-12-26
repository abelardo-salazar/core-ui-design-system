# Changelog

## [0.20.0] - 2026-12-25

### Added

- **`ConfirmDialog`** (`'use client'`): diálogo de confirmación compuesto sobre `Dialog` (con soporte `adaptive`) y `Button`, tonos semánticos, estado `pending`, `errorMessage` inline accesible y `secondaryAction`.
- **`SectionCardHeader`** (server-safe): cabecera de sección con `title`, `description`, `actions`, `actionsLayout` (`'responsive' | 'inline'`) y `as`.
- **`TagChip`, `TagFilterBar` y `TagSelector`** (`'use client'`): primitivos reutilizables de etiquetas y filtrado.
- **`SimpleTooltip`** (`'use client'`): alias declarativo de `ActionTooltip` exportado desde `Tooltip`.
- **`SegmentedProgressBar`** (server-safe): alias exportado desde `SegmentedBar`; extensión de `SegmentedBar` con `colorClassName`, `formattedValue`, `emptyMessage` y `footnote`.
- **`VisualMultiSelectGroup`**: nuevo export de `VisualRadioGroup` junto con modos `mode="multiple"` y `allowDeselect`.
- **`AppShellBottomBarItem`**: nuevo subcomponente de `AppShell` con soporte de badges y tonos (`AppShellSidebarItemBadgeVariant`, `AppShellBottomBarBadgeTone`).
- **Hooks `'use client'`**: `useCollapsibleSelection` y `useKeyboardShortcut` (con bloqueo automático en inputs editables y modales).
- **`IconBadge`**: props `solid` y `color` con cálculo automático de contraste WCAG AA (`src/utils/contrast.ts`).
- **`StatCard`**: props `hint` y `tabular` (`true` por defecto).
- **`ColorIconPicker`**: colapso de íconos mediante `maxVisibleIcons` y `labels` (`showMore` / `showLess`), manteniendo visible el ícono seleccionado.
- **`Button` (`loading`)**: nueva prop `loading?: boolean` alineada con `DataTable` y `SearchBar`; `isLoading` se mantiene como alias `@deprecated` retrocompatible hasta `v1.0.0`.
- **`src/tokens.json`**: ampliado con `palette`, `dark.color`, `fontFamily` y `zIndex`.
- **Documentación modular**: `docs/API.md` (referencia detallada extraída de `README.md`) y `docs/PARITY-MATRIX.md` (matriz de paridad Web ↔ Native).

### Changed

- **Build (`vite.config.ts`)**: externalizadas todas las `dependencies` y `peerDependencies` (incluidos subpaths) para eliminar `dist/node_modules/` (~51% de reducción en `dist/`).
- **`package.json`**: marcadas como `optional: true` en `peerDependenciesMeta` las 18 peer dependencies específicas de componentes (Radix UI, TanStack Table, `cmdk`, `sonner`) y limpiado `sideEffects` a `["**/*.css"]`.
- **Storybook (`a11y.test`) y CI**: promovido `a11y.test` de `'todo'` a `'error'` en `.storybook/preview.ts`; guardia `scripts/verify-bundle-size.mjs` conectada en `ci.yml` y `release.yml` (verifica ausencia de `dist/node_modules/`, entrypoints y presupuesto total de `dist/`).
- **Ergonomía táctil (`pointer-coarse`)**: áreas de toque ampliadas a `44×44px` vía `::after` en `Button` (`size="sm"`), `CopyButton`, `Chip` (`sm`/`md`) y `VisualRadioGroup` (pills y toggle de colapso) sin afectar densidad en desktop.
- **`SpotlightTour`, `Dialog` y `src/tailwind.css`**: backdrop oscuro fijo en `SpotlightTour`, `scrollbar-gutter` en `Dialog`, tokens `--shadow-sm/md/lg` movidos a `@theme` y soporte unificado de `prefers-reduced-motion` (eliminando bloque duplicado).

### Fixed

- **Dark mode aislado (`src/tailwind.css`)**: eliminado `:root:has(.dark)` para que un contenedor `.dark` no invierta `:root` globalmente.
- **`Button` (a11y)**: añadidos `aria-busy` y `data-loading` en ambas ramas (nativa y `asChild`), y `aria-hidden="true"` en spinner e íconos decorativos.
- **Contraste WCAG AA y nombres accesibles**: ajustados placeholders y estado de error de `text-base-content/50` / `text-error/50` a `text-base-content/70` / `text-error-focus` en `Select`, `SelectField` y `Combobox`; propagado `aria-label`/`aria-labelledby` al thumb en `Slider`.
- **`DonutChart`**: alineados los colores hex de fallback con la paleta de `src/tailwind.css`.
- **Hooks RSC (`vite.config.ts`, `scripts/verify-client-directives.mjs`)**: preservada la directiva `'use client'` en `dist/hooks/useCollapsibleSelection.js` y `dist/hooks/useKeyboardShortcut.js` con guardia post-build.
- **Contraste `--info-content` (`src/tailwind.css`, `src/tokens.json`)**: actualizado de `#ffffff` a `#000000` (5.71:1 sobre `#3b82f6`, WCAG AA) alineado con `core-ui-native`.
- **`ScrollRow` (teclado)**: añadido `tabIndex={0}` y anillo de foco visible en el `<ul>` desplazable cuando `controls` es `false` para permitir desplazamiento por teclado.

## [0.19.2] - 2026-12-24

### Fixed

- **Alineación vertical en Chromium del icono de calendario en inputs nativos de fecha/hora** (`src/tailwind.css`, `src/components/Input/Input.tsx`): reemplazado el posicionamiento absoluto (`position: absolute`, `top: 50%`, `transform: translateY(-50%)`) de `::-webkit-calendar-picker-indicator` por alineación en flujo nativo (`margin-left: auto`, `margin-top: 0`, `margin-bottom: 0`, `padding: 0`) eliminando `position: relative` y `padding-right: 2.5rem` de los inputs. En `Input`, los tipos fecha/hora usan `block` (en lugar de `flex`) para que Chromium mantenga el icono alineado a la derecha y centrado verticalmente junto al texto de la fecha en modo claro y oscuro.

## [0.19.1] - 2026-12-24

### Fixed

- **Alineación de icono en inputs nativos de fecha/hora** (`src/tailwind.css`, `src/components/Input/Input.tsx`): posicionamiento absoluto de `::-webkit-calendar-picker-indicator` en el borde derecho (`right: 0.75rem`, `top: 50%`, `transform: translateY(-50%)`) con `position: relative` y `padding-right: 2.5rem` / `pr-10` para `input[type='date'|'time'|'datetime-local'|'month'|'week']`, manteniendo `color-scheme: inherit`, `cursor: pointer` y el hover de opacidad en modo claro y oscuro.
- **Recorte detrás del footer sticky en `DialogContent` adaptive** (`src/components/Dialog/Dialog.tsx`): añadido `data-slot="dialog-footer"`, eliminado `-mb-6`, añadidos `shrink-0 z-10 gap-2 sm:gap-0` en `DialogFooter` y `has-[[data-slot=dialog-footer]]:pb-0 sm:has-[[data-slot=dialog-footer]]:pb-6` en `DialogContent` adaptive para evitar que la última fila del contenido scrollable quede tapada detrás del footer sticky. Documentado en JSDoc de `DialogFooter` el uso dentro de un `<form>` hijo.

## [0.19.0] - 2026-12-24

### Added

- **`DialogContent` (`adaptive`)**: nueva prop opcional `adaptive` (por defecto `false`) para renderizar el diálogo como bottom-sheet anclado abajo en mobile (`< sm`) con bordes superiores redondeados, `max-h-[90dvh]`, `env(safe-area-inset-bottom)` y `DialogFooter` sticky, manteniendo el modal centrado en desktop (`sm+`).
- **`Input` (`type="date"` y tipos fecha/hora)**: soporte nativo en `src/tailwind.css` (`color-scheme: light` / `dark` acorde al tema y estilo de `::-webkit-calendar-picker-indicator`) y alineación dedicada en `Input`.
- **`TabsList` (`fullWidthMobile`)**: nueva prop opcional `fullWidthMobile` (por defecto `false`) para que en mobile ocupe el 100% del ancho con `flex-1` y `min-h-[44px]` en cada `TabsTrigger`, manteniéndose compacto en desktop (`sm:inline-flex sm:w-auto`).
- **`PageHeader` (`PageHeaderActions` / `PageHeaderInlineActions`)**: soporte `fullWidthMobile` en `PageHeaderActions` y nuevo subcomponente `PageHeaderInlineActions` (server-safe) para acciones compactas de ícono.
- **`SummaryStatCard`** (server-safe): nueva tarjeta compacta de total destacado exportada desde `StatCard` con `label`, `value` (`tabular-nums`), `subtitle?`, `icon?` y `tone` semántico (`neutral`, `primary`, `success`, `warning`, `error`).

### Changed

- **`SegmentedControl`**: migrado de `@radix-ui/react-toggle-group` a `@radix-ui/react-radio-group` (`role="radiogroup"` / `role="radio"`), con soporte de tonos semánticos (`default`, `primary`, `success`, `error`) a nivel de grupo u opción y objetivos táctiles `>= 44px` en mobile.
- **`ColorPicker`, `IconPicker` y `ColorIconPicker`**: nueva prop opcional `scrollable` (por defecto `false`) sin scroll vertical interno ni `max-h` por defecto; `IconPicker` ahora permite omitir `columns` con `fullWidth` para auto-ajustar la grilla sin celdas huérfanas y añade soporte para `columns={8}`.
- **Contraste WCAG AA**: ajuste de opacidades de textos secundarios e íconos informativos de `text-base-content/50` y `text-base-content/60` a `text-base-content/70` en `Input`, `Dialog`, `Calendar`, `DonutChart`, `ChecklistCard`, `CurrencyInput` y `NumberInput`.

## [0.18.0] - 2026-12-22

### Added

- **`QuickDateInput`** (`'use client'`): selector rápido de fechas frecuentes en un clic mediante pills accesibles (`role="radiogroup"`, roving `tabIndex` y navegación por teclado), mostrando el input nativo de fecha solo al elegir `"Otra..."` o cuando el valor inicial no coincide con ningún preset, con presets personalizables.
- **`VisualRadioGroup`** (`'use client'`): grupo de radio visual reutilizable con variantes `grid` y `pills`, ícono y tinte de color por opción, colapso/expansión mediante `maxVisible` manteniendo visible la opción seleccionada, roving `tabIndex` y navegación por flechas omitiendo ítems deshabilitados.
- **`IconPicker` y `ColorPicker`**: nueva prop opcional `fullWidth` (por defecto `false`) en ambos componentes y prop opcional `columns` en `ColorPicker`.

## [0.17.0] - 2026-12-20

### Added

- **`CurrencyInput` (modo calculadora)**: parser aritmético recursivo puro (`+`, `-`, `*`, `/`, `×`, `÷`, paréntesis, unarios y coma/punto decimal, sin `eval` ni `new Function`), vista previa en vivo (`aria-live="polite"`), evaluación en `Enter` (sin `submit` del form padre) y `onBlur`, `Popover` con teclado 4×5 (`z-[60]` para uso seguro dentro de `Dialog`), chips opcionales `references`, y props `locale`, `allowZero`, `formatPreview` y `labels` i18n.
- **`StateBoundary`** (server-safe): wrapper agnóstico de dominio para estados `'ready' | 'loading' | 'empty' | 'error' | 'offline'` componiendo `Skeleton` (`aria-busy`), `EmptyState`, `Alert` con reintento y `OfflineBanner` + `children`.
- **`SegmentedBar`** (server-safe): barra horizontal multi-segmento accesible (`role="progressbar"`, tooltip nativo y leyenda opcional).
- **`ActionTooltip`**: wrapper declarativo exportado desde `Tooltip` para evitar boilerplate en botones de ícono, manteniendo retrocompatibilidad total.
- **`ColorIconPicker`** (`'use client'`): componente compuesto que combina `ColorPicker` e `IconPicker` con vista previa opcional.
- **`DonutChart`** (subpath `./charts`, `'use client'`): gráfico de dona sobre Recharts con texto central DOM real (evitando `<Label position="center">` en `recharts@3.10.1`) y leyenda integrada.
- **`FilterBar`** (`'use client'`): barra reutilizable de búsqueda (`SearchBar`), slot de filtros, chips activos (`Chip`), botón "Limpiar filtros" y contador opcional.
- **`CopyButton`** (`'use client'`): botón con feedback visual transitorio (`CheckIcon` + `copiedLabel`), `aria-live="polite"` y manejo seguro de `navigator.clipboard`.
- **`Kbd`** (server-safe): badge semántico `<kbd>` estilizado con tokens del DS para atajos de teclado.

## [0.16.0] - 2026-12-19

### Added

- **`Typography`**: nueva prop opcional `tabularNums?: boolean` (`tabular-nums`) en `Heading` y `Text`, y nueva variante `size="kicker"` en `Text` (`text-xs font-semibold uppercase tracking-wider text-base-content/70`).
- **`IconBadge`** (server-safe): contenedor de ícono reutilizable con `variant?: 'soft' | 'solid'`, `tone` semántico (`primary`, `secondary`, `accent`, `neutral`, `info`, `success`, `warning`, `error`), `size?: 'sm' | 'md' | 'lg'`, `shape?: 'rounded' | 'circle'` y `label?` (`role="img"` + `aria-label` o `aria-hidden="true"`).
- **`NumberInput` y `CurrencyInput`** (`'use client'`): entrada numérica y monetaria controlada/no controlada con `decimalSeparator`, `thousandSeparator`, `precision`, `min`, `max`, `allowNegative`, `prefix`/`suffix`, `tabular-nums`, `inputMode="decimal"`, `text-base` y compatibilidad con `FormField`.
- **`StatCard`** (server-safe): tarjeta KPI reutilizable con `label`, `value` (`tabular-nums`), `delta?`, `deltaTone?` (`'positive' | 'negative' | 'neutral'`), `icon?`, `size?: 'sm' | 'md'` y modo interactivo opcional vía `href` o `asChild`.
- **`OfflineBanner`** (server-safe): banner accesible (`role="status"`, `aria-live="polite"`) para estado offline, modo caché/parcial o desconexión de servicios/hardware, con acción opcional de reintento (`onRetry`, `retryLabel`, `isRetrying`).
- **`Banner`** (server-safe): banner full-width descartable (`onDismiss`, `action`, `variant?: 'info' | 'success' | 'warning' | 'error' | 'neutral'`) para avisos globales y alertas operativas.
- **`PageHeader`** (server-safe): cabecera estándar de vista administrativa (`PageHeader`, `PageHeaderRow`, `PageHeaderHeading`, `PageHeaderTitle`, `PageHeaderDescription`, `PageHeaderActions`).
- **`Card`**: nueva prop opcional `variant?: 'default' | 'subtle' | 'outline' | 'ghost'` manteniendo `'default'` idéntico al actual.
- **`ProgressRing`**: acepta `children?: React.ReactNode` centrado dentro del anillo para métricas compuestas (ej. `38 / 50`, `01:30`).
- **`DataTable`**: nuevas props opcionales `toolbar`, `hideSearch`, `enableRowSelection`, `rowSelection`, `onRowSelectionChange`, `getRowId`, `selectAllLabel`, `selectRowLabel`, `loading`, `loadingRowCount`, `pageSize`, `manualPagination`, `pageCount`, `pagination` y `onPaginationChange`.
- **`Checkbox`**: soporte visual para estado `indeterminate` (`data-[state=indeterminate]` con `MinusIcon`).
- **`SearchBar`** (`'use client'`): barra de búsqueda basada en `Input` con `type="search"`, `MagnifyingGlassIcon`, botón accesible para limpiar (`clearable`, `clearLabel = 'Clear search'`), `debounceMs`, `onValueChange`, `onSearch` y `loading`.
- **`SegmentedControl`** (`'use client'`): selector exclusivo accesible (2–5 opciones) sobre `@radix-ui/react-toggle-group` (`type="single"`), sin deselección accidental, soporte para íconos, `size?: 'sm' | 'md'` (`md` = 44px) y `fullWidth`.
- **`ListItem`** (server-safe): primitiva de fila con slots `leading`, `title`, `subtitle`, `trailing`, `divider`, `dense` y `disabled`, y unión discriminada estática (`<div>`), botón (`interactive: true` + `onClick`) o enlace (`href`) con altura táctil mínima de 44px.
- **`AppShell`** (`'use client'`): estructura responsiva de aplicación con `AppShell`, `AppShellSidebar`, `AppShellSidebarGroup`, `AppShellSidebarItem`, `AppShellHeader`, `AppShellMain`, `AppShellBottomBar` y `AppShellBottomBarAction`. Incluye sidebar colapsable en desktop (`md+`) con estado controlado/no controlado y barra inferior fija en mobile (`< md`) con `env(safe-area-inset-bottom)` y acción central destacada.
- **`Stepper`** (`'use client'`): indicador de progreso multipaso (`Stepper`, `StepperItem`, `StepperContent`) en orientación `horizontal` o `vertical`, estados `completed | current | upcoming | error`, `aria-current="step"` y soporte opcional de pasos clicables (`onStepClick`).
- **`ColorPicker`** (`'use client'`): selector accesible de swatches (`role="group"`, `aria-label`, botones de 44px con `aria-pressed`) con los 8 tokens semánticos por defecto (`primary`, `secondary`, `accent`, `info`, `success`, `warning`, `error`, `neutral`) o lista personalizable.
- **`IconPicker`** (`'use client'`): grilla accesible de íconos agnóstica de librería (`icons`, `columns`, `role="group"`, `aria-label`, botones de 44px con `aria-pressed`).
- **`Sparkline`** (subpath `./charts`): mini-gráfico SVG minimalista sin ejes para tarjetas KPI y listas (`data`, `tone?: 'primary' | 'success' | 'error' | 'warning' | 'neutral'`, `variant?: 'line' | 'area'`, `height`, `strokeWidth`, `aria-label`).
- **`ContextualHelp`** (`'use client'`): botón `?` accesible con hit area táctil de 44px sobre `Popover` (`title?`, `description`, `tip?`, `triggerLabel?`, `side`, `align`).
- **`ChecklistCard`** (`'use client'`): tarjeta de checklist de onboarding sobre `Card` + `Progress` + `Button` con contador `X / N`, lista de pasos, acción por paso (`onAction` / `href`) y cierre opcional (`dismissible`, `onDismiss`).
- **`SpotlightTour`** (subpath `./tour`, `'use client'`): overlay guiado por pasos con spotlight sobre elementos objetivo (`target`), navegación por teclado (`Escape`, `ArrowLeft`/`ArrowRight`), focus management y posicionamiento automático dentro del viewport.

### Fixed

- **`Button`**: en `size="icon"` con `isLoading`, el spinner ya no agrega `mr-2` para mantenerse centrado.
- **`TabsTrigger`**: agrega `shrink-0` como refuerzo defensivo en listas desplazables.

## [0.15.1] - 2026-11-30

Migración de documentación y contexto interno del repositorio (`CONTEXT.md`, `SPEC.md`, `HANDOFF.md`), sin cambios en la API ni en los componentes.

## [0.15.0] - 2026-11-22

`CardTitle` permite elegir el nivel de heading con `as`, sin cambiar su aspecto. La prop nueva
es opcional y ningún cambio rompe la API.

### Added

- **`CardTitle`: `as` y el tipo `CardTitleProps`.** `as?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6'`
  elige la etiqueta del título sin cambiar su aspecto, para seguir el nivel del heading que
  rodea a la tarjeta (por ejemplo, `as="h2"` tras el `h1` de la página). Sin `as` sigue siendo
  un `h3`. El ref de `CardTitle` pasa a tiparse como `HTMLHeadingElement`, que es el elemento
  que siempre renderizó; un ref existente sigue compilando, así que no hay nada que migrar.

## [0.14.0] - 2026-11-15

Límites de fecha en `DatePicker`, ítems solo texto en `NavigationBar` y un componente nuevo,
`Breadcrumb`. `DateRangePicker` abre en el mes actual cuando no hay rango y los botones de
`Toast` ya no muestran el destello de toque en móvil. Las props nuevas son opcionales y ningún
cambio rompe la API.

### Added

- **`DatePicker`: `minDate` y `maxDate`.** Los días antes de `minDate` y después de `maxDate`
  quedan deshabilitados en el calendario: no se pueden elegir con el mouse y las flechas del
  teclado no se detienen en ellos. Los límites son inclusivos y se comparan por día en la zona
  local, así que la hora no importa (un `minDate` a las 23:59 deja ese día habilitado). Sin
  `date`, el calendario abre en el mes actual acotado al rango; con `date`, en su mes. Una
  `date` fuera de rango no se corrige: se muestra tal cual y marcarla con `error` le toca al
  consumidor. Props opcionales: sin ellas nada cambia.
- **`NavigationBarItem`: `icon` es opcional.** Un ítem sin ícono es solo texto: no reserva
  espacio para el ícono y mantiene la misma altura táctil (56px en `'bottom'`, 44px en
  `'horizontal'` y `'vertical'`) y el mismo `aria-current="page"` con `active`. En
  `'horizontal'` y `'vertical'` el activo conserva su borde de 2px; en `'bottom'` (y con
  `bottomBelow`, por debajo del breakpoint), donde el indicador es la píldora detrás del ícono,
  el activo sin ícono lleva un subrayado bajo el texto. `badge` sigue exigiendo `icon` por
  tipos, porque el número se ubica sobre el ícono; `badgeLabel` sigue permitido sin `badge`.
  Mezclar ítems con y sin ícono en la misma barra no es un caso soportado. Quien ya pasa `icon`
  no tiene nada que cambiar.
- **`Breadcrumb` y `BreadcrumbItem`: migas de pan.** Un `<nav>` con una lista ordenada que
  muestra dónde está la página en una jerarquía (Destinos › Playa › Cancún). `aria-label` es
  obligatorio y no tiene texto por defecto. Cada ítem es un enlace, con `href` o con `asChild`
  y el `Link` de tu router (uno de los dos es obligatorio por tipos), salvo el actual: con
  `active` es texto con `aria-current="page"`, y `href` y `asChild` no compilan. `active` no
  admite un `boolean`: al recorrer una lista, el último ítem va por una rama y los demás por
  otra. Los separadores son decorativos (no entran en el nombre accesible) y se invierten en RTL.
  Cuando no caben, las migas se envuelven en varias líneas, sin colapso a "…". Cada enlace
  responde en 44px de alto sin cambiar su aspecto. Server-safe.

### Changed

- **`DateRangePicker` abre en el mes actual cuando no hay rango, acotado a `minDate` y
  `maxDate`.** Antes, sin `range`, el calendario abría siempre en el mes de `minDate`: con un
  `minDate` de hace años, había que avanzar mes a mes hasta el presente. Ahora sigue la misma
  regla que `DatePicker`: con `range`, abre en el mes de `range.from` (como antes); sin `range`,
  en el mes actual, salvo que hoy sea anterior a `minDate` (abre en el de `minDate`) o posterior
  a `maxDate` (abre en el de `maxDate`). Si pasabas un `minDate` pasado sin rango, el calendario
  ahora abre en el mes actual en vez de en el de `minDate`. Migración: nada que cambiar en el
  código.

### Fixed

- **`Toast`: los botones ya no muestran el destello gris al tocarlos en móvil.** Los botones de
  acción, cancelar y cerrar (✕) de los avisos mostraban el resaltado de toque del navegador, a
  diferencia del resto de los controles del DS. Migración: nada que cambiar en el código.

## [0.13.0] - 2026-11-10

Adaptación a pantallas táctiles y a apps en WebView (Capacitor): campos sin zoom de iOS, respuesta
al toque, sin selección de texto en los botones y safe area en los toasts. Lo que el DS hace y lo
que le toca a la app está reunido en el README, en
[Uso en WebView (Capacitor)](./README.md#uso-en-webview-capacitor). Ningún cambio de API.

### Changed

- **El texto de los campos de formulario mide 16px en todos los tamaños.** Safari en iOS (y la
  WebView de Capacitor) hace zoom al enfocar un campo editable con texto menor a 16px. Cambia en
  `Input` (antes 12px en `sm` y 14px en `md`, también el botón de `type="file"`), `Textarea`
  (antes 14px), `QuantityStepper` (lo hereda de `Input`), el disparador y el campo de búsqueda
  de `Combobox`, `SelectTrigger` y `SelectField` (antes 12px en `sm` y 14px en `md`) y los
  disparadores de `DatePicker` y `DateRangePicker` (antes 14px). Select y los pickers no hacen
  zoom, pero cambian para que el formulario se vea parejo. Las alturas (32 / 44 / 48px) no
  cambian, así que siguen alineados con `Button`, cuyo texto queda más chico. Las opciones de
  las listas, los labels y los textos de ayuda no cambian. Si achicabas el texto de un campo con
  `className`, en iOS vuelve el zoom al enfocarlo.
- **Los componentes interactivos responden al presionarlos en pantallas táctiles.** En Tailwind
  v4, `hover:` solo aplica con mouse, así que en touch no había respuesta visual. Ahora cada
  elemento con hover se ve igual mientras se presiona, con el mismo color: `Button` (y lo que
  se arma sobre él: botones de `Calendar`, `ImageUploader`, `FileInput`, `QuantityStepper`,
  `ScrollRow` y los disparadores de los pickers), `Badge` `interactive`, `Toggle`,
  `ToggleGroupItem`, `TabsTrigger`, `NavigationBarItem`, `RadioCard`, la ✕ de `Chip`,
  `Dialog` y `Sheet`, y el botón de limpiar de `Input`. Los deshabilitados no cambian. En iOS,
  si al presionar no ves el estado, registra un listener vacío de `touchstart` en tu app
  (pendiente de verificar en un dispositivo).
- **Sin el destello gris del navegador al tocar los elementos del DS.** Todo elemento del DS
  que responde a un toque lleva `-webkit-tap-highlight-color: transparent`: los de arriba y
  también `Checkbox`, `Switch`, `RadioGroupItem`, los campos de `Input` y `Textarea`, el
  disparador, la búsqueda y las opciones de `Combobox`, `SelectTrigger` y `SelectItem`, los
  ítems de `DropdownMenu`, las filas de `CheckboxField`, `SwitchField` y `RadioGroupItem`, el
  cuerpo de `Chip`, los encabezados ordenables de `DataTable` y los overlays de `Dialog` y
  `Sheet`. Solo esos elementos: el resto de tu página no cambia.
- **Mantener presionado un botón ya no selecciona su texto.** En iOS, mantener presionado un
  control mostraba la selección y los tiradores de copia. Ahora llevan `user-select: none`
  `Button` (también con `asChild` sobre un `<a>`) y todo lo que usa `buttonVariants` (días y
  navegación de `Calendar`, el botón de `FileInput`, `ImageUploader`, `ScrollRow`,
  `QuantityStepper`, la paginación de `DataTable`, los disparadores de `DatePicker` y
  `DateRangePicker`, `SkipToContent`), `Toggle`, `ToggleGroupItem`, `TabsTrigger`,
  `NavigationBarItem`, `Badge` con `interactive`, el cuerpo y la ✕ de `Chip`, y `RadioCard`.
  Los campos (`Input`, `Textarea`, la búsqueda de `Combobox`) siguen siendo seleccionables. Para
  volver a permitir la selección en un caso puntual, pasa `select-text` en `className`; en
  `Chip` no sirve, porque su `className` va al contenedor y no a los botones. El DS no aplica
  `-webkit-touch-callout: none`, porque en la web móvil quitaría el menú de los enlaces al
  mantenerlos presionados (abrir en otra pestaña, vista previa). En una app con Capacitor,
  agrégalo en tu propio CSS.
- **`NavigationBar` con `variant="horizontal"` arranca mostrando el ítem activo.** Si los ítems no
  caben y la fila se desplaza, al renderizarse por primera vez queda desplazada hasta mostrar el
  enlace con `aria-current="page"`, sin JS (`scroll-initial-target`). Lo aplican Chrome y Edge
  133+; en Firefox y Safari la fila arranca al inicio, como antes. Si el activo cambia con el
  `<nav>` ya montado, la fila no se vuelve a desplazar. La forma `'bottom'` no cambia (tampoco
  por debajo del breakpoint de `bottomBelow`).
- **`Toast` separa los toasts del safe area del dispositivo.** Los defaults de `offset` (24px) y
  `mobileOffset` (16px) suman ahora `env(safe-area-inset-*)` en cada lado, así que con
  `viewport-fit=cover` un toast arriba ya no queda bajo la muesca ni uno abajo sobre el
  indicador de inicio. Sin `viewport-fit=cover` la posición no cambia. Si pasas `offset` o
  `mobileOffset`, reemplazan el default de esa prop, y los lados que omitas quedan en 24px / 16px
  sin el safe area; para conservarlo, inclúyelo en tu valor con `calc()` (por ejemplo
  `bottom: 'calc(80px + env(safe-area-inset-bottom))'`).

### Fixed

- **La pestaña activa de `Tabs` podía quedar recortada al cargar la página con fuentes web.**
  Desde 0.10, cuando las pestañas no entran, `TabsList` se desplaza para mostrar la activa al
  montarse y al cambiar el valor. Con una fuente que se carga con `font-display: swap`, ese
  desplazamiento se hacía con la fuente de respaldo; al llegar la definitiva, las pestañas se
  ensanchaban y la activa quedaba cortada hasta el siguiente cambio de valor. Ahora también se
  vuelve a mostrar al terminar de cargar las fuentes y al cambiar el tamaño de la lista (por
  ejemplo, al rotar el dispositivo). Un cambio en el contenido de una pestaña, como un contador,
  no la vuelve a mostrar, para no mover la lista mientras se desplaza a mano.

## [0.12.0] - 2026-11-07

### Instalación

Un peer nuevo: `@radix-ui/react-radio-group@^1.5.1` (lo usan `RadioGroup`, `RadioGroupItem` y
`RadioCard`). Sin él, el import del paquete falla aunque no uses esos componentes:

```bash
npm install @radix-ui/react-radio-group@^1.5.1
```

Ningún cambio de API es incompatible. Antes de actualizar, revisar **Changed**: hay dos cambios de
aspecto y de DOM, en `SelectTrigger` y en `DatePicker`.

### Added

- **`ImageUploader`.** Galería de imágenes controlada (`value`/`onValueChange`) con portada, orden
  y quitar. Cada ítem es `{ kind: 'file', id, file }` o `{ kind: 'remote', id, src, alt? }`, para
  editar registros con fotos ya subidas; el componente crea los `id` nuevos. Agregar suma fotos,
  no las reemplaza. La primera es la portada (badge visible y "cover" en el nombre de sus
  botones). Cada foto tiene botones de 44px para quitarla y moverla antes o después, que mantienen
  el foco y se anuncian con `announce()`. `max` muestra el conteo y deshabilita el botón al
  llegar; el exceso va a `onReject(files, 'count')` y el tipo inválido a `onReject(files, 'type')`.
  Toda la galería acepta archivos soltados. `label` o `aria-label` (uno de los dos, lo exigen los
  tipos), `error`, `helperText`, `disabled` y `labels` para los textos (default en inglés). No
  envía archivos con el formulario nativo: subirlos es tarea de la app. Tipos
  `ImageUploaderProps`, `ImageUploaderItem`, `ImageUploaderLabels` e `ImageUploaderLabelProps`.
- **`RadioGroup`, `RadioGroupItem` y `RadioCard`.** Grupo de opciones excluyentes sobre
  `@radix-ui/react-radio-group` (peer nuevo, ver **Instalación**): Tab entra al grupo, las flechas
  mueven la selección y se saltan los deshabilitados, y una opción elegida no se puede desmarcar
  (a diferencia de `ToggleGroup` single). `RadioGroup` lleva `label` o `aria-label` (uno de los
  dos, lo exigen los tipos), `error` (con `aria-invalid` y `aria-describedby`) y `helperText`;
  `orientation` pasa a Radix y `className` va al `radiogroup`. `RadioGroupItem` es una fila
  táctil de al menos 48px con `label` y `description`. `RadioCard` es una tarjeta entera
  seleccionable, de al menos 48px, con `title` (su nombre accesible) y `description` (su
  descripción); elegida, muestra un borde más grueso y un ícono de check. Con `disabled`, la
  `description` sigue legible para explicar el motivo. Tipos `RadioGroupProps`,
  `RadioGroupLabelProps`, `RadioGroupItemProps` y `RadioCardProps`.
- **`ScrollRow` y `ScrollRowItem`.** Fila de ítems con desplazamiento horizontal y anclaje al
  inicio de cada ítem: una región con `aria-label` obligatorio por tipos y una lista `<ul>` cuyos
  hijos son `ScrollRowItem` (`<li>`). La barra se oculta con puntero grueso. Con `controls`
  agrega botones anterior y siguiente de 44px, solo con puntero fino, que desplazan un ancho
  visible y desaparecen en los extremos sin perder el foco; sus nombres se cambian con `labels`
  (default en inglés). Con `prefers-reduced-motion`, desplazan sin animación. Tipos
  `ScrollRowProps`, `ScrollRowItemProps` y `ScrollRowLabels`.
- **`DateRangePicker`.** Selector de rango de días, aparte de `DatePicker`: `range` y
  `onRangeChange` con el tipo `DateRange` (re-exportado), `minDate`/`maxDate` como días
  deshabilitados, `placeholder`, `dialogLabel`, `locale` y el mismo campo que `DatePicker`
  (`label`, `error`, `helperText`). El disparador muestra las dos fechas con el locale. Cada
  apertura empieza un rango nuevo y el popover se cierra al completarlo; `to` nunca es anterior a
  `from`, y el mismo día dos veces da un rango de un día. `onRangeChange` recibe solo rangos
  completos: cerrar a mitad de camino conserva el anterior. Tipos `DateRangePickerProps` y
  `DateRange`.
- **`Timeline`, `TimelineItem` y `TimelineGroup`.** Secuencia de solo lectura (itinerario,
  historial de estados), server-safe. `Timeline` es una `<ol>`; `TimelineItem` lleva un marcador
  decorativo (`aria-hidden`), la línea hasta el siguiente y `time` opcional al final de la fila,
  con cifras tabulares (como `<time>` si se pasa `dateTime`); sin `time`, el texto ocupa todo el
  ancho. `TimelineGroup` agrupa ítems bajo un encabezado (`title`, `headingLevel` de 2 a 6, por
  defecto 3) en una `<ol>` anidada; la línea se corta entre grupos. Tipos `TimelineProps`,
  `TimelineItemProps` y `TimelineGroupProps`.
- **`SelectTrigger`: prop `size`.** Acepta `'sm'` (32px, compacto), `'md'` (44px, default, el alto
  de siempre) o `'lg'` (48px), la escala de `Input` y `Button`. `SelectField` la reenvía al
  trigger. Tipo `SelectTriggerProps`. El estado de error por `aria-invalid` está en **Changed**.
- **`FileInput`: zona para soltar archivos con `dropzone` y `dropLabel`.** Con `dropzone`, el botón
  y su texto quedan dentro de una zona que acepta archivos soltados y lleva `data-dragging`
  mientras se arrastran encima. `dropLabel` es su texto, por defecto `'Drop file here'` (o
  `'Drop files here'` con `multiple`), oculto para lectores de pantalla. Los archivos soltados
  pasan por las mismas reglas que los elegidos (`accept`, `onFilesChange`, `onReject`), quedan en
  el `input` nativo y disparan su `onChange`. La zona no tiene rol ni foco: el botón sigue siendo
  el control. Con `disabled`, lo soltado se ignora. Sin `dropzone`, el DOM no cambia.
- **`FileInput`: `onReject` recibe el motivo como segundo parámetro.**
  `onReject(files, reason)`, con `reason: 'type' | 'count'`: `'type'` si no pasan `accept`,
  `'count'` si se soltaron varios archivos sin `multiple`, que se rechazan todos. Un callback de un
  solo parámetro sigue funcionando igual.
- **`DatePicker`: props `label`, `error` y `helperText`.** Opcionales, con el mismo aspecto y los
  mismos atributos que `SelectField`: `error` pone `aria-invalid` y `aria-describedby` en el
  disparador y reemplaza a `helperText`. `label` nombra el disparador junto con su texto, así que
  se lee la etiqueta y la fecha elegida; es un `<span>`, así que un clic en ella no abre el
  calendario. Sin estas props, el aspecto y el nombre accesible no cambian (el envoltorio del
  disparador está en **Changed**).

### Changed

- **`SelectTrigger` con `aria-invalid="true"` se ve como error.** Toma el borde, el texto y el
  anillo de foco de error por CSS, sin `className` propio. Si compones `Select` a mano y ya pones
  `aria-invalid="true"` en el trigger, ahora se ve en estado de error; si además le dabas ese
  aspecto con tus clases, puedes quitarlas. Sin el atributo, nada cambia, y `SelectField` se ve
  igual que antes.
- **`DatePicker` envuelve siempre su disparador en un `<div>` con `display: contents`.** El aspecto
  no cambia, porque el envoltorio no participa del layout. Pero el botón deja de ser hijo directo
  del elemento que contiene al `DatePicker`, así que un selector de hijo directo (`.fila > button`,
  o la variante `*:` de Tailwind) ya no lo alcanza: usa un selector de descendiente o `className`.
  El envoltorio evita que el disparador se vuelva a montar, y pierda el foco, cuando aparece un
  `error`.

## [0.11.0] - 2026-11-07

### Added

- **`SelectField`.** `Select` como campo de formulario, con el mismo aspecto y el mismo enlace ARIA
  que `Input`: `label` o `aria-label` (uno de los dos, lo exigen los tipos), `error`, `helperText`,
  `placeholder` y `size` (`sm`/`md`/`lg`), más las props de `Select`. Los hijos son los
  `SelectItem`. La composición con `Select` y `SelectTrigger` no cambia. Tipos `SelectFieldProps` y
  `SelectFieldLabelProps`.
- **`Combobox`: prop `filter` y funciones `comboboxFilter` y `comboboxTextMatch`.**
  `filter?: (option, query) => boolean` decide qué opciones muestra la búsqueda; `query` llega
  recortada y sin normalizar, y con el buscador vacío no se llama. Los grupos se arman después de
  filtrar, así que una opción encontrada por su `group` o su `description` sigue bajo su grupo.
  `comboboxFilter` es el filtro por defecto (el texto en el `label`, sin distinguir mayúsculas ni
  acentos) y `comboboxTextMatch(text, query)` hace esa misma comparación sobre cualquier texto, para
  componer un filtro propio. Sin `filter`, el comportamiento no cambia.
- **`Combobox`: opción "crear" con `onCreate` y `createLabel`.** Con `onCreate(text)`, la lista
  ofrece al final una opción para crear el texto buscado (recortado), solo si no está vacío y no
  coincide con el `label` de ninguna opción, sin distinguir mayúsculas ni acentos. Se navega con
  flechas y Enter como las demás; su nombre accesible es `createLabel(text)`, por defecto
  `` `Create "${text}"` ``. `onCreate` no cambia el valor: agrega la opción a `options` y
  selecciónala con `value`. Por eso, con `onCreate` los tipos exigen `value` y `onValueChange`.
  Funciona en popover e inline, en modo único y múltiple. Tipo `ComboboxCreateProps`.
- **`NavigationBar`: props `variant` y `bottomBelow`.** `variant` acepta `'bottom'` (default, sin
  cambios en el DOM), `'horizontal'` (fila de ítems de 44px con ícono y texto lado a lado; si no
  caben, se desplaza de lado sin barra visible) y `'vertical'` (columna a ancho completo, con el
  texto siempre visible). Fuera de `'bottom'`, el ítem activo se marca con un borde de 2px y el
  texto en negrita media, no solo con color. `bottomBelow` (`'sm'` | `'md'` | `'lg'`, solo con
  `'horizontal'` o `'vertical'`) vuelve a la forma `'bottom'` por debajo de ese breakpoint. Sigue
  siendo server-safe y no se posiciona sola. Tipo `NavigationBarVariantProps`.
- **`Table` y `DataTable`: `responsive` acepta un breakpoint.** Además de `true`/`false`, acepta
  `'sm'` (640px), `'md'` (768px) o `'lg'` (1024px): debajo de ese ancho de viewport, cada fila se
  muestra como una tarjeta. `true` sigue siendo `'lg'` y con `true` o `false` el HTML no cambia.
  `DataTable` suma la prop `responsive` con el mismo tipo (default `true`, como hasta ahora) y la
  pasa a `Table`; con `responsive={false}`, sus filas no pasan a tarjetas. Tipo `TableResponsive`.
- **`Card`: prop `size`.** `'md'` (default, el padding de siempre: 24px) o `'sm'` (16px) en
  `CardHeader`, `CardContent` y `CardFooter`. `Card` sigue siendo server-safe: la raíz agrega
  `data-size` y la clase `group/card`. Con `'sm'`, el padding de las partes gana sobre su
  `className`; se cambia con la misma variante (`group-data-[size=sm]/card:…`). Tipo `CardProps`.
- **`Chart`: token `'muted'` en `CHART_COLOR_TOKENS`.** Para series de referencia o auxiliares en
  `ChartConfig`. Es un tono de `base-content` (la mezcla de `text-base-content/65`), nunca blanco
  puro, con al menos 3:1 de contraste sobre `base-100` en claro y en oscuro. Los tokens existentes
  no cambian.

## [0.10.0] - 2026-11-03

### Added

- **`Alert`: prop `live?: 'assertive' | 'polite' | 'off'`.** Reemplaza el `role` que sale de
  `variant`: `assertive` → `role="alert"`, `polite` → `role="status"`, `off` → sin `role`. Usa
  `assertive` para el resultado de una acción recién hecha y `off` para los avisos persistentes,
  que con el default se anunciarían cada vez que se monta la vista. Sin `live`, el DOM no cambia.
- **`NavigationBar` y `NavigationBarItem`: navegación principal entre secciones.** `NavigationBar`
  renderiza un `<nav>` con `aria-label` obligatorio por tipos. Cada ítem mide al menos 56px, siempre
  muestra su texto y acepta `asChild` para usar el `Link` de tu router. El ítem `active` lleva
  `aria-current="page"` y una píldora detrás del ícono. El `badge` numérico exige `badgeLabel`, cuyo
  texto entra en el nombre accesible. Es server-safe. No se posiciona solo: el `fixed` va por
  `className`, y el componente ya aplica el padding de `env(safe-area-inset-bottom)`.
- **`Combobox`: `description` y `group` en `ComboboxOption`.** `description` es una segunda línea
  bajo el `label`, sobre todo para explicar por qué una opción está deshabilitada; entra en el nombre
  accesible y, en una opción deshabilitada, no se atenúa. `group` agrupa las opciones bajo un
  encabezado, en el orden en que aparece cada grupo; las opciones sin `group` van fuera de grupos. El
  filtro sigue buscando solo por `label`.
- **`SwitchField` y `CheckboxField`: `Switch` y `Checkbox` en una fila completa táctil.** La fila es
  un `<label>` de al menos 48px, con `label` obligatorio y `description` opcional en una segunda
  línea, enlazada con `aria-describedby`. `SwitchField` lleva el control a la derecha y
  `CheckboxField` a la izquierda. Aceptan los props del control que envuelven, que conserva su rol;
  `id` y `ref` van al control y `className` a la fila. Con `disabled`, la `description` no se atenúa:
  es el lugar para el motivo.
- **`Toggle`: botón con `aria-pressed`.** Acepta `pressed`, `defaultPressed` y `onPressedChange`, con
  `size` `sm`/`md`/`lg` (32/44/48px) y `icon` opcional. Sin `children`, `icon` y `aria-label` son
  obligatorios por tipos. `size="sm"` responde en 44px sin cambiar su aspecto; si mide menos de 44px
  de ancho, deja al menos 12px de separación con sus vecinos. Requiere el peer
  `@radix-ui/react-toggle`, que ya era necesario.
- **`Calendar`: props `size` y `renderDayContent`.** `size` acepta `sm` (36px, el default, sin
  cambios), `md` (44px) y `lg` (56px); `md` y `lg` necesitan 332px y 416px de ancho. `renderDayContent`
  dibuja contenido bajo el número y recibe la fecha y los `modifiers`. Ese contenido no entra en el
  nombre accesible del día: su equivalente textual va en `labels.labelDayButton`, de DayPicker. Con
  un `DayButton` propio, `renderDayContent` no se aplica.
- **`FileInput`: selector de archivos.** Un `input` nativo, oculto de forma accesible, con un botón
  que muestra el nombre de lo elegido. Acepta `accept`, `multiple`, `onFilesChange(files)`, `label`,
  `error`, `variant` y `size`, con textos en `chooseLabel` y `changeLabel`. Como el usuario puede elegir
  "todos los archivos", vuelve a validar contra `accept`, por extensión y MIME, y entrega lo que no
  pasa en `onReject(files)`. No lee los archivos ni incluye una zona para soltarlos.

### Fixed

- **`Calendar` y `DatePicker`: las flechas del teclado mueven el foco entre los días.** Antes, el
  foco se quedaba en el día inicial al pulsarlas. Si pasas un `DayButton` propio en `components`, tu
  botón debe enfocarse cuando `modifiers.focused` sea verdadero.
- **`TabsList` se desplaza en horizontal cuando no entra.** Antes, 5 pestañas de texto desbordaban su
  contenedor en un teléfono. Ahora la lista no pasa del ancho disponible y se desplaza sin barra
  visible, con la pestaña activa siempre a la vista al cambiar de valor. Cuando entra, no cambia
  nada.

## [0.9.2] - 2026-11-03

### Fixed

- **`Calendar` mezcla la prop `components` con los componentes del DS.** Antes, pasar `components`
  reemplazaba todos: con solo un `DayButton` propio se perdían las flechas y el `Chevron` del DS, y
  con ellas el área táctil de 44px. Ahora lo que pases gana clave por clave y el resto sigue siendo
  del DS. **Migración:** si pasabas `components` parcial y contabas con los componentes por defecto
  de DayPicker en las demás claves, pásalos explícitamente.

## [0.9.1] - 2026-11-03

### Fixed

- **Paginación de `DataTable` y flechas de `Calendar` con área táctil de 44px.** Los botones de
  paginación extienden su área en vertical y las flechas de `Calendar`, también dentro de
  `DatePicker`, en las dos direcciones. El aspecto no cambia. Los días de `Calendar` siguen en
  36px: son una excepción documentada por ser una grilla contigua.

## [0.9.0] - 2026-11-02

### Changed

- **El paquete se publica en el registro público de npm.** Desde 0.9.0 se instala sin
  token ni configuración de `.npmrc`. GitHub Packages queda congelado: las versiones hasta 0.8.0
  siguen allí, pero las nuevas salen solo en npm. **Migración:**
  1. Quita del `.npmrc` de tu proyecto las dos líneas de `@abelardo-salazar`
     (`@abelardo-salazar:registry=https://npm.pkg.github.com` y
     `//npm.pkg.github.com/:_authToken=...`) antes de instalar la versión nueva. Si las dejas,
     npm sigue buscando el paquete en GitHub Packages y no encuentra la versión nueva.
  2. Instala la versión nueva con `npm install @abelardo-salazar/core-ui-design-system@latest`.
     El `package-lock.json` se regenera con la entrada del paquete apuntando a
     `registry.npmjs.org`; commitea ese cambio. Si tu CI tenía un token de GitHub Packages solo
     para este paquete, ya no hace falta.

  Para seguir en 0.8.0 o una anterior no hay nada que cambiar: siguen en GitHub Packages, con el
  mismo `.npmrc` y token.

## [0.8.0] - 2026-11-01

### Added

- **`./fonts.css`: la fuente Ubuntu autoalojada.** Nuevo export con las reglas `@font-face` de
  Ubuntu (pesos 300, 400, 500 y 700, normal e itálica) y sus archivos woff2 dentro del paquete,
  sin peticiones a terceros. Para proyectos con Tailwind que importan `./tailwind.css` y quieren
  Ubuntu sin `next/font`: se importa después de `./tailwind.css`. Funciona con `@tailwindcss/vite`
  y `@tailwindcss/postcss`; con `@tailwindcss/cli` las rutas de los archivos quedan rotas. Ver
  README § Setup Inicial.

### Changed

- **`style.css` ya no hace peticiones a Google Fonts.** Incluye Ubuntu autoalojada, con las mismas
  variantes que cargaba antes, así que el aspecto no cambia. Antes cada visita mandaba su IP a
  Google. **Migración:** nada que cambiar. Si tu CSP permitía `fonts.googleapis.com` y
  `fonts.gstatic.com` solo por este paquete, puedes quitarlos.

### Fixed

- **El paquete incluía archivos del proyecto de ejemplo de Vite y Storybook**: `dist/App.d.ts`,
  `dist/main.d.ts`, `dist/stories/` (declaraciones de `Button`, `Header` y `Page` de ejemplo, que
  no son los componentes del DS) y `dist/vite.svg`. Ya no se publican. No formaban parte de la API:
  no se exportaban ni se podían importar por el mapa `exports`. Con ellos, `style.css` deja de
  generar 11 utilidades de Tailwind que solo usaba ese ejemplo (colores de acento y secundario,
  una sombra, un margen y transiciones, entre otras); la lista está en el [PR #82](https://github.com/abelardo-salazar/core-ui-design-system/pull/82). Los componentes
  no las usan. **Migración:** solo si un proyecto sin Tailwind usaba alguna de ellas en su propio
  código, tiene que definirla él.

## [0.7.1] - 2026-11-01

### Added

- **Licencia MIT.** El paquete se publica bajo MIT: `LICENSE` en el paquete y
  `"license": "MIT"` en `package.json`. Antes no declaraba licencia.

### Fixed

- **Avisos de licencia de las dependencias empaquetadas.** El paquete redistribuye en
  `dist/node_modules` código de terceros (recharts, d3, date-fns, entre otros) sin sus avisos de
  copyright, que sus licencias exigen. Ahora vienen en `dist/THIRD-PARTY-NOTICES.txt`, con el
  nombre, la versión, la licencia y el texto de licencia de cada paquete. **Migración:** nada que
  cambiar; quien audite licencias del paquete encuentra los avisos en ese archivo.

## [0.7.0] - 2026-10-16

### Added

- **`Combobox`: `listVisibility`** (`'always'` | `'focus'` | `'query'`, default `'always'`),
  solo con `mode="inline"`; con el popover no compila. Decide cuándo se ve la lista:
  `'focus'`, mientras el buscador tiene el foco; `'query'`, mientras tiene el foco y hay texto.
  Pensado para un `Sheet` inferior, donde una lista larga siempre abierta hace scroll dentro de
  `SheetBody`. Con `'focus'` y `'query'`:
  - `aria-expanded` del buscador refleja si la lista se ve.
  - Al elegir una opción en modo múltiple, el texto se vacía y el foco se queda en el buscador
    (con `'query'`, la lista se oculta).
  - Al perder el foco, la lista se oculta. El mensaje de vacío solo aparece con la lista visible.
  - Con la lista visible, Escape la oculta sin cerrar el `Sheet` o `Dialog` que la contiene; el
    siguiente Escape lo cierra. No hace falta `onEscapeKeyDown` en el contenedor.
  - En modo único, el valor elegido se muestra como `Chip`, y su ✕ vacía el valor (`''`).

  Tipos nuevos: `ComboboxListVisibility` y `ComboboxModeProps`. `mode` sin `listVisibility`
  acepta lo mismo que antes, también un valor dinámico (`mode={modo}`).

### Changed

- **`Combobox`: los Chips del modo múltiple siguen el `size`** del Combobox (antes, siempre
  `sm`). En `md`, el ✕ pasa de 24 a 32px de alto; en `lg`, a 44px. Con un Chip, el campo del
  popover en `lg` mide 53px en vez de 48 (en `sm` y `md` no cambia: 32 y 44px). **Migración:**
  nada que cambiar en el código; revisar la alineación de un Combobox múltiple `lg` en una fila
  con otros campos `lg`.

## [0.6.0] - 2026-10-16

### Added

- **`./tailwind.css`**: hoja de estilos para consumidores con Tailwind v4 (4.1 o posterior).
  Trae los tokens del DS (`@theme`), las capas base y el plugin `tailwindcss-animate`, sin
  compilar: la compila el Tailwind del consumidor, en una sola compilación, junto con sus
  propias clases. Se importa después de Tailwind:

  ```css
  @import 'tailwindcss';
  @import '@abelardo-salazar/core-ui-design-system/tailwind.css';
  ```

  Las clases que usan los componentes del DS se detectan solas; no hace falta un `@source`
  hacia `node_modules`. Además, las utilidades de los tokens quedan disponibles para el código
  del consumidor, con opacidad incluida (`bg-primary/5`, `text-base-content/65`).

  No incluye la fuente: `./style.css` importa Ubuntu desde Google Fonts, `./tailwind.css` no.
  El token `--font-sans` sigue apuntando a `'Ubuntu'`, así que la fuente la carga el
  consumidor: con su propio `@import` de Google Fonts, o con `next/font` exponiendo la fuente
  en `--font-sans` (ver README § Setup Inicial).

### Fixed

- **Consumidores con Tailwind que importaban `./style.css`**: `style.css` ya viene compilado,
  y junto al Tailwind del consumidor quedaban dos compilaciones que el bundler (Next, por
  ejemplo) fusiona en las mismas capas. Una utilidad que el consumidor también usaba pisaba a
  la variante responsive del DS: `Container` no pasaba a `md:px-8`, `Heading` no crecía a
  `lg:text-5xl` y `SheetHeader` no se alineaba a la izquierda desde `sm`. Las clases de tokens
  que solo usaba el consumidor (`bg-primary/5`) no se generaban. Con `./tailwind.css` todo sale
  de una sola compilación.
- **`SkipToContent`**: el z-index por defecto pasa de `z-50` a `z-60`. Con `z-50` empataba con
  una cabecera fija `z-50` y, como la cabecera va después en el DOM, tapaba el enlace al
  recibir el foco. Ahora queda por encima. También queda por encima de los overlays `z-50`
  (`Dialog`, `Sheet`, `Popover`…), lo que no cambia nada en la práctica: el enlace se usa al
  cargar la página, sin un modal abierto. `className` sigue pudiendo cambiar el z-index
  (`className="z-10"`). **Migración:** si se había agregado un override para subirlo sobre la
  cabecera, ya se puede quitar.

### Instalación

- `tailwindcss-animate` pasa a `dependencies`: se instala con el DS. Si el proyecto lo tenía
  instalado solo para el DS, puede quitarlo.
- `tailwindcss` (`>=4.1`) es peer opcional: hace falta solo para usar `./tailwind.css`.

### Migración

- **Con Tailwind v4**: reemplazar `import '@abelardo-salazar/core-ui-design-system/style.css'`
  por el `@import` de `./tailwind.css` en la hoja de estilos global, después de
  `@import 'tailwindcss'`, y cargar la fuente Ubuntu. Quitar un `@source` hacia el paquete si
  se había agregado para generar sus clases. No importar las dos hojas a la vez: se vuelve al
  problema de las dos compilaciones.
- **Sin Tailwind**: nada cambia; `./style.css` no tiene cambios funcionales.

## [0.5.0] - 2026-10-15

### Instalación

Dos peers nuevos: `@radix-ui/react-toggle-group@^1.1.20` (lo usa `ToggleGroup`) y `cmdk@^1.1.1`
(lo usa `Combobox`; depende de `@radix-ui/react-dialog`, que ya es peer):

```bash
npm install @radix-ui/react-toggle-group@^1.1.20 cmdk@^1.1.1
```

Antes de actualizar, revisar **Changed**: hay cambios incompatibles en las alturas de `Button`,
`Input` y `Select`, en los tipos de `Input` y en `Badge`.

### Added

- **`Combobox`**: campo de selección con buscador sobre `cmdk`. Client component.
  - API por datos: `options: { value: string; label: string; disabled?: boolean }[]`. Modo
    único (default) con `value`/`defaultValue`/`onValueChange` de tipo `string` (`''` sin
    valor); con `multiple`, de tipo `string[]`. Elegir la opción actual en modo único no la
    deselecciona.
  - `mode?: 'popover' | 'inline'` (default `'popover'`). En popover, un disparador con el
    estilo de `Select` abre el buscador y la lista; en modo único, elegir cierra el popover y
    devuelve el foco al disparador; en múltiple, queda abierto. Escape cierra y devuelve el
    foco. En línea, buscador y lista siempre visibles. **Dentro de un `Sheet` o `Dialog`, usar
    `mode="inline"`.**
  - Múltiple: las opciones elegidas se muestran como `Chip` con ✕, fuera del botón (encima del
    buscador en línea). Al quitar uno, el foco pasa al Chip siguiente o, si no hay, al botón
    (al buscador en línea).
  - Filtro: busca el texto en cualquier parte de la etiqueta, sin distinguir mayúsculas ni
    acentos ("mexico" encuentra "México"), y conserva el orden de `options`. No es
    configurable.
  - Etiqueta: `label: string` dibuja la etiqueta visible, con el estilo de la de `Input`, o
    `aria-label: string` nombra el campo sin etiqueta visible. Hace falta una de las dos, no
    las dos (lo exigen los tipos). El disparador anuncia la etiqueta y el valor actual
    ("País, México"); el popover, el buscador y la lista toman el nombre de la etiqueta. La
    asociación ya viene en el HTML del servidor y sigue los cambios de `label`. Un clic en la
    etiqueta abre el popover o, en línea, enfoca el buscador. `id` va en el botón (en línea,
    en el contenedor) y no se usa para etiquetar.
  - Las opciones elegidas llevan `aria-checked="true"` (`aria-selected` marca la opción
    resaltada).
  - `size?: 'sm' | 'md' | 'lg'` (32 / 44 / 48px, alineado con `Input` y `Select`; default
    `'md'`). `disabled` deshabilita el disparador, el buscador y los Chips.
  - Textos configurables, en inglés por defecto: `placeholder` (`"Select..."`),
    `searchPlaceholder` (`"Search..."`), `emptyLabel` (`"No results."`) y
    `removeLabel: (label) => string` (`Remove ${label}`).
  - Fuera de esta versión: búsqueda asíncrona, estado de carga y grupos.

- **`ToggleGroup` y `ToggleGroupItem`**: un grupo de opciones que cambian un valor (una vista,
  un filtro); para cambiar qué panel se ve, `Tabs`. Client component.
  - `type="single"`: `radiogroup` con ítems `radio`. Una vez elegido un valor, siempre hay uno:
    el clic sobre el ítem activo no lo desactiva y `onValueChange` nunca recibe `''`, en modo
    controlado y no controlado. `type="multiple"`: `toolbar` con `aria-pressed`; puede quedar
    vacío. Acepta `value`/`defaultValue`/`onValueChange` con los tipos de Radix según `type`.
  - Teclado: un solo punto de tabulación; las flechas mueven el foco sin seleccionar y Space o
    Enter seleccionan. En modo único esto se aparta a propósito del patrón de radio de ARIA
    (donde la flecha también selecciona): cambiar el valor suele disparar una consulta, y
    recorrer las opciones no debe disparar una por cada una.
  - `size?: 'sm' | 'md' | 'lg'` (32 / 44 / 48px, la escala de `Button`; default `'md'`) en el
    grupo, que lo pasa a sus ítems; un ítem puede sobrescribirlo. El grupo mide lo mismo que sus
    ítems, así que queda alineado con un `Button` del mismo `size`.
  - Estilo del segmento de `Tabs`: fondo `bg-base-200` e ítem activo `bg-primary`.
  - Los ítems de solo ícono necesitan `aria-label`. `orientation`, `disabled` y `loop` pasan
    directo a Radix.

- **`EmptyState`**, compuesto por `EmptyStateIcon`, `EmptyStateTitle`, `EmptyStateDescription` y
  `EmptyStateActions`, todos server-safe. `size?: 'sm' | 'md'` (default `'md'`): `sm` para
  tablas y tarjetas, `md` para una página. `EmptyStateTitle` renderiza un `p` y acepta
  `as="h2"`…`"h6"` cuando el estado vacío encabeza una sección. El ícono es decorativo
  (`aria-hidden`). La raíz no tiene `role`: si el estado vacío aparece tras una acción (un
  filtro sin resultados), anunciarlo con `announce()`. El `className` de la raíz gana sobre el
  padding de `size`; en las partes, en cambio, los ajustes de `sm` ganan sobre el `className`
  (para cambiarlos, usar la misma variante: `group-data-[size=sm]/empty-state:…`).

- **`DataTable` gana `emptyState?: React.ReactNode`** para reemplazar el contenido de la fila
  vacía. Por defecto es un `EmptyState` `sm` con el título "No results." (ver Changed).

- **Textos por defecto configurables por prop**, todos opcionales y con el valor por defecto en
  inglés. Sin proveedor global: cada componente recibe sus textos, así los server-safe lo siguen
  siendo.
  - `SheetContent` y `DialogContent`: `closeLabel` (nombre accesible de la ✕, default `"Close"`).
  - `QuantityStepper`: `decrementLabel` / `incrementLabel` (default `"Decrease quantity"` /
    `"Increase quantity"`).
  - `DatePicker`: `dialogLabel` (nombre accesible del popover, default `"Choose date"`) y
    `locale` (`Locale` de `date-fns`), que se aplica a la fecha del disparador y al calendario
    (meses y días). Antes la fecha siempre salía en inglés. Con un locale de `date-fns`, las
    etiquetas de navegación del calendario ("Go to the Next Month") quedan en inglés; los
    locales del subpath `/locale` (ver abajo) también las traducen y se aceptan igual.
  - `DataTable`: `previousLabel` (default `"Previous"`), `nextLabel` (default `"Next"`) y
    `pageLabel: (page, total) => string` (default `Page X of Y`; `page` empieza en 1).

- **Subpath `@abelardo-salazar/core-ui-design-system/locale`**: reexporta los locales de
  DayPicker, que son los de `date-fns` con meses y etiquetas de navegación traducidos
  (`import { es } from '@abelardo-salazar/core-ui-design-system/locale'`). Se pasan al `locale`
  de `DatePicker` o `Calendar`. Son datos, sin `'use client'`: se pueden importar desde un
  Server Component, pero no pasarse desde ahí como prop a `DatePicker` o `Calendar` (contienen
  funciones): importarlos en el componente cliente. Solo se empaquetan los locales que se
  importan. Si la app importaba desde
  `@daypicker/react/locale/...`, conviene cambiar el import por este subpath y quitar esa
  dependencia (con pnpm no se resolvía, y su versión podía no coincidir con la del DS).

- **`announce(message, { politeness?: 'polite' | 'assertive' })`**: anuncia un mensaje a los
  lectores de pantalla sin montar nada (default `'polite'`). La región no queda oculta con un
  `Dialog` o `Sheet` abierto; no se ha probado con un lector de pantalla real. No depende de
  que se haya importado el CSS del paquete. Repetir el mismo mensaje lo vuelve a anunciar, el
  texto se borra solo a los pocos segundos y en el servidor no hace nada. Pensado para
  confirmaciones ("Producto agregado") y resultados de acciones que no mueven el foco. Un
  `Alert` `info`/`success` que se monta dinámicamente no se anuncia: para eso, `announce()` o
  dejar el `Alert` montado y cambiar su contenido.

- **`VisuallyHidden`**: oculta contenido a la vista y lo deja disponible para los lectores de
  pantalla. Renderiza un `span`; `as` cambia el elemento (por ejemplo, `as="div"` para envolver
  un `SheetTitle` o `DialogTitle` que el diseño no muestra). Server-safe.

- **`SheetBody`: zona con scroll del `Sheet`.** Se coloca entre `SheetHeader` y `SheetFooter`:
  el contenido largo hace scroll dentro del body y header y footer quedan siempre visibles, en
  los cuatro lados. `top` y `bottom` ocupan como máximo el 85% del alto. Sin `SheetBody` el
  panel entero hace scroll y la ✕ se desplaza con el contenido; para fijar header y footer,
  envolver el bloque central en `<SheetBody>`. El panel y la ✕ respetan el safe area de los
  bordes que tocan el viewport si la app declara `viewportFit: 'cover'`.

- **`Input` gana un botón de limpiar: `clearable`, `onClear?: () => void` y `clearLabel?: string`**
  (`aria-label` del botón, default `"Clear"`). Vaciar el campo dispara el `onChange` del
  consumidor (modo controlado, no controlado y `register` de react-hook-form); después se llama a
  `onClear` y el foco vuelve al input. El botón solo se ve mientras el campo tiene valor, también
  tras `reset()`/`setValue()` de RHF, y no aparece con `disabled` ni `readOnly`. No limpia con
  Escape, para no interferir con el cierre de un `Dialog`/`Sheet`. `endIcon` no se admite junto
  con `clearable`, y `onClear`/`clearLabel` no se admiten sin él (ver Changed). Los contenedores
  de `startIcon`/`endIcon` ganan `aria-hidden="true"`.

- **`Chip` gana `size?: 'sm' | 'md' | 'lg'`** (default `'sm'`, el aspecto de siempre). `md` mide
  32px de alto y `lg` 44px, el tamaño táctil, también en su área de respuesta.

- **`Badge` gana una escala de tamaños propia: `size?: 'sm' | 'md' | 'lg' | 'icon'`** (default
  `'sm'`): `sm` ≈ 22px de alto, `md` ≈ 26px, `lg` ≈ 30px e `icon` = 24px exactos (cuadrado, para
  un ícono o un número corto). Ver Changed: el alto por defecto cambia.

- **`Badge` gana `interactive?: boolean`** (default `false`). Con `interactive`, `Badge`
  renderiza un `<button type="button">` real (foco, Enter/Space y `disabled` nativos) en vez de
  un `<div>`, con cursor, hover y anillo de foco. Debe ser un literal (`interactive`,
  `interactive={false}` u omitido), no un `boolean` dinámico: ver el README. `badgeVariants`
  acepta `interactive: true` para dar el mismo aspecto a un `<a>`/`Link` propio. Un `Badge`
  interactivo mide ~22px y no cumple el objetivo táctil de 44px: es para usos incidentales (una
  etiqueta que abre algo); para filtros y controles táctiles, `Chip` en `size="lg"`.

- **`Button` gana `shape?: 'default' | 'pill'`** (default `'default'`). `shape="pill"` redondea
  por completo; con `size="icon"` da un círculo de 44x44. El anillo de foco sigue la forma.

### Changed

- **Rompe: `Button` `size="md"`, `Input` `size="md"` y el trigger de `Select` pasan de 40px a
  44px de alto**, alineados con `Button` `size="icon"` (44px) en una misma fila. `sm` (32px) y
  `lg` (48px) no cambian. Para recuperar el alto anterior en un uso puntual: `className="h-10"`.

- **Rompe: `InputProps` pasa de `interface` a unión discriminada por `clearable`.** El uso de
  `<Input>` no cambia (`endIcon` sin `clearable` compila igual), pero hay dos casos que sí:
  - `interface X extends InputProps` deja de compilar (una interface no puede extender una
    unión). Migrar a `interface X extends InputBaseProps` (exportada).
  - `Omit<InputProps, K>` sigue compilando, pero en silencio pierde la exclusión
    `clearable`/`endIcon`: `Omit` no reparte sobre uniones. Migrar a un Omit por rama,
    `type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never`,
    o a `Omit<InputBaseProps, K>` si no hacen falta `clearable`/`endIcon`.

- **Rompe: el alto por defecto de `Badge` pasa de 32px a ~22px.** En 0.4.4 `size` no tenía
  efecto (ver Fixed) y todo `Badge` medía 32px; ahora el default es `sm`, de la escala propia de
  `Badge`. Para recuperar el aspecto anterior: `<Badge size="lg">` (~30px) o
  `<Badge className="h-8 px-3">`.

- **Rompe: `<Badge onClick={fn}>` sin `interactive` ya no compila** (tampoco `disabled` ni
  `type`). Antes el click funcionaba sobre un `<div>` sin foco por teclado ni semántica de
  botón. Migrar a `<Badge interactive onClick={fn}>`.

- **Rompe: sin `interactive`, `Badge` ya no tiene cursor, hover ni anillo de foco.** Sobre un
  `<div>` no enfocable el anillo nunca se veía. Si un `Badge` debe reaccionar al puntero, usar
  `interactive`; para conservar solo el aspecto, agregar las clases con `className`.

- **Los textos por defecto de `DataTable` pasan a inglés.** `searchPlaceholder` (también nombre
  accesible de la búsqueda) pasa de `"Buscar..."` a `"Search..."`; el estado vacío, de
  "Sin resultados." a "No results."; la paginación, de "Anterior" / "Siguiente" /
  "Página X de Y" a "Previous" / "Next" / "Page X of Y". Para conservar los textos en
  español: `searchPlaceholder="Buscar..."`, `previousLabel="Anterior"`, `nextLabel="Siguiente"`,
  ``pageLabel={(page, total) => `Página ${page} de ${total}`}`` y un `emptyState` propio. Los
  tests que buscaban esos textos deben actualizarse.

- **El estado vacío por defecto de `DataTable` cambia de aspecto.** El texto ahora se ve como
  título (semibold, color de texto base) en vez de texto gris, y la fila es algo más alta. Para
  conservar el aspecto anterior, pasar un `emptyState` propio, por ejemplo
  `<span className="text-base-content/65">No results.</span>`.

- **`SheetContent` ahora separa sus hijos con 16px.** Quien compensaba la separación a mano (por
  ejemplo, con `py-4` en el bloque central) verá el espacio duplicado y debería quitar ese
  padding.

### Fixed

- **Importar un componente ya no incluye el DS entero en el bundle del cliente.** En 0.4.4 el
  paquete no declaraba `sideEffects`, así que el bundler no podía descartar los módulos sin
  usar: en una app Next (webpack), `import { Button }` sumaba unos 270 kB de JS con el resto de
  los componentes; ahora suma unos 33 kB. No hay que cambiar nada en la app. El CSS
  (`import '@abelardo-salazar/core-ui-design-system/style.css'`) se sigue incluyendo.

- **Halo blanco alrededor del anillo de foco en modo oscuro.** Al enfocar con el teclado un
  control (`Button`, `Input`, `Textarea`, `Select`, `Tabs`, `Chip`, el botón de orden de
  `DataTable`…), aparecía una franja blanca de 2px entre el control y el anillo. Ahora la
  separación toma el color de fondo del tema (`base-100`). Sobre otra superficie, un
  `ring-offset-<color>` en el `className` sigue ganando (por ejemplo,
  `focus-visible:ring-offset-base-200` para un control sobre `bg-base-200`).

- **La ✕ de `Dialog` y de `Sheet` mostraba el anillo de foco también al hacer clic.** Ahora
  aparece solo al enfocarla con el teclado y se dibuja dentro del área táctil.

- **El título de `SheetHeader` podía quedar debajo de la ✕** cuando era largo. Ahora el header
  reserva el espacio de la ✕, también con muesca.

- **`Image` podía quedarse invisible para siempre.** Con la imagen en caché y el navegador
  ocupado, o con renderizado en servidor (Next.js) cuando la imagen terminaba de cargar o fallaba
  antes de la hidratación, el resultado se perdía: no se veía la imagen ni el `fallback`, solo el
  `Skeleton`. Ahora el resultado se conserva siempre, y `onLoad`/`onError` se llaman también en
  esos casos, una sola vez por `src` (cuando el evento llegó antes de la hidratación, `Image` lo
  vuelve a disparar y `event.nativeEvent.isTrusted` es `false`). `Image` sin `src` muestra el
  `fallback` (o nada, si no hay `fallback`) y llama a `onError`, en lugar de quedarse en el
  `Skeleton`.

- **`DatePicker` abre el calendario en el mes de la fecha elegida.** Antes abría siempre en el mes
  actual, aunque `date` estuviera en otro mes. Sin `date`, sigue abriendo en el mes actual.

- **El área táctil de `Chip` era solo su texto.** Tocar la píldora fuera del texto no hacía nada
  (ni en el cuerpo con `pressed`/`onPressedChange` ni junto a la ✕ de `onRemove`). Ahora el
  cuerpo y la ✕ responden en todo el alto de la píldora hasta su borde, sin salirse de su
  contorno redondeado. El aspecto de `size="sm"` (el de siempre) no cambia.

- **La prop `size` de `Badge` no tenía efecto**: todos los tamaños daban el mismo resultado.
  Ahora aplica la escala propia de `Badge` (ver Added y Changed).

- **`SkipToContent` ignoraba sus `children`.** Ahora los usa como texto del enlace (sin
  `children`, sigue diciendo `"Skip to content"`).

## [0.4.4] - 2026-10-04

### Fixed

- **`Checkbox`, `Switch` y `Badge` usaban `ring-ring`, una clase que no resuelve a ningún
  color** — `--ring`/`--color-ring` no están definidos en el sistema de tokens de este DS (es
  un resabio de la plantilla original de shadcn/ui, nunca traducido). En la práctica, `Checkbox`
  y `Switch` no mostraban ningún anillo de foco visible al navegar por teclado (falla de WCAG
  2.4.7 en dos controles de formulario centrales). Ahora usan `ring-primary`, la convención ya
  dominante en el resto del DS (`Button`, `Input`, `Select`, `Tabs`, `Dialog`, `DataTable`, etc.).

## [0.4.3] - 2026-09-12

### Fixed

- **`Button` sin `'use client'` rompía `next build` en el uso más inocente posible de `asChild`.**
  El hallazgo vino de un consumidor externo real: reprodujo `<Button asChild><a href="/">Ir</a></Button>`
  — **sin** `onClick`, **sin** `disabled`, **sin** `isLoading` — contra un Server Component real y
  `next build` falló con `Error: Event handlers cannot be passed to Client Component props`,
  apuntando puntualmente a `onClick: function onClick`.

  **Mecanismo (nuevo, distinto al de `0.3.15`/`0.4.1`):** dentro del branch `asChild` de
  `Button.tsx`, `handleClick` se construye **incondicionalmente** y se cuelga siempre de
  `onClick={handleClick}` sobre `Comp` (`Slot`) — ninguna combinación de props lo evita. Es la
  misma función que bloquea la interacción cuando el botón está `disabled`/`isLoading` (fix de
  una auditoría anterior sobre `asChild`); esa lógica es inherentemente de cliente, así que
  `Button` no podía seguir siendo server-safe tal como estaba diseñado. La rama nativa (sin
  `asChild`) es segura hoy sin `onClick` propio — `onClick={onClick}` reenvía `undefined` si el
  consumidor no pasa nada, y `undefined` sí es serializable —, pero al vivir en el mismo
  archivo hereda la directiva igual.

  **Fix:** `'use client'` en `src/components/Button/Button.tsx`, registrado en
  `scripts/client-entry-points.mjs`. No se tocó la lógica interna de `Button` (el guard de
  `disabled`/`isLoading`, `Slottable`, etc.) — es exclusivamente la directiva.

  **`Badge` quedó evaluado y descartado de este fix**, con el mismo método (reproducido sin
  `onClick` contra un Server Component real: compila limpio). Es pura passthrough de props —
  nunca construye una función propia —, mismo perfil de riesgo que `Card`/`Alert`/`Typography`
  (solo romperían si el consumidor les pasa un handler propio desde un Server Component, lo
  cual es un error del consumidor, no del componente). Queda para una tarea futura junto con
  esos otros, no agrupado con este fix.

  **Versiones publicadas afectadas: todas las que incluyen `Button` con `asChild`** (desde su
  introducción). Si consumes `Button` con `asChild` desde un Server Component de Next.js App
  Router, actualiza a `0.4.3`.

### Chore

- El guardrail `scripts/verify-client-directives.mjs` gana un nuevo chequeo en su modo por
  defecto (mismo criterio de severidad: falla el build, no es solo un warning): detecta un
  archivo `.tsx` de `src/components/` sin `'use client'` que (a) declara una función
  localmente (`const nombre = (...) => {...}` o `function nombre(...) {...}`) y (b) usa ese
  mismo identificador como valor de un prop con forma de handler (`/^on[A-Z]/`) en algún punto
  del archivo — el patrón exacto que tenía `Button` (`handleClick` definido y después usado en
  `onClick={handleClick}`), a diferencia de un passthrough seguro como `onClick={onClick}`
  (ahí el identificador es un prop desestructurado, no una función declarada en el archivo).
  Heurística estática, no perfecta (no cubre `useCallback`/wrappers, y puede requerir juicio
  humano en falsos positivos) — corrida como regresión contra los componentes existentes: no
  generó falsos positivos y, restaurada al estado pre-fix, sí detectó `Button`. El check de
  `0.3.15` solo validaba que `CLIENT_ENTRY_POINTS` estuviera sincronizado con quién _ya_
  declara `'use client'`; este cubre el caso de un componente que _debería_ declararlo pero no
  lo hace.

### Acción recomendada

Si usas `Button` con `asChild` desde un Server Component (Next.js App Router u otro entorno
RSC), actualiza a `0.4.3`.

## [0.4.2] - 2026-09-06

### Fixed

- **`@tanstack/react-table` estaba pineado a la versión exacta `9.1.2` en
  `peerDependencies`**, así que cualquier consumidor con una versión más nueva instalada
  (el registro ya publicó `9.2.4`) fallaba el `npm install` con `ERESOLVE`. Ahora es `^9.1.2`
  — mismo estilo caret que el resto de los peers. El pin exacto había sido cautela por lo
  nueva que era la v9 al integrarla; verificado que `9.2.4` pasa la suite completa (test,
  build, tsc, lint) sin cambios en `DataTable`, la API que usa (`useTable`, `tableFeatures`,
  `table.state`, `row.getAllCells`, `columnFilteringFeature`/`globalFilteringFeature`) no
  cambió entre `9.1.2` y `9.2.4`.

### Chore

- `package-lock.json`: sincronizada la versión raíz (había quedado en `0.3.15`; los releases
  `0.4.0`/`0.4.1` no la actualizaron).

## [0.4.1] - 2026-09-06

### Fixed

- **El barrel raíz publicado (`dist/index.js`) arrastraba `recharts` y dejaba de ser seguro
  para React Server Components.**
  `recharts` (`ResponsiveContainer.js`) llama `createContext(...)` a nivel de módulo, y
  `createContext` no existe en el entorno `react-server` de Next.js. Cualquier consumidor del
  App Router que importara **cualquier cosa** del paquete desde un Server Component —
  `Container`, `Badge`, `Card`, lo que sea, sin tocar `Chart` para nada — se topaba con
  `TypeError: (0 , f.createContext) is not a function` al hacer `next build` ("Failed to
  collect page data"). No era un problema de `Chart`: era el paquete entero roto para RSC.

  **Mecanismo (nuevo, distinto al de `0.3.15`):** `src/components/Chart/ChartPrimitives.ts`
  era el único archivo de todo `src/components/` que es 100 % re-export sin código propio
  (`export { BarChart, ... } from 'recharts'`). Rollup, en vez de darle su propio chunk
  preservado bajo `dist/components/Chart/`, lo **plegó dentro de `dist/index.js`** — metiendo
  16 imports directos a submódulos de `recharts` (ninguno con `'use client'`) en el archivo
  que todo consumidor importa. El guardrail de `'use client'` de `0.3.15` nunca lo detectó:
  solo escanea `src/components/*.tsx` contra su `dist/` correspondiente, jamás miró
  `dist/index.js`. Cada componente de `Chart` por separado (`ChartContainer.js`, etc.) tenía
  su directiva correcta — el archivo inseguro era el barrel.

  **Fix:** `Chart` sale del barrel raíz y pasa a un segundo entry point de build, expuesto
  como el subpath `./charts`:

  ```tsx
  // antes (0.4.0) — rompía el paquete entero para RSC
  import { ChartContainer, BarChart } from '@abelardo-salazar/core-ui-design-system';

  // ahora (0.4.1+)
  import { ChartContainer, BarChart } from '@abelardo-salazar/core-ui-design-system/charts';
  ```

  `dist/index.js` queda 100 % libre de `recharts` (verificado: `head -1` ya no es un import
  de `recharts`, y `grep recharts dist/index.js` da 0). `dist/charts.js` lleva `'use client'`
  en su cabecera — es client-only completo, no necesita el tratamiento granular por
  componente del barrel. **No se tocó el comportamiento de ningún componente de `Chart`**: es
  exclusivamente una reestructuración de build/exports.

  **Versiones publicadas afectadas: `0.4.0` únicamente.** `Chart` no existía en ninguna
  versión publicada anterior, así que `0.3.x` y previas no están afectadas por este bug.

### Chore

- El guardrail `scripts/verify-client-directives.mjs` gana un modo `--post-build` (corre
  después de `vite build`, dentro de `npm run build`): recorre el grafo de imports relativos
  alcanzables desde `dist/index.js` y falla si alguno importa `recharts`. El check de
  `0.3.15` validaba `src/components/*.tsx` → su `dist/`; este valida el barrel raíz, que es
  el archivo que un consumidor real importa y el que estaba roto.

### Docs

- `README.md`: documentado el nuevo patrón de import — `Chart` desde
  `@abelardo-salazar/core-ui-design-system/charts`, separado del import principal.

### Acción recomendada

Si instalaste `@abelardo-salazar/core-ui-design-system@0.4.0` y lo consumes desde Next.js App
Router (o cualquier entorno RSC), actualiza a `0.4.1`. Si usas `Chart`, además cambia el
import a `@abelardo-salazar/core-ui-design-system/charts`.

## [0.4.0] - 2026-08-31

### Added

- **`Alert`** — aviso inline persistente (no-modal), variantes `info`/`success`/`warning`/`error`, subcomponentes `<AlertTitle>` y `<AlertDescription>`.
- **`DropdownMenu`** — menú de acciones sobre Radix: items normales, checkbox, radio group, label y separador.
- **`Tabs`** — navegación por pestañas sobre Radix (`<Tabs>`, `<TabsList>`, `<TabsTrigger>`, `<TabsContent>`).
- **`Table`** — 8 primitivos HTML de tabla estilizados (`<Table>`, `<TableHeader>`, `<TableBody>`, `<TableFooter>`, `<TableRow>`, `<TableHead>`, `<TableCell>`, `<TableCaption>`).
- **`DataTable`** — tabla con sorting, filtro global y paginación sobre `@tanstack/react-table` v9.
- **`Chart`** — charts Bar/Line/Area/Pie/Ring sobre `recharts` (bundleado, no peerDependency); `ChartContainer`, `ChartTooltipContent`, `ChartLegendContent` + re-exports de recharts.
- **`QuantityStepper`** — control numérico +/- compuesto sobre `Button` e `Input`.

### Fixed

- **Áreas táctiles mínimas** en el cierre de `Dialog`/`Sheet`, el botón de quitar de `Chip` y los `Button` de solo icono.
- **`Tooltip` en táctil** — `TooltipContent` ya no se muestra en punteros gruesos (coarse-pointer), donde no hay hover y se disparaba de forma inconsistente.
- **`DataTable` — header de ordenamiento** ahora expone focus ring visible y color de icono `primary` al foco de teclado.
- **`Table` / `DataTable` — modo responsive** que colapsa la tabla a tarjetas por fila en viewports angostos, integrado en `DataTable`.

### Chore

- Resueltas las 26 vulnerabilidades de `npm audit` (todas en `devDependencies`; árbol publicado sin cambios).
- Agregado workflow de CI (GitHub Actions): lint, typecheck, build (con guardrail de `'use client'`), tests y `npm audit` en cada pull request y push a `main`.

### Docs

- Reescritura completa del `README.md`: contenido desactualizado corregido y componentes + `peerDependencies` faltantes documentados.

## [0.3.15] - No publicada (su contenido se incluyó en 0.4.0)

### Fixed

- **`'use client'` faltante en `dist/` para `Popover`, `Calendar`, `DatePicker` y `Progress`.**
  Estos cuatro componentes declaran `'use client'` en su código fuente, pero el build
  (`preserveModules` + reinyección manual vía `CLIENT_ENTRY_POINTS` en `vite.config.ts`) no
  los tenía registrados, así que la directiva se perdía en el `dist/` publicado. Cualquier
  consumidor de Next.js App Router que use alguno de estos componentes desde un Server
  Component se topa con el error estándar de RSC ("no se puede usar un hook / componente de
  cliente sin `'use client'`").

  **Versiones publicadas afectadas: `0.3.13` y `0.3.14`** (verificado extrayendo los tarballs
  reales del registro, no solo el historial de git). `0.3.12` y anteriores no están afectadas
  porque ninguno de estos cuatro componentes existía todavía en esa versión.

  `Chip` e `Image` tienen el mismo problema en el código fuente actual de `main`, pero
  **nunca llegaron a publicarse** (se agregaron después del último publish, `0.3.14`) — no
  hay ninguna versión en producción con `Chip`/`Image` rotos; salen arreglados desde su
  primer publish.

- **`@radix-ui/react-popover` y `@radix-ui/react-progress` vendorizados como copia privada
  dentro de `dist/node_modules/` en vez de resolverse como `peerDependency`.** Estaban en
  `peerDependencies` de `package.json` pero faltaban en `rollupOptions.external` de
  `vite.config.ts`, así que Rollup los empaquetaba dentro del propio `dist/` en vez de
  dejarlos como import externo. Esas copias vendorizadas, al pasar por el mismo pipeline de
  build, también perdían su `'use client'` original — mismo síntoma final (error de RSC),
  causa distinta. Afecta a las mismas versiones publicadas (`0.3.13`, `0.3.14`).

### Chore

- Agregado `scripts/verify-client-directives.mjs`, que corre como parte de `npm run build` y
  falla si algún componente con `'use client'` en su fuente no está registrado en
  `CLIENT_ENTRY_POINTS` — para que este bug no se repita silenciosamente en un futuro
  componente.

### Acción recomendada

Si instalaste `@abelardo-salazar/core-ui-design-system@0.3.13` o `@0.3.14` y usas `Popover`,
`Calendar`, `DatePicker` o `Progress` desde un Server Component, actualiza a `0.3.15` o
posterior.
