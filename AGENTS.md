# Repository Guidelines

## Project Structure & Module Organization

This repository is a monorepo of presentation sources organized as `YEAR/<presentation-name>/`. Each presentation declares catalog metadata in `presentation.json` and may contain `slides/` for Slidev, top-level `slides.md` for Marp, `poster/` for Typst, plus local `assets/`, components, snippets, or demos. Reusable themes, components, logos, and diagrams belong in `shared/`; starting points for new work live in `templates/`. Repository automation is in `scripts/`, with catalog logic and tests under `scripts/lib/`. Generated output goes to `_site/` or presentation-specific `dist/` directories and must not be committed.

## Build, Test, and Development Commands

Enter the reproducible toolchain with `nix develop`. For Slidev and Marp, run `bun install --frozen-lockfile`, then `bun run dev` or `bun run build` in the individual deck directory. From the repository root:

- `bun x vp run create` — create a presentation from a template.
- `nix run .#build-post-2603` / `nix run .#watch-post-2603` — build or watch a Typst poster by name.
- `bun x vp run dev <name>` — preview a presentation.
- `bun x vp run build [name]` — build one presentation or the complete site with per-presentation caching.
- `bun x vp run test` — run catalog and creation tests.
- `nix flake check` — run formatting validation and Typst builds.
- `nix fmt` — apply treefmt formatting across supported file types.

## Coding Style & Naming Conventions

Use LF line endings and preserve Markdown prose wrapping. Let treefmt enforce Alejandra for Nix, Prettier for Markdown/JSON/YAML/TypeScript/Vue, typstyle for Typst, shfmt for shell, `terraform fmt`, and gofmt. Follow existing two-space indentation in TypeScript, JSON, and Vue. Use lowercase kebab-case for presentation directories and catalog names (for example, `nix-cache-05-27`); use descriptive PascalCase names for Vue components. Keep format-specific configuration beside the presentation and move genuinely reusable material into `shared/`.

## Testing Guidelines

Tests use Bun's `bun:test` API and follow the `*.test.ts` naming pattern. Add or update tests whenever catalog discovery, routes, metadata defaults, or artifact paths change. Before submitting, run the relevant Bun tests and `nix flake check`; build the affected presentation directly for content or configuration changes.

## Commit & Pull Request Guidelines

Recent history uses short, outcome-focused subjects, often in Japanese, with optional Conventional Commit prefixes such as `fix:`, `refactor:`, and `ci:`. Keep each commit scoped and use an imperative summary. Pull requests should explain the affected presentation or shared tooling, list verification commands, and link relevant issues. Include screenshots or exported pages for visible slide/poster changes, and do not include generated PDFs, `_site/`, `dist/`, or dependency directories.
