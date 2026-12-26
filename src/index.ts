// src/index.ts
// Exportar componentes
import './index.css';
export * from './components/Accordion';
export * from './components/Alert';
export * from './components/AppShell';
export * from './components/AspectRatio';
export * from './components/Avatar';
export * from './components/Badge';
export * from './components/Banner';
export * from './components/Breadcrumb';
export * from './components/Button';
export * from './components/Calendar';
export * from './components/Card';
export * from './components/Checkbox';
export * from './components/CheckboxField';
export * from './components/ChecklistCard';
// `Chart` is NOT exported from the root barrel: it pulls in recharts, which calls
// createContext() at module level and breaks the whole barrel in Server Components
// (react-server). It lives in its own subpath, fully client-only:
//   import { ChartContainer, BarChart, ... } from '@abelardo-salazar/core-ui-design-system/charts';
// See src/charts.ts and CHANGELOG.md [0.4.1].
export * from './components/Chip';
export * from './components/ColorIconPicker';
export * from './components/ColorPicker';
export * from './components/Combobox';
export * from './components/ConfirmDialog';
export * from './components/ContextualHelp';
export * from './components/CopyButton';
export * from './components/DataTable';
export * from './components/DatePicker';
export * from './components/DateRangePicker';
export * from './components/Dialog';
export * from './components/DropdownMenu';
export * from './components/EmptyState';
export * from './components/FileInput';
export * from './components/FilterBar';
export * from './components/FormField';
export * from './components/IconBadge';
export * from './components/IconPicker';
export * from './components/Image';
export * from './components/ImageUploader';
export * from './components/Input';
export * from './components/Kbd';
export * from './components/Layout'; // Container, Separator, SkipToContent
export * from './components/ListItem';
export * from './components/Popover';
export * from './components/Progress';
export * from './components/ProgressRing';
export * from './components/QuantityStepper';
export * from './components/QuickDateInput';
export * from './components/RadioGroup';
export * from './components/ScrollRow';
export * from './components/SearchBar';
export * from './components/SectionCardHeader';
export * from './components/SegmentedBar';
export * from './components/SegmentedControl';
export * from './components/Select';
export * from './components/Sheet';
export * from './components/Skeleton';
export * from './components/Slider';
export * from './components/StatCard';
export * from './components/StateBoundary';
export * from './components/Stepper';
export * from './components/Switch';
export * from './components/SwitchField';
export * from './components/Table';
export * from './components/TagChip';
export * from './components/TagFilterBar';
export * from './components/TagSelector';
export * from './components/NavigationBar';
export * from './components/NumberInput';
export * from './components/OfflineBanner';
export * from './components/PageHeader';
export * from './components/Pagination';
export * from './components/Tabs';
export * from './components/Textarea';
export * from './components/Timeline';
export * from './components/Toast';
export * from './components/Toggle';
export * from './components/ToggleGroup';
export * from './components/Tooltip';
export * from './components/Typography'; // Heading, Text
export * from './components/VisualRadioGroup';
export * from './components/VisuallyHidden';

// Export utilities that are needed externally
export { cn } from './utils/cn';
export { announce, type AnnounceOptions } from './utils/announce';
export {
  useCollapsibleSelection,
  type UseCollapsibleSelectionOptions,
  type UseCollapsibleSelectionResult,
} from './hooks/useCollapsibleSelection';
export { useKeyboardShortcut, type UseKeyboardShortcutOptions } from './hooks/useKeyboardShortcut';
