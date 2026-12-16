---
description: "Use when writing or editing frontend React code that renders UI — this project uses nc-ui, so use nc-ui components instead of native HTML form elements."
applyTo: "**/*.tsx, **/*.ts, **/*.jsx, **/*.js, **/*.css"
---

# nc-ui Project Guidelines

This project uses [@kingsimba/nc-ui](https://www.npmjs.com/package/@kingsimba/nc-ui) - a lightweight React UI component library.

## Critical Rules

### 1. Component Usage

**ALWAYS use nc-ui components instead of native HTML elements:**

- `<button>` → `<Button>` from `@kingsimba/nc-ui`
- `<input>` → `<Input>` from `@kingsimba/nc-ui`
- `<select>` → `<ComboBox>` from `@kingsimba/nc-ui`
- `<textarea>` → `<Input multiline>` from `@kingsimba/nc-ui`
- `<input type="number">` → `<NumberInput>` from `@kingsimba/nc-ui`
- `<input type="checkbox">` → `<Checkbox>` from `@kingsimba/nc-ui`

### 2. CSS Convention

All **component** classes and variables use `nc-` prefix:

- Classes: `.nc-button`, `.nc-input`, `.nc-primary`
- Variables: `--nc-primary`, `--nc-text`, `--nc-danger`

**Global utility styles** (WITHOUT `nc-` prefix):

- Headings: `<h1>`, `.h1`, `.h2`, `.h3`, `.h4`
- Text: `<p className="weak">`, `<p className="weaker">`
- Code: `<code>`, `.code-block`
- Tags: `.tag`, `.tag.red`, `.tag.green`, `.tag.yellow`, `.tag.blue`
- Blocks: `.block`, `.block.note`, `.block.warning`, `.block.danger`, `.block.icon`
- Cards: `.card` for neutral layout surfaces and nested panels
- Lists: `<ul>`, `<ol>`, `<ul className="no-dots">`

**Density and size tokens**:

- Default density is implicit; opt in with `<html data-nc-density="comfortable">`.
- Override size tokens in `:root` after importing `@kingsimba/nc-ui/styles.css`, e.g. `--nc-menu-item-min-height: 36px`.
- See `size-tokens.md` for public tokens, default/comfortable values, and consumers.

### 3. Import Pattern

```tsx
// Components
import { Button, Input, ComboBox, Dialog } from "@kingsimba/nc-ui";
import "@kingsimba/nc-ui/styles.css";

// Icons (separate entry point)
import { CloseIcon, EditIcon } from "@kingsimba/nc-ui/icons";
```

### 4. onChange Handlers

nc-ui components pass values directly (not event objects):

```tsx
// ✅ Correct
<Input value={text} onChange={setText} />
<ComboBox value={id} onChange={setId} options={...} />

// ❌ Wrong
<Input onChange={(e) => setText(e.target.value)} />
```

## Quick Reference

### Common Components

**Button**

- Props: `variant` (primary|danger|warning|success|ghost), `size` (small|default|large), `loading`, `block`, `disabled`, `textSelectable`
- Usage: `<Button variant="primary" size="large" loading={isLoading}>Save</Button>`

**Input**

- Props: `value`, `onChange`, `placeholder`, `label`, `type`, `multiline`, `rows`, `showPasswordToggle`, `size` (small|default), `disabled`, `clearable`, `onEnter`
- Usage: `<Input value={text} onChange={setText} label="Name" showPasswordToggle />`

**ComboBox**

- Props: `value`, `onChange`, `options`, `label`, `placeholder`, `allowTyping`, `clearable`, `size` (small|default), `disabled`
- Usage: `<ComboBox value={id} onChange={setId} options={opts} allowTyping clearable />`

**MultiSelect**

- Props: `values`, `onChange`, `options`, `label`, `placeholder`, `disabled`
- Usage: `<MultiSelect values={selected} onChange={setSelected} options={opts} />`

**Dialog**

- Props: `open`, `onClose`, `title`, `footerType` (ok-cancel|save-cancel|close|delete|custom), `onOk`, `onSave`, `onDelete`, `width`, `fullScreen`
- Usage: `<Dialog open={isOpen} onClose={close} title="Confirm" footerType="ok-cancel" />`

**ActivityIndicator**

- Props: `size` (small|default|large), `overlay`, `color`
- Usage: `<ActivityIndicator size="large" overlay />`

**Checkbox**

- Props: `checked`, `onChange`, `label`, `indeterminate`, `size` (small|tiny|default), `disabled`
- Usage: `<Checkbox checked={isChecked} onChange={setChecked} label="Agree" />`
- Select-all: pass `indeterminate={some && !all}`; click still reports `onChange(!checked)`

**Toggle**

- Props: `checked`, `onChange`, `label`, `disabled`
- Usage: `<Toggle checked={enabled} onChange={setEnabled} label="Enable" />`

**NumberInput**

- Props: `value`, `onChange`, `onChangeConfirmed`, `onCancel`, `allowEmpty`, `placeholder`, `ariaLabel`, `min`, `max`, `step`, `label`, `size` (small|default), `disabled`
- Usage: `<NumberInput value={num} onChange={setNum} min={0} max={100} step={5} />`
- `onChange` is the draft callback (per keystroke, and per step while dragging), `onChangeConfirmed` runs once on Enter, blur, spinner click, or drag release — put expensive work there

**Alert**

- Props: `type` (info|success|warning|error), `children`, `onClose`, `code`, `text`, `button`, `onAction`
- Usage: `<Alert type="warning" onClose={handleClose}>Warning message</Alert>`

**Notification**

- API: `showNotification({ type, message, title, duration, dismissible })` or `notificationManager.show({ ... })`
- Types: `info`, `success`, `error`, `warning`
- Usage: `showNotification({ type: 'success', message: 'Saved!' })`

**ButtonGroup**

- Props: `value`, `onChange`, `options`, `labels`, `size`, `disabled`
- Usage: `<ButtonGroup value={view} onChange={setView} options={[{ key: 'list', label: 'List' }, { key: 'grid', label: 'Grid' }]} />`

**Tabs**

- Props: `active`, `onChange`, `tabs` (array of strings or `{ id, label }`), `onClose`, `permanentTabs`, `orientation`, `toolbar`, `multiline`
- Usage: `<Tabs active={tab} onChange={setTab} tabs={[{id:'1',label:'Tab 1'}]} />`

**Slider**

- Props: `value`, `onChange`, `min`, `max`, `step`, `label`, `disabled`
- Usage: `<Slider value={val} onChange={setVal} min={0} max={100} />`

**ListGroup**

- Props: `title`, `titleTools`, `children`, `style`
- Usage: `<ListGroup title="Settings"><ListGroupItem>Item</ListGroupItem></ListGroup>`

**ContextMenu**

- Props: `items`, `trigger` (JSX.Element), position options
- Usage: `<ContextMenu items={menuItems} trigger={<Button>Menu</Button>} />`

**YamlTextArea**

- Props: `value`, `onChange`, `onValidationChange`, `readOnly`, `minHeight`, `maxHeight`, `debounceMs`, `className`, `style`, `language`
- Usage: `<YamlTextArea value={yaml} onChange={setYaml} language="yaml" minHeight={180} />`

**Battery**

- Props: `percentage` (0–1), `status` (`charging` | `discharging` | `full`), `darkMode`, `colored`, `icon`
- Usage: `<Battery percentage={0.75} colored />` · custom right icon (inherits fill color, use `currentColor`): `<Battery percentage={0.6} status="charging" icon={<PlugIcon />} />`

**Hyperlink** (alias: `Link`)

- Props: `href`, `external`, `onClick`, `children`
- Usage: `<Hyperlink href="https://..." external>Visit</Hyperlink>`

**NavStack**

- Complex navigation component - see NavStack section in demo
- Props: `pages`, `onNavigate`, `title`, `toolbar`

**AppDialog**

- Props: `open`, `onClose`, `appId`, `width`
- Usage: `<AppDialog open={isOpen} onClose={close} appId="my-app" />`

**Icons** (50+ available, imported from `@kingsimba/nc-ui/icons`)

- Common: `CloseIcon`, `EditIcon`, `TrashIcon`, `SaveIcon`, `RefreshIcon`, `SearchIcon`, `MenuIcon`
- Usage: `<CloseIcon size={24} color="#3b82f6" />`

**CommonButtons** (pre-configured icon buttons)

- Components: `CloseButton`, `EditButton`, `RefreshButton`, `TrashButton`
- Usage: `<CloseButton onClick={handleClose} />`

### CSS Variables

- `--nc-primary`, `--nc-danger`, `--nc-warning`, `--nc-success`
- `--nc-text`, `--nc-text-weak`
- `--nc-bg`, `--nc-button-bg`, `--nc-input-bg`

## Documentation

For complete documentation, see `docs/nc-ui-ai-reference/`:

- `architecture.md` - Architecture and patterns
- `components-quick-reference.md` - All components with examples
- `global-utility-styles.md` - Global styles (h1, p.weak, .tag, .block, .card, etc.)
- `examples-and-antipatterns.md` - Usage examples and common mistakes
- `app-framework.md` - App framework guide (if using apps)
