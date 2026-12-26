---
name: nc-ui-guidance
description: |
  Reference for building UI with @kingsimba/nc-ui, a lightweight React component library. Use when writing or editing React/TSX/JSX/CSS in a project that uses or develops @kingsimba/nc-ui — always prefer nc-ui components over native HTML form elements.
  Trigger immediately for: buttons, inputs, textareas, selects/combos, checkboxes, number inputs, sliders, toggles, dialogs/modals, tabs, menus, notifications, alerts, toolbars, lists, theming, CSS classes/variables, density/size tokens, translations/i18n, windowed apps/app framework, or updating nc-ui components and their docs.
  DO NOT trigger for: backend (SQL, ORMs, API routes), infra/scripts (CI/CD, Docker, Actions, Python/Go/Git), or projects that do not use @kingsimba/nc-ui.
---

# nc-ui Guidance

`@kingsimba/nc-ui` provides React components, global utility styles, and an optional app framework. Use nc-ui components for all UI instead of native HTML form elements.

## Workflow

1. Read the matching guide under `guides/` for your task (paths are relative to this skill folder) before writing code. Read only what you need.
2. Apply the critical rules below.
3. Verify the change against the guide's rules (props, value-based `onChange`, imports, CSS prefixes).
4. If the project contains a copied `docs/nc-ui-ai-reference/` folder or `.github/instructions/nc-ui.instructions.md` copy, prefer this skill and suggest removing the stale copy.

<!-- prettier-ignore -->
| Task | Guide |
| --- | --- |
| Component props, usage examples, migrating native HTML to nc-ui | `guides/components.md` |
| Architecture, conventions, theming, i18n, project structure | `guides/architecture.md` |
| Headings, text, code, tags, blocks, cards, lists (no `nc-` prefix) | `guides/global-utility-styles.md` |
| Customize theme colors, brand accents and light/dark presets | `guides/theme-colors.md` |
| Density presets (`data-nc-density`) and size token overrides | `guides/size-tokens.md` |
| Real-world examples and common mistakes | `guides/examples-and-antipatterns.md` |
| Windowed app framework (`appRegistry`, `useApp`, `runningAppsStore`) | `guides/app-framework.md` |
| App-specific translations (two-tier i18n) | `guides/translation-guide.md` |

## Critical Rules

### Use nc-ui components, not native HTML

<!-- prettier-ignore -->
| Native HTML | Use instead |
| --- | --- |
| `<button>` | `<Button>` |
| `<input type="text">` | `<Input>` |
| `<textarea>` | `<Input multiline>` |
| `<select>` | `<ComboBox>` |
| `<input type="number">` | `<NumberInput>` |
| `<input type="checkbox">` | `<Checkbox>` |
| `<input type="range">` | `<Slider>` |

### Imports

```tsx
import { Button, Input, ComboBox, Dialog } from "@kingsimba/nc-ui";
import "@kingsimba/nc-ui/styles.css";

// Icons use a separate entry point
import { CloseIcon, EditIcon } from "@kingsimba/nc-ui/icons";

// Optional heavy entry points
import { YamlTextArea } from "@kingsimba/nc-ui/yaml";
import { CodeEditor, detectLanguage } from "@kingsimba/nc-ui/code-editor";
```

### Value-based `onChange`

nc-ui inputs pass values directly, not DOM events:

```tsx
// ✅ Correct
<Input value={text} onChange={setText} />
<ComboBox value={id} onChange={setId} options={options} />

// ❌ Wrong
<Input value={text} onChange={(e) => setText(e.target.value)} />
```

Exception: `Button` keeps the standard React `onClick` event handler.

### CSS conventions

- Component classes and CSS variables use the `nc-` prefix: `.nc-button`, `.nc-primary`, `--nc-primary`, `--nc-text`, `--nc-danger`.
- Global utility classes do **not** use the prefix: `.h1`–`.h4`, `.weak`, `.weaker`, `.code-block`, `.tag`, `.block`, `.card`, `.no-dots`.
- Use `--nc-*` variables instead of hardcoded colors; support light/dark via `:root` / `:root.dark`.
- Density: default is implicit; opt in with `<html data-nc-density="comfortable">`. Override tokens in `:root` after importing `@kingsimba/nc-ui/styles.css` (see `guides/size-tokens.md`).

### Documentation and examples

- Live demo: https://kingsimba.github.io/nc-ui/
- npm package: https://www.npmjs.com/package/@kingsimba/nc-ui
