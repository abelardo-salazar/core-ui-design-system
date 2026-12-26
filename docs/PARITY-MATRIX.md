# Matriz de paridad Web ↔ Native

Comparativa entre `@abelardo-salazar/core-ui-design-system` (**Web**, `v0.20.0`, 81 componentes) y `@abelardo-salazar/core-ui-native` (**Native**, `v0.6.0`, 66 componentes).

> Esta matriz define dónde conviene alinear contratos/nomenclatura y dónde es correcto respetar convenciones propias de cada plataforma.

## 1. Convenciones de plataforma

| Aspecto         | Web (`core-ui-design-system`)                                      | Native (`core-ui-native`)                                                            |
| --------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Estilos         | `className` (Tailwind CSS v4 + CSS vars)                           | `style` (`StyleSheet` / theme hook)                                                  |
| Acción primaria | `onClick`                                                          | `onPress`                                                                            |
| Estado de carga | `loading` (`Button` mantiene `isLoading` deprecado hasta `v1.0.0`) | `loading`                                                                            |
| Accesibilidad   | HTML semántico, ARIA, foco visible (`focus-visible`)               | `accessibilityRole`, `accessibilityLabel`, `accessibilityState`, hit areas `>= 44px` |
| Distribución    | ESM-only (`preserveModules: true` para RSC)                        | Dual ESM/CJS (`tsup`)                                                                |
| Tokens          | CSS custom properties en `src/tailwind.css` + `src/tokens.json`    | `src/tokens/palette.ts` + `src/tokens/theme.ts`                                      |

## 2. Componentes compartidos / alineados

Componentes presentes en ambas plataformas con el mismo concepto y nombre:

- `Accordion`, `Alert`, `AspectRatio`, `Avatar`, `Badge`, `Card`, `Checkbox`, `ChecklistCard`, `Chip`, `ColorIconPicker`, `Combobox`, `ConfirmDialog`, `ContextualHelp`, `CopyButton`, `DatePicker`, `Dialog`, `EmptyState`, `FilterBar`, `IconBadge`, `Image`, `ImageUploader`, `Input`, `Layout`, `ListItem`, `NumberInput`, `OfflineBanner`, `Popover`, `Progress`, `ProgressRing`, `QuantityStepper`, `RadioGroup`, `ScrollRow`, `SearchBar`, `SectionCardHeader`, `SegmentedBar`, `SegmentedControl`, `Select`, `Skeleton`, `Slider`, `SpotlightTour` (subpath `./tour`), `StatCard`, `StateBoundary`, `Stepper`, `Switch`, `Table`, `Tabs`, `TagChip`, `TagFilterBar`, `TagSelector`, `Textarea`, `Timeline`, `Toast`, `Toggle`, `Typography`, `VisualRadioGroup`, `VisuallyHidden`.

## 3. Candidatos a alineación (nombre o brecha funcional)

| Web                                           | Native                              | Recomendación                                                                               |
| --------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------- |
| `Banner`                                      | `NotificationBanner`                | Alinear naming o documentar alias; mismo propósito de aviso persistente.                    |
| `CheckboxField` / `SwitchField`               | `SelectionField`                    | Evaluar mantener wrappers explícitos en Web y prop `variant` o wrappers en Native.          |
| `Sheet`                                       | `BottomSheet` / `ActionSheet`       | Mantener `Sheet` en Web; en Native es idiomático diferenciar `BottomSheet` y `ActionSheet`. |
| `NavigationBar`                               | `TopAppBar` / `BottomTabBar`        | Respetar convenciones nativas de navegación móvil en Native.                                |
| `PageHeader`                                  | `SectionHeader`                     | Alinear props de título/descripción/acciones donde aplique.                                 |
| `CurrencyInput` (exportado vía `NumberInput`) | `CurrencyInput` (directorio propio) | Homologar documentación y subpath/exportación en ambos paquetes.                            |
| —                                             | `OTPInput`                          | Candidato a incorporar en Web si algún consumidor lo requiere.                              |
| `DateRangePicker`, `QuickDateInput`           | —                                   | Candidatos a incorporar en Native cuando se requiera selección de rangos en móvil.          |

## 4. Divergencias intencionales por plataforma

- **Solo Web:** `AppShell`, `Breadcrumb`, `Calendar`, `Chart` (`./charts`), `ColorPicker`, `DataTable`, `DropdownMenu`, `FileInput`, `FormField`, `IconPicker`, `Kbd`, `Pagination`, `ToggleGroup`, `Tooltip`.
- **Solo Native:** `ActionSheet`, `BottomSheet`, `BottomTabBar`, `DocumentPicker`, `FAB`, `Screen`, `StickyBottomBar`, `TopAppBar`.
