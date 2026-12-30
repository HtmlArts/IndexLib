# HtmlArts React Reader — Delivery Plan

## Objective

Deliver a React implementation of the HtmlArts library and reader that uses the supplied
System Design handbook as its first structured publication, preserves the existing
local-first safety and storage model, and continues to ship as one standalone
`HtmlArtsV1.html` artifact.

This plan is the execution sequence for [task.md](./task.md); the architecture and
responsibility boundaries are in [design.md](./design.md), and the product acceptance
baseline is [indexlibPRD.html](./indexlibPRD.html).

## Delivery sequence

| Phase | Outcome | Depends on | Gate |
|---|---|---|---|
| 0. Baseline | Existing build, schemas, tests, and UI behavior recorded | None | Current workflows and data contracts are known |
| 1. Seed model | Handbook converted into a validated static 114-folio manifest | Phase 0 | All folios, IDs, order, and internal links validate |
| 2. Safe reader pipeline | Sanitized source and structured/fallback rendering work without executing content | Phases 0–1 | Safety fixtures pass; handbook and ordinary HTML both open |
| 3. React UI | Library, reader, contents, and navigation workflows implemented | Phases 1–2 | Open, navigate, and return journeys pass |
| 4. Persistence | Annotations, migrations, and snapshots preserve relationships and data | Phases 0–3 | Save/reopen and snapshot round-trip pass |
| 5. Release hardening | Visual, offline, accessibility, and single-artifact validation complete | Phases 0–4 | PRD acceptance criteria pass and limitations are recorded |

## Phase details

### Phase 0 — Baseline

Inspect the current repository’s actual implementation before choosing how much to replace.
Record build and test commands, current storage schemas, reader behavior, release packaging,
and representative screenshots. Confirm that existing data can be seeded and migrated in
tests. Keep all existing product features that are not explicitly out of scope.

**Decision gate:** Do not change the document schema or release pipeline until the current
contracts and migration path are understood.

### Phase 1 — Seed conversion

Build a deterministic converter for the supplied handbook. It must parse the static
publication data, not evaluate scripts in the source file. Verify exactly 114 folios,
including 100 topics and 10 part dividers, and validate all IDs, order, and internal
navigation destinations. Make progress and scrubber bounds data-driven.

**Decision gate:** Stop before UI integration if the converter drops or changes content,
or if link targets cannot be reconciled.

### Phase 2 — Safe ingestion and rendering

Connect the converter to the existing safe ingestion boundary. Preserve original source
and produce a separately sanitized reading representation. Use structured rendering only
for supported content; retain a safe original-content fallback. Block scripts, handlers,
active forms, unsafe links, and automatic remote resource loads.

**Decision gate:** Unsafe fixtures must demonstrate inert behavior before importing the
seed book into the normal library.

### Phase 3 — React workflow

Implement React around the existing library and reader domain boundaries. Deliver the
catalog open/return journey, responsive reader, contents search/jump, navigation controls,
dynamic progress, and explicit empty/error/loading states. Maintain keyboard and reduced
motion behavior.

**Decision gate:** A reviewer unfamiliar with the code must be able to open the book,
navigate to a topic, and return to the catalog without implementation knowledge.

### Phase 4 — Data continuity

Integrate annotation and snapshot operations through repositories/services. Persist
annotations by stable document and folio identity. Verify supported legacy migration
before cleanup; test snapshot import/export using a clean browser profile.

**Decision gate:** All test records and associations must survive save, close, reopen,
migration, and snapshot restore. Failed writes must remain visibly failed.

### Phase 5 — Release hardening

Apply the exact HtmlArts shell tokens while retaining the book palette inside the isolated
reader. Confirm core workflows offline. Run the defined unit, browser, accessibility,
security-fixture, migration, and snapshot suites. Build exactly one standalone
`HtmlArtsV1.html` release artifact.

**Decision gate:** Do not claim release readiness until all PRD acceptance criteria pass
and browser/device coverage is recorded.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Seed HTML depends on JavaScript to create pages | Convert static data through a reviewed adapter; never execute source scripts |
| Current reader schema differs from handbook shape | Validate conversion separately; use explicit structured-folio contract and safe fallback |
| Fixed page-count assumptions break navigation | Derive count and position from validated folio manifest |
| Publication CSS leaks into React shell | Keep rendering isolated and scope publication styles |
| External assets break offline mode | Bundle assets where appropriate and provide system/local fallbacks |
| React rewrite damages existing local data | Preserve schema compatibility; migration is versioned, tested, and non-destructive |
| Save UI claims success before commit | Await repository transaction and present failure explicitly |
| Page-turn gestures block scroll/accessibility | Keep visible buttons and keyboard navigation primary; honor reduced motion |
| Single-file build encourages coupling | Keep modular source and generate the release artifact through the established build |

## Release checklist

- [ ] All phases and their gates are complete.
- [ ] The handbook has 114 ordered folios and all expected 100-topic/10-part structure.
- [ ] Safe import and offline reading requirements pass.
- [ ] Annotations and snapshots preserve document/folio associations.
- [ ] HtmlArts shell palette and book palette are distinct and correctly applied.
- [ ] Existing supported library workflows and user data remain intact.
- [ ] One standalone `HtmlArtsV1.html` artifact is produced and tested.
- [ ] Browser/device matrix, test results, and remaining limitations are documented.
