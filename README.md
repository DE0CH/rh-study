# rh-study

Structured plain-text math notes, live proof dependency graph, and disposable interactive toys for studying the Riemann Hypothesis (starting with a clean skeleton around the statement of RH, ready to extend when auditing new proof attempts).

## Why this layout instead of a long PDF

- **Atomic notes (`notes/*.md`)** are the single durable source of truth: YAML frontmatter (`id`, `type`, `status`, `depends_on`, `symbols`) + standard LaTeX + `[[wikilinks]]` + Lamport-style collapsible proof outlines (`- Step { ... }`).
- **Interactive web reader (`src/`)** turns those notes into:
  - **Reader:** side-by-side reference pinning (compare two lemmas without scrolling back), hover-peek previews on `[[wikilinks]]`, reading trail, and collapsible proof skeletons.
  - **Graph:** topologically layered dependency DAG colored by verification status (`verified`, `blackbox`, `reading`, `question`, `suspicious`, `gap`), with upstream prerequisite and downstream blast-radius tracing.
  - **Notation:** auto-extracted symbol ledger that flags overloaded notation across notes.
  - **Toys:** live browser-side interactive widgets (Explicit Formula with off-line zero perturbation + Hardy's $Z(t)$ zero finder), paired with standalone high-precision Python scripts in `toys/`.
- **Disposable software:** everything in `src/` and `toys/` is small, dependency-light, and meant to be modified or thrown away freely while `notes/` stays clean and versioned in git.

## Quick start

```bash
npm install
npm run dev        # live-reloading local viewer (watches notes/*.md)
npm run check      # validate broken [[links]], missing depends_on, cycles, symbol overloads
npm test           # run unit tests for parser, DAG layout, and math routines
npm run build      # emit self-contained static site into dist/
```

For high-precision Python sanity checks (`mpmath` / `marimo`):

```bash
uv run --project toys python toys/check_functional_eq.py
uv run --project toys marimo edit toys/explicit_formula_marimo.py
```

## Authoring a note

Create `notes/<id>.md`:

```markdown
---
id: lem-my-estimate
title: Short descriptive title
type: lemma          # def | lemma | prop | thm | cor | conj | estimate | heuristic | question
status: reading      # verified | blackbox | reading | question | suspicious | gap
depends_on:
  - thm-analytic-continuation
symbols:
  - "E(T): error term in zero-counting formula"
---

## Intuition
One-paragraph high-level idea.

## Statement
Formal claim with $...$ or $$...$$ LaTeX.

## Proof
- Top-level proof step citing [[thm-analytic-continuation]] {
  - Sub-step detail (collapsed by default in Skeleton mode)
  - Further algebraic estimate
}
```
