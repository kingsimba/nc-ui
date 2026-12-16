# Size Tokens and UI Density

nc-ui exposes its component sizing through CSS custom properties. Applications can choose the comfortable density preset for the whole document, or override individual size tokens after loading `@kingsimba/nc-ui/styles.css`.

No extra import, provider, or component prop is required.

## Enabling Density

Default density keeps the original component metrics exactly.

```html
<!-- Opt in to the comfortable preset on the document root -->
<html data-nc-density="comfortable"></html>
```

```js
// Enable comfortable density at runtime
document.documentElement.setAttribute("data-nc-density", "comfortable");

// Restore the default preset
document.documentElement.removeAttribute("data-nc-density");
```

The comfortable preset uses `:root:where([data-nc-density="comfortable"])`, so it has the same specificity as the default `:root` block. Application overrides in a `:root` rule loaded after the library stylesheet win without increasing selector specificity.

```css
/* Use the comfortable text and spacing scale, but keep a custom menu row height */
:root {
  --nc-menu-item-min-height: 36px;
}
```

## Presets

The current presets assign literal values to both layers. Overriding a base token does not implicitly change a semantic token; override the semantic token directly when a layout role should change independently.

<!-- prettier-ignore -->
| Token | Default | Comfortable | Layer |
| --- | --- | --- | --- |
| `--nc-font-size-2xs` | 11px | 12px | Base |
| `--nc-font-size-xs` | 11.5px | 12.5px | Base |
| `--nc-font-size-sm` | 12px | 13px | Base |
| `--nc-font-size-md` | 12.5px | 13.5px | Base |
| `--nc-font-size-base` | 13px | 14px | Base |
| `--nc-font-size-lg` | 13.5px | 15px | Base |
| `--nc-font-size-xl` | 14px | 15.5px | Base |
| `--nc-font-size-2xl` | 14.5px | 16px | Base |
| `--nc-font-size-3xl` | 15px | 16.5px | Base |
| `--nc-font-size-4xl` | 16px | 17.5px | Base |
| `--nc-space-xs` | 4px | 5px | Base |
| `--nc-space-sm` | 6px | 8px | Base |
| `--nc-space-md` | 8px | 10px | Base |
| `--nc-space-lg` | 10px | 12px | Base |
| `--nc-space-xl` | 12px | 14px | Base |
| `--nc-space-2xl` | 16px | 20px | Base |
| `--nc-control-height-sm` | 30px | 34px | Base |
| `--nc-control-height-md` | 38px | 42px | Base |
| `--nc-control-height-lg` | 46px | 50px | Base |
| `--nc-icon-size-sm` | 14px | 16px | Base |
| `--nc-icon-size-md` | 16px | 18px | Base |
| `--nc-icon-size-lg` | 18px | 20px | Base |
| `--nc-icon-size-xl` | 20px | 22px | Base |
| `--nc-menu-item-min-height` | 32px | 38px | Semantic |
| `--nc-menu-item-padding-block` | 5px | 7px | Semantic |
| `--nc-menu-item-padding-inline` | 8px | 10px | Semantic |
| `--nc-checkbox-size-md` | 18px | 20px | Semantic |
| `--nc-checkbox-size-sm` | 15px | 17px | Semantic |
| `--nc-checkbox-size-xs` | 13px | 15px | Semantic |
| `--nc-toggle-width` | 44px | 50px | Semantic |
| `--nc-toggle-height` | 24px | 28px | Semantic |
| `--nc-toggle-thumb-size` | 18px | 22px | Semantic |
| `--nc-button-group-item-min-height-md` | 31px | 34px | Semantic |
| `--nc-button-group-item-min-height-sm` | 28px | 31px | Semantic |
| `--nc-button-group-item-min-height-xs` | 22px | 26px | Semantic |
| `--nc-icon-button-size-sm` | 24px | 28px | Semantic |
| `--nc-icon-button-size-md` | 28px | 32px | Semantic |
| `--nc-icon-button-size-lg` | 32px | 36px | Semantic |
| `--nc-list-group-item-min-height` | 52px | 58px | Semantic |

## Direct Base Token Consumers

Overriding a base token affects every rule that consumes it directly:

- **Typography**: Button, Input, Label, Checkbox, ComboBox, MenuBar, ContextMenu, Alert, ButtonGroup, Tabs, ListGroup, Dialog, Notification, AppTitleBar, Slider, MultiSelect, MonthRangePicker, VersionPicker, CodeEditor, YamlTextArea, and public utilities (`code`, `.code-block`, `.tag`).
- **Spacing**: Button, Input, ComboBox, Checkbox, ButtonGroup, ContextMenu, NumberInput, ListGroup, Tabs, Dialog, Notification, MonthRangePicker, VersionPicker, MultiSelect, Slider, AppError, public `.block`/`.card`/`code`/`.tag`, and layout utilities `.nc-row`/`.nc-col`/`.nc-section`.
- **Control heights**: Button, Input, NumberInput (through `.nc-input`), ComboBox action buttons (derived), MonthRangePicker, VersionPicker rows, Input inline action buttons (derived), and MultiSelect.
- **Icon sizes**: MenuBar icons, ContextMenu icon slot, icon buttons, Tabs close/scroll icons, Slider thumb, Notification icon, AppTaskbar badge, and MultiSelect chip remove button.

## Semantic Token Consumers

Semantic tokens are consumed by the component that owns the layout constraint:

- `--nc-menu-item-min-height`, `--nc-menu-item-padding-block`, `--nc-menu-item-padding-inline`: MenuBar and ContextMenu popup items (both render through the shared menu popup).
- `--nc-checkbox-size-*`: Checkbox boxes and their derived check icon sizes.
- `--nc-toggle-*`: Toggle track and thumb.
- `--nc-button-group-item-min-height-*`: ButtonGroup items.
- `--nc-icon-button-size-*`: CommonButtons icon buttons and the AppTitleBar back button.
- `--nc-list-group-item-min-height`: ListGroup items.

## Fixed Sizes and Host-Controlled Values

These values intentionally stay fixed across density presets, or remain controlled by the caller:

- Fine details: borders, focus rings, shadows, radii, line-height ratios, and positioning offsets.
- ActivityIndicator diameter, battery icon slot, ComboBox small glyph size, Alert minimum height, AppDialog dimensions, Dialog width, NumberInput widths and spinner width, AppTaskbar button size and mobile heights, editor minimum height, and CsvTextArea root-relative font size.
- Explicit `style`, `className`, or component props supplied by the host still take precedence. In particular, host-provided icon sizes and explicit control widths are not rewritten by density tokens.
- Applications that set their own fixed font sizes or heights are responsible for keeping those values readable when switching density.

## Compatibility

- `@kingsimba/nc-ui/styles.css` remains the only stylesheet import.
- Component APIs, class names, variants, and existing selector priority are unchanged.
- Without `data-nc-density="comfortable"`, all migrated sizes resolve to the original computed values.
- Density is scoped to the document root; popovers portaled to `document.body` inherit the preset from the root.
- Light/dark themes and density are independent.
