# Customize nc-ui theme colors

Import `@kingsimba/nc-ui/styles.css` first, then load your own stylesheet. Override `--nc-primary` on the document root so buttons, selection states and derived notification colors share the same accent, including in portals. No provider or library edit is needed.

## Set a brand color

```css
:root {
  --nc-primary: #395b77;
}

:root.dark {
  --nc-primary: #497294;
  --nc-tab-active-color: #a1bdcf;
}
```

Light tabs fall back to `--nc-primary`. Dark tabs use a separate, brighter text color. Keep the `.dark` class on `<html>` and match the `:root.dark` selector in your override; a plain `:root` rule cannot override it by source order alone.

## Switch presets at runtime

For an optional blue preset, change the selectors above to `:root[data-accent="blue"]` and `:root.dark[data-accent="blue"]`. The attribute belongs to your app; it only works with those CSS rules.

```ts
const root = document.documentElement;
root.dataset.accent = 'blue';
root.classList.toggle('dark', true);
```

Use `delete document.documentElement.dataset.accent` to restore the built-in teal without changing the current mode. Avoid setting an inline `--nc-primary` on `<html>`: it would take precedence over both stylesheet rules.

## Check the result

- Try **UI Components > Styles > Theme Color** in the demo. Switch modes and check primary buttons, active tabs, focus indicators and selection states. Check normal text against its background for at least 4.5:1 contrast.
- For a broader palette, pair `--nc-bg`, `--nc-bg-secondary`, `--nc-bg-tertiary` and `--nc-bg-quaternary` with `--nc-text`, `--nc-text-weak` and `--nc-border` in both modes.
- Keep `--nc-danger`, `--nc-warning` and `--nc-success` distinct from the brand color. Use `var(--nc-primary)` in app styles instead of repeating the hex value.