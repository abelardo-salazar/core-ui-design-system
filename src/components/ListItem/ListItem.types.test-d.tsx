// Pure TYPE test: fails `tsc -b` if ListItem's discriminated union breaks.
import { ListItem } from './ListItem';

// --- Valid cases ---------------------------------------------------------------------------

const valid = [
  <ListItem key="static" title="Cuenta" />,
  <ListItem key="static-full" title="Cuenta" subtitle="Plan Pro" divider dense />,
  <ListItem key="button" title="Editar" interactive onClick={() => {}} />,
  <ListItem key="link" title="Configuración" href="/settings" />,
];

// --- Invalid cases -------------------------------------------------------------------------

const invalid = [
  // @ts-expect-error interactive: true requires onClick
  <ListItem key="no-click" title="Editar" interactive />,
  // @ts-expect-error onClick requires interactive: true
  <ListItem key="no-interactive" title="Editar" onClick={() => {}} />,
  // @ts-expect-error interactive: true cannot be combined with href
  <ListItem key="both" title="Editar" interactive onClick={() => {}} href="/edit" />,
  // @ts-expect-error title is required
  <ListItem key="no-title" />,
];

void valid;
void invalid;
