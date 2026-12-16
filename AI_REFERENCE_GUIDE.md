# AI Reference Documentation

nc-ui ships its AI guidance as the `nc-ui-guidance` skill in `skills/nc-ui-guidance/`. The folder is included in the npm package, so projects can install it globally once instead of copying docs into every repository.

## Install for All Projects

From the nc-ui checkout (symlink, updates apply immediately):

```bash
pnpm skill:install
```

From npm (copy, re-run after upgrading `@kingsimba/nc-ui`):

```bash
pnpx @kingsimba/nc-ui@latest skill install
```

Both commands install into `~/.agents/skills/nc-ui-guidance`, which Copilot and other agent tools discover automatically. For installer options (`--link` / `--copy`) or removal:

```bash
nc-ui-skill install --copy
nc-ui-skill uninstall
```

## Skill Layout

```
skills/nc-ui-guidance/
├── SKILL.md                  # Entry point: triggers, critical rules, guide router
└── guides/
    ├── components.md         # All components API and examples
    ├── architecture.md       # Conventions, theming, structure
    ├── global-utility-styles.md
    ├── size-tokens.md
    ├── examples-and-antipatterns.md
    ├── app-framework.md
    └── translation-guide.md
```

## Migrating Existing Projects

Remove copied docs and AI entry files:

```bash
rm -rf docs/nc-ui-ai-reference
rm -f .github/instructions/nc-ui.instructions.md .claude/project-context.md
```

The global skill triggers automatically in projects that use `@kingsimba/nc-ui`.

## Maintaining

- Keep `SKILL.md` as a concise router; put detailed content in `guides/`.
- When adding or changing components, update `guides/components.md`.
- Check `pnpm format:check` after editing markdown.
