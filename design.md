# HtmlArts React Reader — Design

## 1. Purpose

Define the application and content architecture for implementing the [HtmlArts React
Reader](./indexlibPRD.html). The initial structured publication is the supplied
[System Design Engineering Handbook](./System_Design_Engineering_Handbook_Physical_Writing.html).

The handbook is a publication, not a component library. React owns HtmlArts application
interfaces and controls; book pages remain content data rendered through a safe, isolated
reader boundary.

## 2. Design principles

1. **One publication, one library document.** Its folios are ordered content records, not
   independent catalog entries.
2. **Local-first.** IndexedDB is the runtime source of truth. No account or backend is
   required for core workflows.
3. **Untrusted by default.** Imported HTML is source material, not executable application
   code or a privileged plugin.
4. **Separate source from presentation.** Keep original source distinct from sanitized
   reader content and rendering metadata.
5. **Explicit boundaries.** UI components orchestrate; domain services validate,
   transform, persist, and report errors.
6. **Progressive reading controls.** Gestures and page-turn effects enhance but never
   replace accessible buttons, keyboard controls, or ordinary scrolling.
7. **Preserve HtmlArts identity.** Application chrome uses HtmlArts tokens; publication
   styling remains isolated to the publication surface.
8. **Single-file release.** Modular development output builds into the established
   `HtmlArtsV1.html` release artifact.

## 3. System context

```text
┌────────────────────── HtmlArts React app ────────────────────────┐
│                                                                  │
│  Library / Catalog ── Import UI ── Reader route                  │
│       │                  │             │                         │
│       │                  ▼             ├── Toolbar / Contents    │
│       │          Ingestion pipeline    ├── Folio viewport        │
│       │                  │             └── Annotation layer      │
│       └──────────┬───────┴────────────────────┐                  │
│                  ▼                            ▼                  │
│          Document repository           Annotation repository    │
│                  └──────────── IndexedDB ─────┘                  │
│                                  │                               │
│                          Snapshot service                        │
└──────────────────────────────────┼───────────────────────────────┘
                                   ▼
                        User-selected HTML snapshot
```

### Trust boundaries

- **File → ingestion:** Treat every selected file as untrusted. Enforce size/type limits,
  parse as data, sanitize, and validate before persistence.
- **Reader → publication:** Render only the safe representation through the established
  script-disabled sandbox boundary. Do not grant publication content access to React
  state, IndexedDB, or application navigation.
- **UI → storage:** UI requests domain operations through repositories/services. No
  component writes directly to IndexedDB.
- **Snapshot → app:** Validate schema, version, IDs, and document/content/annotation
  relationships before accepting a snapshot.

## 4. React application structure

```text
src/
  app/
    App.jsx
    routes.js
  components/
    dialogs/
    library/
    reader/
    shared/
  features/
    ingestion/
    annotations/
    snapshots/
  domain/
    documents.js
    folios.js
    validation.js
  storage/
    database.js
    documentRepository.js
    annotationRepository.js
    snapshotService.js
  reader/
    ReaderHost.jsx
    readerBridge.js
  styles/
    tokens.css
    app.css
    reader.css
  seed/
    systemDesignBookAdapter.js
```

This is a responsibility map, not a mandate to create a module per file. Keep pure
validation and transformation logic independent of React. Keep the existing project build
and release contract; do not add a server dependency to solve a client-side boundary.

### Component responsibilities

| Component | Responsibility | Must not |
|---|---|---|
| `AppShell` | Top-level layout and route/view switching | Parse imported HTML |
| `LibraryPage` | Catalog search, browse, open, and document actions | Own persistence implementation |
| `DocumentCard` | Present document metadata and open action | Render executable source |
| `ImportDialog` | File selection, progress, validation results, errors | Report success before commit |
| `ReaderPage` | Compose reader controls and viewport; own selected document/folio UI state | Persist directly |
| `ReaderToolbar` | Return, contents, theme, annotation actions | Depend on publication markup |
| `ContentsPanel` | Search and navigate parts/topics/folios | Assume a fixed number of folios |
| `FolioViewport` | Host the safe representation for the selected folio | Run publication scripts |
| `PageScrubber` | Navigate the document’s actual folio range | Use hardcoded min/max values |
| `AnnotationLayer` | Capture and show annotation input for the selected folio | Store annotations under a global page index |
| `SnapshotControls` | Start snapshot save/import and show outcomes | Claim an automatic file overwrite |

## 5. Document and folio model

### Document

One record describes a library publication:

```js
{
  id,
  title,
  author,
  language,
  description,
  category,
  sourceFilename,
  sourceFormat,
  renderingStrategy,
  createdAt,
  updatedAt,
  sizeBytes,
  visitCount
}
```

Use the repository’s existing document schema as the compatibility baseline. Add fields
only through a versioned migration and keep defaults explicit.

### Content

Store original source separately from the safe reading representation. For the handbook,
the reviewed seed adapter converts the static `BOOK_DATA.pages` structure into a
validated folio manifest. It must not evaluate the original script.

```js
{
  documentId,
  originalHtml,
  safeHtml,
  folios: [
    {
      id,
      order,
      title,
      kind,
      partNumber,
      topicNumber,
      category,
      safeHtml
    }
  ],
  updatedAt
}
```

`kind` is one of `cover`, `frontmatter`, `contents`, `divider`, `topic`, or `backmatter`.
Folio IDs are stable and unique within a document. Ordering is explicit; UI indexes are
derived from the ordered folio list and never act as persistent IDs.

### Annotations

Associate annotations with stable document and folio IDs, not the current reader index:

```js
{
  documentId,
  folioId,
  strokes,
  updatedAt
}
```

If existing annotations only support document/page indexes, migrate through a tested
mapping and preserve the original data until integrity verification succeeds.

## 6. Ingestion and rendering flow

1. User selects a supported local HTML file.
2. Validate file type and configured size limit before reading.
3. Parse as inert HTML; do not insert the source into the active application DOM.
4. Preserve source, extract metadata, sanitize, and derive a safe reader representation.
5. Select structured-folio presentation only when the explicit supported schema validates;
   otherwise use safe original-content presentation.
6. For the bundled handbook seed only, run a reviewed adapter over its static data format.
   Validate all 114 folios, stable IDs, ordering, and cross-links.
7. Persist document metadata and content transactionally; report success only after commit.
8. Open the document in the reader and show a useful error if the content cannot be loaded.

Scripts, event attributes, active forms, unsafe URL schemes, and automatic remote resource
loads are prohibited in the default reader. Outbound links require explicit user
confirmation. Missing external fonts or math rendering must not prevent core reading.

## 7. Reader behavior and UI states

### Navigation

- Previous/next controls and first/last actions operate on the folio list.
- Contents entries navigate to a folio by stable ID.
- The scrubber maps to the ordered folio list and derives its maximum dynamically.
- Keyboard arrows and page keys navigate when focus is not in an editable control.
- Pointer/touch gestures may turn pages but must not interfere with vertical scrolling,
  annotation input, or interactive reader controls.
- The page-turn animation is optional; reduce or remove it when reduced motion is enabled.

### UI states

| State | Expected presentation |
|---|---|
| Empty library | Explain local storage and offer import/create actions |
| Importing | Show progress or a busy state; prevent duplicate submission |
| Import rejected | Explain the actionable reason; create no partial successful entry |
| Catalog loaded | Searchable local documents with clear open action |
| Reader loading | Identify the selected publication; do not show another document’s content |
| Reader ready | Folio, title/position, contents access, progress, return action |
| No matching contents | Preserve the search query and offer a clear empty result |
| Annotation saving | Distinguish saving from saved |
| Annotation save failed | Show failure; do not imply the data was persisted |
| Snapshot ready/failed | Explain whether a download was generated or why generation failed |

### Responsive behavior

- Desktop may use the book-like fixed viewport with scrollable folio body.
- Small screens prioritize legible text, vertical scrolling, and persistent navigation
  actions over a constrained two-page illusion.
- Controls remain keyboard operable and have accessible names, visible focus, and
  touch-friendly hit targets.
- Do not suppress browser zoom.

## 8. Visual design tokens

### HtmlArts application shell

```css
:root {
  --paper: #fbf8f1;
  --paper-deep: #f6f0e5;
  --ink: #33271f;
  --muted: #817568;
  --line: #e6ddd0;
  --accent: #805b3d;
  --sage: #89927a;
  --accent-hover: #68472e;
}
```

Use Playfair Display for editorial brand/headings, Manrope for UI text, and Kalam only
sparingly for handwritten notes or small accents. Fonts must have local/system fallbacks;
the application must not require network font loading.

### Handbook reading surface

Preserve the publication’s cream/terracotta palette inside the isolated reader:

| Token | Value |
|---|---|
| Paper | `#F7F4EC` |
| Text | `#18212B` |
| Secondary text | `#596575` |
| Border | `#D9D2C4` |
| Card | `#EEE9DD` |
| Accent | `#9A4D37` |
| Cover colors | `#22241F`, `#30332C`, `#171A17` |
| Cover accent | `#D4A18B` |

Do not merge the two token sets globally. The shell should feel warm, calm, editorial, and
quiet; the book should retain its own engineering-handbook art direction.

## 9. Persistence, error handling, and release

- IndexedDB is runtime persistence. Snapshot export is an explicit user action.
- Save a document and its content atomically where supported; never report success before
  commit.
- Surface quota, parse, sanitizer, migration, and snapshot errors with actionable messages.
- A failed migration leaves the last verified copy intact and can be retried safely.
- Snapshot import validates schema/version and all relationships before mutating live data.
- Build modular source into exactly one standalone `HtmlArtsV1.html` release artifact.
- Remove runtime reliance on third-party CDNs for core reading. Provide local fallbacks for
  fonts and mathematical notation.

## 10. Quality gates

- Unit tests cover document/folio validation, seed conversion, sanitizer policy, snapshot
  validation, and navigation bounds.
- Browser tests cover import, catalog open/return, TOC jumps, keyboard navigation,
  annotations, and snapshot round-trip.
- Security fixtures verify that scripts, handlers, forms, unsafe URLs, and remote resource
  loads remain inactive in default reading.
- Responsive and reduced-motion behavior is verified in supported browsers.
- Performance claims are based on a recorded corpus, browser, and device class—not
  unverified constants.

## 11. Source references

- Product baseline: [HtmlArts README](https://github.com/HtmlArts/HtmlArts/blob/main/README.md)
- Product requirements: [HtmlArts existing PRD](https://github.com/HtmlArts/HtmlArts/blob/main/PRDSpecifiction.md)
- Seed publication: [System Design Engineering Handbook](./System_Design_Engineering_Handbook_Physical_Writing.html)
- React implementation requirements: [indexlibPRD.html](./indexlibPRD.html)
