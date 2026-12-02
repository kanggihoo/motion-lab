---
name: curate-terms
description: >-
  Curate UI, motion, style, and UX terms into docs/terms/ from external sources
  (repos, sites, videos, design systems), or check whether a term is already
  implemented in src/terms/data/, documented in docs/terms/, or excluded.
---

# Curate Terms

Maintain the term dashboard catalog in `docs/terms/`. Read the live rules and counts from the repository rather than assuming fixed numbers.

## 1. Baseline

Read `docs/terms/README.md` for inclusion criteria, card fields, and section rules, then run `pnpm check:terms` to capture current section counts and validation status.

**Done when**: Every active section, its current count, and the inclusion/source rules from `docs/terms/README.md` are in hand.

## 2. Extract and Cross-Check

When inspecting an external source, extract its full item list first, then cross-check against the repository using `pnpm check:terms --find <query>` (or `--missing [section]` for status queries). Classify every item into one of four buckets:

- `[code+doc]`: implemented in `src/terms/data/` and documented
- `[doc-only]`: documented in `docs/terms/`, awaiting implementation
- `[excluded]`: previously rejected in `docs/terms/README.md`
- `[not-found]`: genuine candidate for triage

**Done when**: Every extracted item is accounted for in one of the four buckets.

## 3. Triage and Propose

Evaluate every `[not-found]` candidate against the core bar in `docs/terms/README.md` (*does knowing the name change the AI prompt or implementation?*) and assign one disposition:

- **New card**: Distinct concept with a 1-second interactive demo and clear CSS/HTML/GSAP/UX implementation hooks. Append `*(추가)*` to its heading.
- **Absorb into existing demo**: Situational variant of an existing card (`Empty State`, `Error State`, `Loading State`); add it as a scenario tab and list search aliases in `관계`.
- **Single cheat-sheet card**: Individually trivial names that are high-value together for prompting (`Icon Names`); bundle into one interactive reference card.
- **Exclude**: Basic terms already known, domain/business flows (checkout, booking, auth), decorative-only typography art, granular chart variants when `Chart` covers the family, or theory with no UI/timing hook.

Present the proposed additions (grouped by section and disposition) and the grouped exclusions to the user. Wait for explicit user confirmation before editing any file in `docs/terms/`.

**Done when**: The user has confirmed the exact items, target sections, and dispositions to apply.

## 4. Author and Sync

Write each confirmed item into its `docs/terms/<section>.md` using the card format in `docs/terms/README.md` (`무엇`, `데모`, `요청 예문`, `구현`, `관계`, `출처`):

- **Sources**: Include an official primary link (`MDN`, `W3C`, `WAI-ARIA APG`, `Laws of UX`, `NN/g`, or official design system docs) on every non-`style.md` card. Leave `style.md` entries without an `출처` line.
- **Demos**: Design every demo to start on user action (click, hover, focus, scroll, or replay button) and support keyboard interaction.
- **Sync tables**: Update the section file's header summary table and total, then update `docs/terms/README.md` (section table, total count, and `결정 기록` with today's date).
- **Scope**: Leave `src/terms/` code untouched unless implementation was explicitly requested.

**Done when**: Every confirmed item is written in full format and all section tables, totals, and decision logs match.

## 5. Verify

Run `pnpm check:terms` and `git status -s`.

**Done when**: `pnpm check:terms` exits 0 with matching section/total counts and `git status -s` shows only the intended `docs/terms/` files.
