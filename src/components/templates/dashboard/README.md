# Dashboard template

MUI dashboard template, themed through `../shared-theme/AppTheme`.

```tsx
import Dashboard from '@/components/templates/dashboard/Dashboard';

<Dashboard />
```

Requires `@mui/x-charts`, `@mui/x-tree-view`, `@mui/x-data-grid-pro`, `@mui/x-date-pickers` and `@react-spring/web`
(all in `package.json`). The data shown is the template's sample data.

The color-mode controls come from `../shared-theme/ColorModeIconDropdown`.
The application's CRUD shell lives in `../crud-dashboard`.
