# nc-ui Components Quick Reference

> **When to use:** Always use nc-ui components instead of native HTML elements

## Import Patterns

```tsx
// Main components
import { Button, Input, ComboBox, Dialog, ... } from '@kingsimba/nc-ui'
import '@kingsimba/nc-ui/styles.css'

// Icons (separate entry point for bundle optimization)
import { CloseIcon, EditIcon, TrashIcon } from '@kingsimba/nc-ui/icons'

// YAML editor (optional)
import { YamlTextArea } from '@kingsimba/nc-ui/yaml'

// Code editor (optional)
import { CodeEditor, detectLanguage } from '@kingsimba/nc-ui/code-editor'
```

---

## Global Utility Styles

These are not nc-ui React components, so they are documented in `global-utility-styles.md` rather than in the component sections below.

- **Blocks**: `.block`, `.block.note`, `.block.warning`, `.block.danger`, `.block.icon`, `.block.dashed`
- **Cards**: `.card` for neutral layout surfaces and nested card-over-card layouts

Use [global-utility-styles.md](./global-utility-styles.md) for examples and usage guidance.

---

## Core Components

### MenuBar

Traditional desktop application menu bar with portaled submenus, viewport collision handling,
optional icons, disabled commands, separators, labels, checkboxes and radio items.

```tsx
import { MenuBar } from '@kingsimba/nc-ui';

<MenuBar
  aria-label={t('applicationMenu')}
  menus={[{
    id: 'file',
    label: t('file'),
    items: [
      { id: 'new', label: t('newFile'), icon: <EditIcon />, shortcut: 'Ctrl+N', onSelect: createFile },
      { id: 'separator', type: 'separator' },
      { id: 'recent', label: t('recent'), items: recentFileCommands },
    ],
  }]}
/>
```

**Props:** `menus`, `aria-label`, `dir` (`ltr` or `rtl`), `className`, `style`.
Exported types: `MenuBarProps`, `MenuBarMenu`, `MenuBarItem`.
Supply translated labels from any i18n system and keep IDs stable across languages.
`shortcut` is display-only; register application shortcuts separately.
Checkable items use controlled `checked` and `onCheckedChange`; for radio items the application
owns the mutually exclusive group state. Commands close the menu before invoking `onSelect`.
Arrow keys navigate menus and submenus, Enter/Space activates commands, Escape returns focus,
Home/End select the first/last command, and typing locates commands by label.
The leading icon column is reserved only when the menu level contains at least one icon or a
checkable item. Popups default to `min-width: 240px`; override `--nc-menubar-popup-min-width`
to fit short menus to their content.

### Button

**Replace:** `<button>` → `<Button>`

```tsx
import { Button } from '@kingsimba/nc-ui'

// Basic
<Button onClick={handleClick}>Click me</Button>

// Variants
<Button variant="primary">Primary</Button>
<Button variant="danger">Delete</Button>
<Button variant="warning">Warning</Button>
<Button variant="success">Success</Button>
<Button variant="ghost">Subtle</Button>

// Sizes
<Button size="small">Small</Button>
<Button size="default">Default</Button>
<Button size="large">Large</Button>

// Transparent surface for colored backgrounds
<Button appearance="transparent">Action</Button>

// States
<Button loading>Saving...</Button>
<Button disabled>Disabled</Button>
<Button block>Full Width</Button>

// All standard button props work
<Button type="submit" form="myForm">Submit</Button>
```

**Props:** `variant`, `size`, `appearance`, `loading`, `disabled`, `block`, `textSelectable`, + all HTMLButtonElement props

---

### Input

**Replace:** `<input>` / `<textarea>` → `<Input>`

```tsx
import { Input } from '@kingsimba/nc-ui'

// Text input
<Input
  value={text}
  onChange={setText}
  placeholder="Enter text..."
  clearable
/>

// With label and leading icon
<Input
  label="Username"
  leadingIcon={<UserIcon size={18} />}
  value={username}
  onChange={setUsername}
/>

// Password with toggle
<Input
  type="password"
  showPasswordToggle
  value={password}
  onChange={setPassword}
/>

// Multiline (textarea)
<Input
  multiline
  rows={4}
  value={description}
  onChange={setDescription}
/>

// Small size
<Input size="small" value={...} onChange={...} />

// Plain resting appearance for click-to-edit text
<Input
  appearance="plain"
  value={title}
  onChange={setTitle}
  onChangeConfirmed={(nextTitle) => saveTitle(nextTitle)}
  onEnter={(confirmedTitle) => setSavedTitle(confirmedTitle)}
/>

// In plain mode: Enter confirms and exits edit mode, Escape cancels and exits
// onChangeConfirmed fires when the confirmed value actually changed

// With Enter key handler
<Input
  value={search}
  onChange={setSearch}
  onEnter={(confirmedSearch) => handleSearch(confirmedSearch)}
  placeholder="Press Enter to search"
/>

// With validation
<Input
  value={email}
  onChange={setEmail}
  validator={(value) => {
    if (!value) return null;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? null
      : 'Invalid email address';
  }}
  placeholder="Enter email"
/>

// Validation with only red border (no error text)
<Input
  value={username}
  onChange={setUsername}
  validator={usernameValidator}
  showErrorMessage={false}
/>
```

**Props:** `value`, `defaultValue`, `onChange`, `onChangeConfirmed` (plain mode only, fires only for confirmed changes), `onEnter` (receives the confirmed value), `onClear`, `placeholder`, `disabled`, `label`, `clearable`, `type`, `size`, `appearance`, `leadingIcon`, `showPasswordToggle`, `multiline`, `rows`, `validator`, `showErrorMessage`

---

### ComboBox

**Replace:** `<select>` → `<ComboBox>`

```tsx
import { ComboBox } from '@kingsimba/nc-ui'

// Basic
<ComboBox
  value={selected}
  onChange={setSelected}
  options={[
    { label: 'Option 1', value: '1' },
    { label: 'Option 2', value: '2' },
    { label: 'Default Option', value: '3', default: true },
    { label: 'Disabled Option', value: '4', disabled: true }
  ]}
/>

// With search/filter
<ComboBox
  allowTyping
  options={longOptionsList}
  value={selected}
  onChange={setSelected}
/>

// With label
<ComboBox
  label="Select country"
  options={countries}
  value={country}
  onChange={setCountry}
/>

// Not clearable (always has value)
<ComboBox
  clearable={false}
  options={[...]}
/>

// Small size
<ComboBox size="small" options={[...]} />

// Plain resting appearance for click-to-open selection
<ComboBox appearance="plain" options={[...]} />

// In plain mode, Escape closes the open candidate list without changing the selection

// Transparent closed control for colored surfaces
<ComboBox appearance="transparent" options={[...]} />

// Center aligned text for compact toolbar controls
<ComboBox size="small" appearance="transparent" textAlign="center" options={[...]} />

// Placement
<ComboBox placement="top" options={[...]} />

// Server-side search with rich option rendering
<ComboBox
  candidates={async (query) => {
    const res = await fetch(`/api/search?q=${query}`);
    return res.json();
  }}
  renderOption={(option, index, highlighted) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span>{/* custom icon */}</span>
      <span style={{ fontWeight: highlighted ? 600 : 400 }}>{option.label}</span>
    </div>
  )}
  placeholder="Search..."
/>

// Server-side search with custom selected rendering
// Use renderSelected to show rich content (icons, etc.) in the closed input
// Use selectedOption to pass the full option data for the current value when options aren't loaded yet
<ComboBox
  candidates={searchApi}
  renderOption={renderRichOption}
  renderSelected={(option) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span>{/* icon */}</span>
      <span>{option.label}</span>
    </div>
  )}
  selectedOption={currentItem}
  value={currentValue}
  onChange={setCurrentValue}
/>
```

**Props:** `value`, `onChange`, `options`, `candidates`, `renderOption`, `renderSelected`, `selectedOption`, `placeholder`, `disabled`, `label`, `clearable`, `allowTyping`, `placement`, `size`, `appearance`, `textAlign`

**Option shape:** `{ label: string; value: string; default?: boolean; disabled?: boolean }` — set `disabled: true` to prevent selection.

---

### MultiSelect

**Replace:** Multi-select `<select multiple>` → `<MultiSelect>`

```tsx
import { MultiSelect } from "@kingsimba/nc-ui";

<MultiSelect
  values={selectedIds}
  onChange={setSelectedIds}
  options={[
    { label: "Tag 1", value: "1" },
    { label: "Tag 2", value: "2" },
  ]}
  placeholder="Select tags..."
/>;
```

**Props:** `values` (array), `onChange`, `options`, `placeholder`, `disabled`

---

### MonthRangePicker

**Replace:** Custom month range selector → `<MonthRangePicker>`

```tsx
import { MonthRangePicker } from '@kingsimba/nc-ui'

// Basic usage
<MonthRangePicker
  startMonth="2023-01"
  endMonth="2023-12"
  onChange={(start, end) => {
    console.log('Range:', start, end)
  }}
  label="Select Period"
/>

// Flexible format support (YY-M, YY-MM, YYYY-M, YYYY-MM)
// Input: "23-1" → Output: "2023-01"
// Input: "2023-12" → Output: "2023-12"
<MonthRangePicker
  startMonth={startMonth}
  endMonth={endMonth}
  onChange={(start, end) => {
    setStartMonth(start)
    setEndMonth(end)
  }}
/>

// With disabled state
<MonthRangePicker
  startMonth="2024-01"
  endMonth="2024-06"
  onChange={handleChange}
  disabled
/>
```

**Format:** Accepts `YY-M(M)` (e.g., `23-1`, `23-12`) or `YYYY-M(M)` (e.g., `2023-1`, `2023-12`). Always outputs normalized `YYYY-MM` format.

**Validation:** Automatically validates format, month range (1-12), and ensures end month ≥ start month.

**Props:** `startMonth`, `endMonth`, `onChange`, `label`, `disabled`, `className`

---

### CategoryPicker

Select a child or, when enabled, a category's all option. Values must be globally unique. A missing name falls back to value; search matches value, name, and description at both levels. Top-level items only navigate unless their all option is enabled. Clear emits `null`.

```tsx
import { CategoryPicker, type CategoryPickerItem } from '@kingsimba/nc-ui'

const categories: CategoryPickerItem[] = [
  { value: 'sensors', name: 'Sensors', children: [{ value: 'imu', name: 'IMU', description: 'Inertial sensor' }] },
]

<CategoryPicker options={categories} value={category} onChange={setCategory}
  allowAllOptions getAllOptionName={(item) => `All ${item.name ?? item.value}`}
  getAllOptionDescription={() => 'Includes all subcategories'} clearable />
```

`value` is `string | null`. `allowAllOptions` and `clearable` default to false. `showFullPath` defaults to true; set it to false to show only the selected item's name in the trigger. Callers supply localized names and descriptions and can replace the options on language changes while preserving values.

### VersionPicker

**Replace:** Custom branch/tag or version dropdown → `<VersionPicker>`

```tsx
import { VersionPicker, type VersionPickerOption } from '@kingsimba/nc-ui'

const refs: VersionPickerOption[] = [
  { value: 'master', label: 'master', kind: 'branch' },
  { value: 'release/2.15', label: 'release/2.15', kind: 'branch' },
  { value: '2.15.x', label: '2.15.x' },
  { value: '2.15.2', label: '2.15.2', description: '2026-08-13 14:02' },
  { value: '2.15.0-rc2', label: '2.15.0-rc2' },
  { value: 'nightly-2026-08-14', label: 'nightly-2026-08-14' },
]

// Git refs: a refresh action and group headers that can report truncation
<VersionPicker
  options={refs}
  value={ref}
  onChange={setRef}
  onRefresh={loadRefs}
  truncated={{ branches: branchesTruncated, tags: tagsTruncated }}
  placeholder="Select ref"
/>

// Plain version list, larger trigger
<VersionPicker options={versions} value={version} onChange={setVersion} mode="versions" size="default" />

// Frameless trigger for a toolbar or list row: no border until hover, and a
// field only while the list is open
<VersionPicker options={refs} value={ref} onChange={setRef} appearance="plain" />

// Busy and failed states
<VersionPicker options={refs} value={ref} onChange={setRef} loading />
<VersionPicker options={[]} value={ref} onChange={setRef} error="Could not reach the repository" />
```

**Grouping:** Options are split into `Branches` (`kind: 'branch'`, `master` first), `Unreleased` (no parseable release series) and one group per release series (`2.15`, `2.14`, …). Series sort newest first; inside a series `2.15.x` > `2.15.2` > `2.15.0-rc2` > `2.15.0-rc1`, and pre-release suffixes compare numerically (`rc10` > `rc9`). A series is read from the option `value`, falling back to `label`.

**Props:** `options`, `value`, `onChange`, `disabled`, `size` (`small` | `default`), `placeholder`, `className`, `appearance` (`default` | `plain`), `loading`, `error`, `truncated`, `onRefresh`, `mode` (`refs` | `versions`)

**i18n keys:** `versionPicker.loading`, `versionPicker.branches`, `versionPicker.unreleased`, `versionPicker.refsHeader`, `versionPicker.versionsHeader`, `versionPicker.searchRefs`, `versionPicker.searchVersions`, `versionPicker.noRefs`, `versionPicker.noVersions`, `versionPicker.noMatches`, `versionPicker.unavailable`, `versionPicker.refresh`, `versionPicker.incomplete`, `versionPicker.branchesIncomplete`, `versionPicker.tagsIncomplete`

---

### NumberInput

**Replace:** `<input type="number">` → `<NumberInput>`

```tsx
import { NumberInput } from '@kingsimba/nc-ui'

<NumberInput
  value={count}
  onChange={setCount}
  min={0}
  max={100}
  step={1}
/>

// With label
<NumberInput
  label="Quantity"
  value={qty}
  onChange={setQty}
  style={{ width: 220 }}
/>

// Commit expensive work only once per edit
<NumberInput
  value={timeout}
  onChangeConfirmed={setTimeout}
  min={1}
  max={999}
  label="Timeout"
/>

// Optional value: empty means `undefined`, not `min`/`0`
<NumberInput
  value={limit}
  onChangeConfirmed={setLimit}
  allowEmpty
  placeholder="No limit"
  ariaLabel="Rate limit"
  min={1}
  label="Rate limit"
/>
```

**Spinner interaction:** Click an arrow to change by one step. Drag the spinner upward to increase or downward to decrease; each 5 pixels changes the value by `step`.

**Callback timing:** `onChange` is the draft callback — it fires per keystroke while typing and per step while dragging the spinner. `onChangeConfirmed` fires once when the edit is committed (Enter, blur, spinner click, drag release) and is the place for requests or other expensive work. `onCancel` fires on Escape, which also restores the current `value`.

**Props:** `value`, `onChange`, `onChangeConfirmed`, `onCancel`, `allowEmpty`, `placeholder`, `ariaLabel`, `min`, `max`, `step`, `label`, `disabled`, `className`, `style`, `size` (`default` | `small`)

---

### Dialog

**Replace:** Custom modals → `<Dialog>`

```tsx
import { Dialog } from '@kingsimba/nc-ui'

<Dialog
  open={isOpen}
  onClose={() => setOpen(false)}
  title="Confirm Delete"
  footer={
    <>
      <Button onClick={() => setOpen(false)}>Cancel</Button>
      <Button variant="danger" onClick={handleDelete}>Delete</Button>
    </>
  }
>
  <p>Are you sure you want to delete this item?</p>
  <p>This action cannot be undone.</p>
</Dialog>

// Without footer
<Dialog
  open={isOpen}
  onClose={() => setOpen(false)}
  title="Information"
>
  <p>Your data has been saved.</p>
</Dialog>
```

**Props:** `open`, `onClose`, `title`, `footer`, `children`, `style`, `className`, `onOk`, `onSave`, `onDelete`, `onCancel`, `onConnect`, `footerType`, `closeOnOverlay`, `primaryDisabled`, `fullScreen`, `hideTitleBar`, `onContentHeightChange`

---

## App Components

### AppDialog

Renders an app in a fullscreen portal overlay:

```tsx
import { AppDialog } from "@kingsimba/nc-ui";

<AppDialog
  appId="calculator"
  open={isOpen}
  onClose={() => setOpen(false)}
  style={{ maxWidth: 480, maxHeight: 700 }}
/>;
```

**Props:** `appId`, `open`, `onClose`, `closeOnBackdrop`, `className`, `style`

---

## Form Controls

### Checkbox

```tsx
import { Checkbox } from '@kingsimba/nc-ui'

<Checkbox
  checked={agreed}
  onChange={setAgreed}
  size="tiny"
  label="I agree to the terms"
/>

// Indeterminate state
<Checkbox
  checked={someChecked}
  indeterminate={someChecked && !allChecked}
  onChange={toggleAll}
  label="Select all"
/>
```

**Indeterminate:** renders a dash instead of the tick and sets `aria-checked="mixed"`. Clicking still calls `onChange(!checked)`, so the parent decides whether to clear or select everything.

**Props:** `checked`, `onChange`, `label`, `indeterminate`, `size`(`default` | `small` | `tiny`), `disabled`

---

### Toggle (Switch)

```tsx
import { Toggle } from '@kingsimba/nc-ui'

<Toggle
  checked={enabled}
  onChange={setEnabled}
  label="Enable notifications"
/>

<Toggle
  checked={darkMode}
  onChange={setDarkMode}
  disabled={loading}
/>
```

**Props:** `checked`, `onChange`, `label`, `disabled`

---

### Slider

```tsx
import { Slider } from "@kingsimba/nc-ui";

<Slider value={volume} onChange={setVolume} min={0} max={100} label="Volume" />;
```

**Props:** `value`, `onChange`, `min`, `max`, `label`, `disabled`

---

## Display Components

### Alert

```tsx
import { Alert } from '@kingsimba/nc-ui'

<Alert type="info" onClose={() => setShowInfo(false)}>
  This is an informational message.
</Alert>

<Alert type="success">
  Your changes have been saved!
</Alert>

<Alert type="warning">
  Please review your input.
</Alert>

<Alert type="error">
  An error occurred. Please try again.
</Alert>

// Legacy code + text layout is also supported
<Alert
  code={404}
  text="The requested resource could not be found."
  type="error"
  button={{ text: 'Retry' }}
  onAction={handleRetry}
/>
```

**Props:** `type` ('info' | 'success' | 'warning' | 'error'), `children`, `onClose`, `code`, `text`, `button`, `onAction`, `className`, `style`

---

### ActivityIndicator (Spinner)

```tsx
import { ActivityIndicator } from '@kingsimba/nc-ui'

// Inline spinner
<ActivityIndicator />
<ActivityIndicator size="small" />
<ActivityIndicator size="large" />

// Custom color
<ActivityIndicator color="#3b82f6" />

// Full-screen overlay
<ActivityIndicator overlay />
```

**Props:** `size`, `color`, `overlay`, `className`

---

### Battery

```tsx
import { Battery } from "@kingsimba/nc-ui";

<Battery percentage={0.75} colored />
<Battery percentage={0.15} status="charging" colored />

// Custom right-side icon (overrides the status-based lightning icon;
// the icon inherits the battery color, so use currentColor)
<Battery percentage={0.6} status="charging" icon={<PlugIcon />} />
```

**Props:** `percentage` (0–1), `status` (`charging` | `discharging` | `full`), `darkMode`, `colored`, `icon`

---

### Notification (Toast)

```tsx
import { showNotification } from "@kingsimba/nc-ui";

// Success
showNotification({
  message: "Item saved successfully",
  type: "success",
  duration: 3000,
});

// Error
showNotification({
  message: "Failed to save item",
  type: "error",
  duration: 5000,
});

// Info
showNotification({
  message: "Loading your data...",
  type: "info",
});

// Warning
showNotification({
  message: "Please review your changes",
  type: "warning",
});
```

Render `<NotificationContainer />` once near your app root to display the toast stack.

`notificationManager.show({...})` is also exported if you prefer the namespaced API.

---

## Layout Components

### ButtonGroup

```tsx
import { ButtonGroup } from '@kingsimba/nc-ui'

<ButtonGroup
  value={alignment}
  onChange={setAlignment}
  options={[
    { key: 'left', label: 'Left' },
    { key: 'center', label: 'Center' },
    { key: 'right', label: 'Right' },
  ]}
/>

<ButtonGroup
  value={alignment}
  onChange={setAlignment}
  options={[
    { key: 'left', label: 'Left' },
    { key: 'center', label: 'Center' },
    { key: 'right', label: 'Right' },
  ]}
  size="small"
/>

<ButtonGroup
  value={selectedView}
  onChange={setSelectedView}
  options={[
    { key: 'table', label: 'Table' },
    { key: 'cards', label: 'Cards' },
  ]}
  disabled
/>
```

**Props:** `value`, `onChange`, `options` (array of `{ key, label, disabled? }`), `size` (`default` | `small` | `tiny`), `disabled`

---

### ListGroup

```tsx
import { ListGroup, ListGroupItem } from "@kingsimba/nc-ui";

<ListGroup title="Settings">
  <ListGroupItem onClick={() => openAccount()}>Account</ListGroupItem>
  <ListGroupItem>Dark Mode</ListGroupItem>
  <ListGroupItem showBorder={false}>Version 1.0.0</ListGroupItem>
</ListGroup>;
```

**ListGroup Props:** `title`, `titleTools`, `children`, `style` **ListGroupItem Props:** `children`, `onClick`, `showBorder`, `selectable`, `style`

---

### Tabs

Tab navigation header with optional toolbar and closable tabs. Supports plain strings or localized tab objects:

```tsx
import { Tabs } from '@kingsimba/nc-ui'

const [active, setActive] = useState('overview')

// 1. Simple string tabs
<Tabs
  tabs={['Overview', 'Details', 'Settings']}
  active={active}
  onChange={setActive}
/>

// 2. Object tabs (recommended for i18n to keep stable keys)
<Tabs
  tabs={[
    { id: 'overview', label: t('tab.overview') },
    { id: 'details', label: t('tab.details') },
    { id: 'settings', label: t('tab.settings') }
  ]}
  active={active} // holds the stable id: 'overview'
  onChange={setActive}
  orientation="horizontal"  // 'horizontal' | 'verticalLeft' | 'verticalRight'
  toolbar={<Button size="small">Action</Button>}  // optional
  multiline={false}  // wrap tabs to multiple lines
  onClose={(tabId) => handleClose(tabId)}  // optional, shows close button on each tab
  permanentTabs={['overview']}  // optional, these tabs won't have a close button
/>
```

**Props:** `tabs` (`(string | TabItem)[]`), `active`, `onChange`, `onClose`, `permanentTabs`, `orientation`, `toolbar`, `multiline`, `className`, `style`

---

### TabPanels & TabPanel

Content containers for tabs. Use `keepMounted` to preserve state (e.g., form inputs) when switching tabs:

```tsx
import { Tabs, TabPanels, TabPanel } from '@kingsimba/nc-ui'

const [active, setActive] = useState('Tab1')

<Tabs tabs={['Tab1', 'Tab2', 'Tab3']} active={active} onChange={setActive} />

{/* keepMounted=false (default): only active panel is mounted */}
<TabPanels active={active}>
  <TabPanel tab="Tab1">Content 1</TabPanel>
  <TabPanel tab="Tab2">Content 2</TabPanel>
</TabPanels>

{/* keepMounted=true: all panels stay mounted, preserves input state */}
<TabPanels active={active} keepMounted>
  <TabPanel tab="Tab1"><input type="text" /></TabPanel>
  <TabPanel tab="Tab2"><input type="text" /></TabPanel>
</TabPanels>
```

**TabPanels Props:** `active`, `keepMounted`, `className`, `style`
**TabPanel Props:** `tab` (string matching a tab label), `className`, `style`

---

## Advanced Components

### NavStack

Mobile-style stacked navigation:

```tsx
import { NavStack } from "@kingsimba/nc-ui";

function SettingsApp() {
  return (
    <NavStack
      pages={[
        {
          id: "home",
          title: "Settings",
          render: () => <SettingsHome />,
        },
        {
          id: "profile",
          title: "Profile",
          render: () => <ProfileSettings />,
        },
      ]}
    />
  );
}
```

---

### ContextMenu

Floating context menu sharing MenuBar styling and keyboard navigation, with icons, nested submenus, checkable items, and variants. Existing anchor-based usage remains supported. For right-click menus, prevent the native `contextmenu` event and pass `position={{ x: event.clientX, y: event.clientY }}`; coordinates take precedence over the anchor.

```tsx
import { ContextMenu } from "@kingsimba/nc-ui";
import { EditIcon, TrashIcon } from "@kingsimba/nc-ui/icons";

<ContextMenu
  open={isOpen}
  onClose={() => setOpen(false)}
  anchor={anchorElement}
  options={[
    { id: "view", label: "View", onClick: handleView },
    {
      id: "edit",
      label: "Edit",
      icon: <EditIcon />,
      variant: "primary",
      onClick: handleEdit,
    },
    { id: "sep1", type: "separator" },
    { id: "warn", label: "Reset", variant: "warning", onClick: handleReset },
    { id: "ok", label: "Confirm", variant: "success", onClick: handleConfirm },
    {
      id: "del",
      label: "Delete",
      icon: <TrashIcon />,
      variant: "danger",
      onClick: handleDelete,
    },
  ]}
/>;
```

**Props:** `open`, `onClose`, `options`, `anchor`, `anchorRef`, `preferredDirection`, `position`, `dir`, `aria-label`, `className`

The leading icon column is reserved only when the popup level contains at least one icon or a
checkable item; an all-text menu starts its labels at the item padding instead.
Popups default to `min-width: 240px`. Override `--nc-menubar-popup-min-width` from `className`
(e.g. `--nc-menubar-popup-min-width: 0`) to let a short menu shrink to its content.

**Option Props:** `id`, `label`, `icon`, `onClick`, `onSelect`, `variant`, `disabled`, `items` (recursive options), `shortcut`, `type` (`item`, `separator`, `label`, `checkbox`, `radio`), `checked`, `onCheckedChange`

**Option variants:** `default`, `primary`, `warning`, `success`, `danger`

---

### YamlTextArea

YAML or JSON editor with syntax highlighting and validation:

```tsx
import { YamlTextArea } from "@kingsimba/nc-ui/yaml";

<YamlTextArea
  value={yamlString}
  onChange={setYamlString}
  onValidationChange={(isValid, error) => console.log(isValid, error)}
  language="yaml"
  minHeight={180}
  maxHeight={320}
  allowNull={false} /* Reject null/empty values as validation errors */
/>;
```

**Props:** `value`, `onChange`, `onValidationChange`, `readOnly`, `minHeight`, `maxHeight`, `debounceMs`, `className`, `style`, `language`, `allowNull`

- Defaults: `readOnly={false}`, `minHeight={100}`, `debounceMs={500}`, `language="yaml"` (`'yaml' | 'json'`), `allowNull={true}`.
- `onValidationChange` has the signature `(isValid: boolean, error?: string) => void`. User edits are validated after `debounceMs`; changes to the `value` prop from the parent are validated immediately. Empty or whitespace-only content is valid.
- `allowNull={false}` rejects explicit `null` / `~` values and implicit empty YAML values such as `name:` with nothing after the colon.
- The editor always shows a line-number gutter. The error line is highlighted with a tinted background and wavy underline, and a `Line N: message` error is rendered below the editor.
- The Prism theme follows `--nc-bg` (re-checked when the root `class` or `data-theme` changes).

---

### CsvTextArea

Tab-separated text editor with per-column color highlighting, optional line numbers, and cursor tracking:

```tsx
import { CsvTextArea } from '@kingsimba/nc-ui'
import type { CsvTextAreaHandle, CsvCursorPosition } from '@kingsimba/nc-ui'

const csvRef = useRef<CsvTextAreaHandle>(null)

<CsvTextArea
  ref={csvRef}
  value={csvString}
  onChange={setCsvString}
  showLineNumbers              // optional line-number gutter
  highlightLine={3}            // highlight & scroll-into-view (1-based)
  onCursorChange={(pos) => {}} // { line, column, character, offset } – line/col/char are 1-based
  placeholder="Paste tab-separated data here…"
  style={{ height: 260 }}
/>

// Jump to line 5 programmatically
csvRef.current?.goToLine(5)

// Jump to specific line, column, and character (all 1-based)
csvRef.current?.goToPosition(2, 3, 1)
```

**Props:** `value`, `onChange`, `placeholder`, `className`, `style`, `showLineNumbers`, `highlightLine`, `onCursorChange`

**Ref methods:** `goToLine(line: number)`, `goToPosition(line: number, column: number, character: number)`

---

### CodeEditor

Code editor with Prism syntax highlighting and a line-number gutter. Pass a Prism language name, or use `detectLanguage(filename)` to infer it from a file name/extension:

```tsx
import { CodeEditor, detectLanguage } from "@kingsimba/nc-ui/code-editor";

<CodeEditor
  value={code}
  onChange={setCode}
  language="typescript" // Prism language; omit for plain text
  readOnly={false}
  minHeight={200}
  maxHeight={400}
  lineNumbers={true}
  showWhitespace={false} // Show space, tab, and line-ending markers
  tabSize={8}
  colorTheme="auto" // 'auto' follows the document; also accepts 'light' or 'dark'
/>;

// Auto-detect from a filename (returns undefined if unrecognized)
const lang = detectLanguage("script.py"); // 'python'
```

**Props:** `value`, `onChange`, `language`, `readOnly`, `minHeight`, `maxHeight`, `lineNumbers`, `showWhitespace`, `tabSize`, `colorTheme`, `className`, `style`

- Defaults: `readOnly={false}`, `minHeight={100}`, `lineNumbers={true}`, `showWhitespace={false}`, `tabSize={8}`, `colorTheme="auto"` (`'light' | 'dark' | 'auto'`).
- `colorTheme="auto"` picks light or dark from `--nc-bg` (re-checked when the root `class` or `data-theme` changes).

**Helper:** `detectLanguage(filename: string): string | undefined`

---

## Pre-configured Components

### CommonButtons

Ready-to-use icon buttons:

```tsx
import { CloseButton, EditButton, RefreshButton, TrashButton } from '@kingsimba/nc-ui'

<CloseButton onClick={handleClose} />
<EditButton onClick={handleEdit} />
<RefreshButton onClick={handleRefresh} loading={isRefreshing} />
<TrashButton onClick={handleDelete} />
```

---

## Icons

```tsx
import {
  CloseIcon,
  EditIcon,
  TrashIcon,
  ViewIcon,
  SendToInputIcon,
  SettingsIcon,
  // ... 58 icons available
} from '@kingsimba/nc-ui/icons'

<CloseIcon />
<CloseIcon size={24} />
<CloseIcon color="#3b82f6" />
<CloseIcon className="custom-class" />
```

Common icon props:

- `size` (default `24`), `className`, `style` — supported by every icon.
- `CloseIcon` also supports `color` (default `currentColor`) and `strokeWidth` (default `2`). Other icons ignore `color` and `strokeWidth` at runtime even though `IconProps` includes them.

### Complete Icon List (58 icons)

- **Navigation**: `ChevronDownIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `ChevronUpIcon`, `ExternalLinkIcon`, `MenuIcon`
- **View & search**: `EyeHiddenIcon`, `FilterIcon`, `SearchIcon`, `ViewIcon`
- **Edit & files**: `CopyIcon`, `CopyFilledIcon`, `DownloadIcon`, `EditIcon`, `EmptyFolderIcon`, `SaveIcon`, `TrashIcon`, `TrashFilledIcon`
- **Actions**: `CloseIcon`, `DoubleClickIcon`, `HistoryIcon`, `MinusIcon`, `MoreHorizontalIcon`, `MoreIcon`, `PlusIcon`, `RefreshIcon`, `RevertIcon`, `SendToInputIcon`
- **Media**: `PauseIcon`, `PauseFilledIcon`, `PlayIcon`, `PlayFilledIcon`, `StopIcon`, `StopFilledIcon`
- **Status & theme**: `InfoIcon`, `InfoFilledIcon`, `KeyIcon`, `LockIcon`, `MoonIcon`, `MoonFilledIcon`, `PowerIcon`, `QuestionIcon`, `QuestionFilledIcon`, `StarIcon`, `StarFilledIcon`, `SunIcon`, `SunFilledIcon`, `UnlockIcon`, `WarningIcon`, `WifiIcon`
- **People**: `UserIcon`
- **Devices & apps**: `CameraIcon`, `ConsoleIcon`, `HideAppsIcon`, `PieChartIcon`, `PlugIcon`, `PlugFilledIcon`, `SettingsIcon`

---

## Migration Quick Reference

| HTML Element              | nc-ui Component           |
| ------------------------- | ------------------------- |
| `<button>`                | `<Button>`                |
| `<input type="text">`     | `<Input>`                 |
| `<input type="password">` | `<Input type="password">` |
| `<input type="number">`   | `<NumberInput>`           |
| `<textarea>`              | `<Input multiline>`       |
| `<select>`                | `<ComboBox>`              |
| `<select multiple>`       | `<MultiSelect>`           |
| `<input type="checkbox">` | `<Checkbox>`              |
| `<input type="range">`    | `<Slider>`                |
| Custom modal              | `<Dialog>`                |
| Custom toast              | `showNotification()`      |

---

## TypeScript Support

All components export their props interfaces:

```tsx
import type {
  ButtonProps,
  InputProps,
  ComboBoxProps,
  DialogProps,
  // ... etc
} from "@kingsimba/nc-ui";

// Extend or reuse in your components
interface MyCustomButtonProps extends ButtonProps {
  customProp: string;
}
```

---

## Styling

All components use `nc-` prefixed classes and CSS variables. See `architecture.md` for theming details.

```css
/* Override theme */
:root {
  --nc-primary: #your-color;
  --nc-danger: #your-danger-color;
}

/* Custom component styles */
.nc-button.my-custom-button {
  /* your overrides */
}
```
