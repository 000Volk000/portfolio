<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## UI Design Rules

Follow these design rules in every UI built in this project:

- **Nested rounded corners**: Make the inner radius equal to the outer radius minus the padding (`r_inner = r_outer - padding`).
- **Borders**: Use alpha colors (e.g., `rgb(0 0 0 / 0.12)` or `rgb(255 255 255 / 0.12)` / `oklch(... / alpha)`) instead of solid hex values so borders blend into any background.
- **Palettes**: Build color palettes in `oklch()` instead of `hsl()` so equal lightness values look perceptually equal.
- **Gradients**: Interpolate gradients in OKLCH using `in oklch` (e.g., `linear-gradient(90deg in oklch, blue, orange)`) so midpoints do not turn muddy grey.
- **Icons**: Match each icon's `stroke-width` to the font weight of the text next to it.
- **Carousels**: Fade carousel edges with `mask: linear-gradient(90deg, transparent, black 15% 85%, transparent)`.
- **Icon swaps**: Blur the outgoing icon as it fades out (`filter: blur(4px)`).
- **Dark mode**: Show depth and elevation with progressively lighter surfaces rather than relying on drop shadows.
- **Full-height sections**: Use `100dvh` (`h-dvh` / `min-h-dvh`) instead of `100vh` to avoid viewport issues in Safari.
- **Product shots on a white background**: Apply `mix-blend-mode: multiply` (`mix-blend-multiply`) so the white background disappears.

## Git & Commit Rules

- Use **Conventional Commits** (`feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`, `perf:`, `test:`, etc.).
- Make **frequent, small, atomic commits** with minimal changes per commit — **every distinct change gets its own commit**.

## Agent skills

### Issue tracker

GitHub Issues in `000Volk000/portfolio` via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout (`GLOSSARY.md` and `docs/adr/` at the repo root). See `docs/agents/domain.md`.

