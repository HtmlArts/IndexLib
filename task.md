# HtmlArts React Reader — Implementation Tasks

This checklist implements the requirements in [indexlibPRD.html](./indexlibPRD.html)
using the boundaries in [design.md](./design.md). Complete tasks in order within each
phase; keep import, rendering, storage, and application UI separately testable.

## Phase 0 — Baseline and decisions

- [ ] Confirm the current HtmlArts build/test commands and standalone artifact process.
- [ ] Record the current document, content, annotation, and snapshot schemas before changes.
- [ ] Capture baseline screenshots of the catalog, reader, and supplied handbook.
- [ ] Confirm supported browser matrix, import size limit, and existing IndexedDB migration
      behavior against the repository’s current product requirements.
- [ ] Define a test fixture for the supplied handbook without executing its scripts.

**Exit:** Existing behavior and data contracts are documented; no storage or release
assumptions are implicit.

## Phase 1 — Domain model and handbook seed conversion

- [ ] Define and validate a stable folio manifest schema.
- [ ] Implement a seed adapter that reads the handbook’s static page data without
      evaluating source JavaScript.
- [ ] Convert the handbook into 114 ordered folios: cover, about, contents, 10 dividers,
      100 topics, and field guide.
- [ ] Validate unique folio IDs, order, titles, topic/part numbering, and internal
      navigation references.
- [ ] Replace hardcoded folio counts and scrubber limits with values derived from the
      validated manifest.
- [ ] Add focused tests for valid conversion, malformed page records, duplicate IDs,
      missing content, and invalid link targets.

**Exit:** Seed conversion is deterministic, validates the complete handbook, and emits no
executable content.

## Phase 2 — Safe ingestion and reader rendering

- [ ] Implement the HTML ingestion pipeline: input validation, metadata extraction,
      source preservation, sanitization, and rendering-strategy selection.
- [ ] Ensure unsupported publications fall back to safe original-content rendering rather
      than being rejected or misclassified.
- [ ] Add the handbook’s converted content as a structured publication document.
- [ ] Isolate publication CSS from HtmlArts application styles.
- [ ] Keep scripts, event handlers, active forms, unsafe URL schemes, and automatic remote
      resource loads inactive.
- [ ] Require explicit confirmation before following outbound links.
- [ ] Provide offline fallbacks for fonts and mathematical notation.
- [ ] Add tests proving that unsafe fixture content cannot execute or alter the shell.

**Exit:** The handbook and a sanitized ordinary HTML document both open safely; active
content does not run.

## Phase 3 — React application and reader UI

- [ ] Add the React shell without changing the existing product’s local-first behavior or
      single-file release contract.
- [ ] Implement library/catalog views and document open/return workflow.
- [ ] Implement `ReaderPage`, `ReaderToolbar`, `ContentsPanel`, `FolioViewport`, and
      `PageScrubber` according to [design.md](./design.md).
- [ ] Implement next/previous, first/last, direct TOC navigation, keyboard navigation,
      and dynamic progress display.
- [ ] Ensure UI state is derived from the selected document and folio list; do not use
      fixed page totals or stale document content.
- [ ] Add loading, empty, not-found, error, and unavailable-content states.
- [ ] Add responsive layout and reduced-motion handling.
- [ ] Add keyboard, focus, accessible-name, zoom, and touch-target checks.

**Exit:** A first-time reader can open the handbook, locate a topic, navigate, and return
to the library using visible and accessible controls.

## Phase 4 — Annotations and persistence

- [ ] Connect React UI to repository/service APIs; prohibit direct IndexedDB access in
      presentation components.
- [ ] Persist annotations by stable document ID and folio ID.
- [ ] Restore annotations for the selected document/folio only.
- [ ] Surface save-in-progress, saved, and save-failed states accurately.
- [ ] Add migration tests for existing annotation formats and verify data before any
      cleanup.
- [ ] Add snapshot export/import round-trip coverage for documents, content, folios, and
      annotations.

**Exit:** Annotations persist and restore to the correct folio, and storage failures are
visible without losing the previous verified data.

## Phase 5 — Design fidelity, offline behavior, and release

- [ ] Apply the exact HtmlArts shell palette and typography from [design.md](./design.md).
- [ ] Preserve the handbook’s content palette without allowing its CSS to affect the shell.
- [ ] Remove core runtime dependencies on remote font, icon, styling, polyfill, or math
      services; provide local assets/fallbacks as needed.
- [ ] Verify the catalog, handbook, contents, and annotations with the network disabled.
- [ ] Build and verify the single `HtmlArtsV1.html` standalone release artifact.
- [ ] Run unit, browser, accessibility, security-fixture, migration, and snapshot tests.
- [ ] Record the tested browser/device matrix and any remaining limitations.

**Exit:** Release artifact opens offline and meets the PRD acceptance criteria.

## Cross-cutting completion checklist

- [ ] No imported script or event handler executes in the default reader.
- [ ] No external resource loads automatically from publication content.
- [ ] No failed import, save, migration, or snapshot is represented as successful.
- [ ] No handbook folio is silently omitted, reordered, or duplicated.
- [ ] No hardcoded 18-page bounds remain in the book navigation.
- [ ] Existing documents and annotations survive supported upgrades.
- [ ] Application shell and publication styles remain isolated.
- [ ] All new user-visible workflows have focused automated coverage.
