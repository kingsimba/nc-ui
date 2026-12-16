# nc-ui

A high-performance, lightweight React UI component library and extensible application framework.

- 🤖 **AI-Optimized**: Comprehensive [AI reference guide](AI_REFERENCE_GUIDE.md) included
- 🚀 **Small Footprint**: ~33KB gzipped core bundle; YAML editor is a separate entry point (~77KB)
- 🏗️ **[Application Framework](docs/APP_FRAMEWORK.md)**: Features a flexible, extensible framework for building windowed apps, with [app-specific i18n](./skills/nc-ui-guidance/guides/translation-guide.md)
- 📱 **Cross-Platform**: Optimized for both desktop and mobile experiences.

Published on npm as [@kingsimba/nc-ui](https://www.npmjs.com/package/@kingsimba/nc-ui)

**[View Demo](https://kingsimba.github.io/nc-ui/)**

<div style="display: flex; gap: 1rem;">
  <img src="image-2.png" alt="alt text" height="400px" />
  <img src="./image.png" alt="Demo" height="300px" />
</div>

## Installation

```bash
npm install @kingsimba/nc-ui
# or
yarn add @kingsimba/nc-ui
# or
pnpm add @kingsimba/nc-ui
```

## Quick Start

```tsx
import { Button, ActivityIndicator } from "@kingsimba/nc-ui";
import "@kingsimba/nc-ui/styles.css";

function App() {
  return (
    <div>
      <Button variant="primary">Click me</Button>
      <Button variant="danger" size="small">
        Delete
      </Button>
      <Button loading>Saving...</Button>
      <ActivityIndicator size="large" />
    </div>
  );
}
```

### Using Icons

Icons are imported from a separate entry point to keep the main bundle size small:

```tsx
import { CloseIcon, EditIcon, TrashIcon } from "@kingsimba/nc-ui/icons";

function MyComponent() {
  return (
    <div>
      <CloseIcon size={24} />
      <EditIcon size={20} color="#3b82f6" />
      <TrashIcon size={18} />
    </div>
  );
}
```

> **See the [live demo](https://kingsimba.github.io/nc-ui/) for interactive examples and complete API documentation for all components.**

## Components

nc-ui provides 23+ ready-to-use components. Click any component to see it in the interactive demo:

<!-- prettier-ignore -->
| Component                                                                                | Description                                                                                        |
| ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| [ActivityIndicator](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=activity)   | Loading spinner with size variants and overlay mode                                                |
| [Alert](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=alert)                  | Status banners with simple content, optional dismissal, and legacy code/text support               |
| [AppDialog](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=app-dialog)         | Render any registered app inside a dialog overlay                                                  |
| [Battery](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=battery)              | Visual battery level indicator                                                                     |
| [Button](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=buttons)               | Primary action button with variants, sizes, and loading states                                     |
| [ButtonGroup](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=button-group)     | Segmented control for switching between predefined options                                         |
| [CategoryPicker](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=category-picker) | Searchable two-level category selection with optional all and clear actions |
| [Checkbox](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=checkbox)            | Toggle selection with indeterminate state support                                                  |
| [CommonButtons](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=buttons-icon)   | Pre-configured buttons (Close, Edit, Refresh, Trash)                                               |
| [ComboBox](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=combobox)            | Searchable dropdown with autocomplete                                                              |
| [CodeEditor](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=code-editor)       | Code editor with syntax highlighting and line numbers (import from `@kingsimba/nc-ui/code-editor`) |
| [ContextMenu](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=context-menu)     | Right-click menu with customizable items                                                           |
| [CsvTextArea](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=csv-textarea)     | Tab-separated text editor with per-column color highlighting                                       |
| [Dialog](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=dialog)                | Modal dialogs with header, footer, and action buttons                                              |
| [Hyperlink](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=hyperlink)          | Styled anchor/link component                                                                       |
| [Icons](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=icons)                  | 50+ SVG icons (separate import path)                                                               |
| [Input](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=input)                  | Text input with validation states and prefix/suffix support                                        |
| [ListGroup](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=list-group)         | Grouped content sections built from `ListGroupItem` children                                       |
| [MonthRangePicker](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=month-range) | Month range selector with validation (YY-M(M) or YYYY-M(M) format)                                 |
| [MenuBar](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=menu-bar) | Desktop menu bar with nested menus, optional icons, translated labels and keyboard navigation |
| [MultiSelect](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=multi-select)     | Multi-selection dropdown with tag display                                                          |
| [NavStack](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=nav-stack)           | Stack-based navigation for mobile-style settings UIs                                               |
| [Notification](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=notification)    | Toast-style notifications with auto-dismiss and stacking                                           |
| [NumberInput](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=number-input)     | Numeric input with spinner drag and confirmed-change callbacks                              |
| [Slider](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=slider)                | Range slider with value display                                                                    |
| [Tabs](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=tabs)                    | Tabbed navigation component                                                                        |
| [Toggle](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=toggle)                | Switch/toggle with on/off states                                                                   |
| [VersionPicker](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=version-picker) | Version and Git ref picker grouped by release series                                               |
| [YamlTextArea](https://kingsimba.github.io/nc-ui/?app=ui-components&tab=yaml-textarea)   | YAML editor with syntax highlighting and validation (import from `@kingsimba/nc-ui/yaml`)          |

## App Framework

nc-ui includes a complete framework for building panel-based applications that run in a right-side panel. Apps can have their own state management, isolated i18n translations, and integrate seamlessly with the container.

### Key Features

- **Panel Management**: Apps run in a responsive panel (inline on desktop, overlay on mobile)
- **Lifecycle Control**: Launch, background, and close apps programmatically
- **Isolated i18n**: Each app can have its own translations using `createAppI18nFactory`
- **Title Bar API**: Control navigation, title, toolbar via `useApp()` hook
- **Code Splitting**: Lazy-load apps for optimal performance

### Quick Example

```tsx
import React from "react";
import { appRegistry, runningAppsStore, useApp } from "@kingsimba/nc-ui";
import { MyAppIcon } from "./MyAppIcon";

// 1. Create your app component
function MyApp() {
  const { setTitle, close } = useApp();

  return (
    <div>
      <h1>My App</h1>
      <button onClick={close}>Close</button>
    </div>
  );
}

// 2. Register the app (with lazy loading)
const LazyMyApp = React.lazy(() => import("./MyApp").then((m) => ({ default: m.MyApp })));

appRegistry.register({
  id: "my-app",
  titleKey: "apps.myApp.name",
  icon: MyAppIcon,
  component: LazyMyApp,
  width: 400,
});

// 3. Launch the app
await runningAppsStore.launchApp("my-app");
```

### App-Specific i18n

Each app can have isolated translations that won't conflict with other apps:

```tsx
import { createAppI18nFactory } from "@kingsimba/nc-ui";
import { I18nextProvider } from "react-i18next";

const myAppI18n = createAppI18nFactory({
  en: { title: "My App", save: "Save" },
  zh: { title: "我的应用", save: "保存" },
});

export function MyApp() {
  return (
    <I18nextProvider i18n={myAppI18n}>
      <MyAppContent />
    </I18nextProvider>
  );
}
```

**[Read the complete App Framework guide →](docs/APP_FRAMEWORK.md)**

## Theming

The library uses CSS variables with `nc-` prefix. Override them in your app:

```css
:root {
  --nc-primary: #your-brand-color;
  --nc-danger: #your-danger-color;
  /* ... see theme.css for all variables */
}

/* Dark theme - add .dark class to :root */
:root.dark {
  --nc-primary: #your-dark-primary;
}
```

### Size Tokens & Density

Components read their sizes from CSS custom properties. Default density preserves the original metrics; comfortable density is opt-in on the document root:

```html
<html data-nc-density="comfortable"></html>
```

```js
// Enable comfortable density
document.documentElement.setAttribute("data-nc-density", "comfortable");

// Restore the default preset
document.documentElement.removeAttribute("data-nc-density");
```

Applications still choose and persist the preference. Override any token in a `:root` rule loaded after `@kingsimba/nc-ui/styles.css`; this works with both presets:

```css
:root {
  --nc-menu-item-min-height: 36px;
}
```

<!-- prettier-ignore -->
| Token | Default | Comfortable |
| --- | --- | --- |
| `--nc-font-size-2xs` | 11px | 12px |
| `--nc-font-size-xs` | 11.5px | 12.5px |
| `--nc-font-size-sm` | 12px | 13px |
| `--nc-font-size-md` | 12.5px | 13.5px |
| `--nc-font-size-base` | 13px | 14px |
| `--nc-font-size-lg` | 13.5px | 15px |
| `--nc-font-size-xl` | 14px | 15.5px |
| `--nc-font-size-2xl` | 14.5px | 16px |
| `--nc-font-size-3xl` | 15px | 16.5px |
| `--nc-font-size-4xl` | 16px | 17.5px |
| `--nc-space-xs` | 4px | 5px |
| `--nc-space-sm` | 6px | 8px |
| `--nc-space-md` | 8px | 10px |
| `--nc-space-lg` | 10px | 12px |
| `--nc-space-xl` | 12px | 14px |
| `--nc-space-2xl` | 16px | 20px |
| `--nc-control-height-sm` | 30px | 34px |
| `--nc-control-height-md` | 38px | 42px |
| `--nc-control-height-lg` | 46px | 50px |
| `--nc-icon-size-sm` | 14px | 16px |
| `--nc-icon-size-md` | 16px | 18px |
| `--nc-icon-size-lg` | 18px | 20px |
| `--nc-icon-size-xl` | 20px | 22px |
| `--nc-menu-item-min-height` | 32px | 38px |
| `--nc-menu-item-padding-block` | 5px | 7px |
| `--nc-menu-item-padding-inline` | 8px | 10px |
| `--nc-checkbox-size-md` | 18px | 20px |
| `--nc-checkbox-size-sm` | 15px | 17px |
| `--nc-checkbox-size-xs` | 13px | 15px |
| `--nc-toggle-width` | 44px | 50px |
| `--nc-toggle-height` | 24px | 28px |
| `--nc-toggle-thumb-size` | 18px | 22px |
| `--nc-button-group-item-min-height-md` | 31px | 34px |
| `--nc-button-group-item-min-height-sm` | 28px | 31px |
| `--nc-button-group-item-min-height-xs` | 22px | 26px |
| `--nc-icon-button-size-sm` | 24px | 28px |
| `--nc-icon-button-size-md` | 28px | 32px |
| `--nc-icon-button-size-lg` | 32px | 36px |
| `--nc-list-group-item-min-height` | 52px | 58px |

Token consumers, fixed-size exceptions, and host-override behavior are documented in [skills/nc-ui-guidance/guides/size-tokens.md](skills/nc-ui-guidance/guides/size-tokens.md). Fixed font sizes or heights set by the host application remain the host's responsibility.

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build the library
pnpm run build

# Run linting
pnpm run lint
```

## Adding Components

1. Create your component in `src/components/`
2. Add styles to `src/styles/theme.css` with `nc-` prefix
3. Export it from `src/index.ts`

## Project Structure

```
src/
├── components/          # UI components
│   ├── Button.tsx
│   └── ActivityIndicator.tsx
├── styles/
│   └── theme.css        # All component styles with nc- prefix
├── lib/
│   └── utils.ts         # Utility functions (cn helper)
└── index.ts             # Main entry - exports all components
```

## CSS Naming Convention

All CSS classes and variables use `nc-` prefix to avoid conflicts:

- Variables: `--nc-primary`, `--nc-button-bg`, etc.
- Classes: `.nc-button`, `.nc-activity-indicator`, etc.
- Modifiers: `.nc-primary`, `.nc-small`, `.nc-loading`, etc.
