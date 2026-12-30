import { useEffect, useRef, useState } from "react";
import { systemDesignBook } from "./seed/systemDesignBook";
import { extractMetadata, sanitizeHtml } from "./features/ingestion";
import {
  getAllAnnotations,
  getAnnotation,
  getContent,
  listDocuments,
  replaceSnapshot,
  saveAnnotation,
  saveDocument,
} from "./storage/database";
import {
  getSupabaseContent,
  isSupabaseConfigured,
  listSupabaseDocuments,
} from "./storage/supabaseRepository";

function coverLabel(folio) {
  if (folio.kind === "divider") return `Part ${String(folio.partNumber).padStart(2, "0")} / 10`;
  if (folio.kind === "topic") return `Topic ${String(folio.topicNumber).padStart(3, "0")}`;
  return folio.category || folio.kind;
}

function FolioViewport({ folio, largeText, onOutboundLink }) {
  const hostRef = useRef(null);

  useEffect(() => {
    if (!hostRef.current) return;
    let root = hostRef.current.shadowRoot;
    if (!root) root = hostRef.current.attachShadow({ mode: "closed" });
    const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character]);
    root.innerHTML = `
      <style>
        :host { display:block }
        .folio { min-height: 31rem; box-sizing:border-box; color:#18212b; background:#f7f4ec; border:1px solid #d9d2c4; border-radius:.7rem; padding:clamp(1.25rem,4vw,3.5rem); box-shadow:0 16px 35px rgba(51,39,31,.12); }
        .folio h1,.folio h2,.folio h3,.folio h4 { color:#18212b; line-height:1.25 }
        .folio p,.folio li { line-height:1.75 }
        .folio a { color:#9a4d37 }
        .kicker { color:#9a4d37; font-size:.72rem; font-weight:800; letter-spacing:.12em; text-transform:uppercase }
        .title { font-family:Georgia,serif; font-size:clamp(1.8rem,4vw,2.8rem); margin:.45rem 0 1.25rem }
        .content { font-size:${largeText ? "1.12rem" : "1rem"} }
        .category { border-top:1px solid #d9d2c4; margin-top:2rem; padding-top:.8rem; color:#596575; font-size:.68rem; font-weight:800; letter-spacing:.1em }
        @media(max-width:600px){.folio{min-height:24rem;padding:1.15rem}}
      </style>
      <article class="folio">
        <div class="kicker">${escapeHtml(coverLabel(folio))}</div>
        <h1 class="title">${escapeHtml(folio.title)}</h1>
        <div class="content">${sanitizeHtml(folio.safeHtml)}</div>
        <div class="category">${escapeHtml(folio.category || "SYSTEM DESIGN · ENGINEERING HANDBOOK")}</div>
      </article>`;
  }, [folio, largeText]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const listener = (event) => {
      const target = event.composedPath().find((node) => node instanceof HTMLAnchorElement);
      if (!target) return;
      event.preventDefault();
      onOutboundLink(target.href || target.textContent);
    };
    host.addEventListener("click", listener);
    return () => host.removeEventListener("click", listener);
  }, [onOutboundLink]);

  return <div className="folio-viewport" ref={hostRef} />;
}

function snapshotPayload(documents, contents, annotations) {
  return { version: 1, exportedAt: new Date().toISOString(), documents, contents, annotations };
}

export default function App() {
  const [documents, setDocuments] = useState([]);
  const [remoteIds, setRemoteIds] = useState(() => new Set());
  const [selectedId, setSelectedId] = useState(null);
  const [content, setContent] = useState(null);
  const [folioIndex, setFolioIndex] = useState(0);
  const [search, setSearch] = useState("");
  const [tocSearch, setTocSearch] = useState("");
  const [toast, setToast] = useState("");
  const [importError, setImportError] = useState("");
  const [importing, setImporting] = useState(false);
  const [annotation, setAnnotation] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  const [contentsOpen, setContentsOpen] = useState(true);
  const [largeText, setLargeText] = useState(false);
  const [importOpen, setImportOpen] = useState(false);

  async function refresh() {
    const localRecords = await listDocuments();
    let remoteRecords = [];
    if (isSupabaseConfigured()) {
      try {
        remoteRecords = await listSupabaseDocuments();
      } catch (error) {
        setToast(`Supabase library unavailable: ${error.message}`);
      }
    }
    setRemoteIds(new Set(remoteRecords.map((record) => record.id)));
    const recordsById = new Map(localRecords.map((record) => [record.id, record]));
    for (const record of remoteRecords) recordsById.set(record.id, record);
    setDocuments([...recordsById.values()]);
  }

  useEffect(() => {
    (async () => {
      try {
        await refresh();
        const records = await listDocuments();
        if (records.length === 0) await seedBook();
      } catch (error) {
        setToast(`Local storage unavailable: ${error.message}`);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      if (!selectedId) return;
      setContent(null);
      const record = remoteIds.has(selectedId)
        ? await getSupabaseContent(selectedId)
        : await getContent(selectedId);
      setContent(record);
      setFolioIndex(0);
      if (!record) setToast("This publication has no readable folio content.");
    })();
  }, [selectedId, remoteIds]);

  useEffect(() => {
    if (!selectedId || !content) return;
    const folio = content.folios[folioIndex];
    if (!folio) return;
    getAnnotation(selectedId, folio.id).then(setAnnotation).catch(() => setAnnotation(""));
  }, [selectedId, content, folioIndex]);

  useEffect(() => {
    const handler = (event) => {
      if (!selectedId || !content || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target.matches("input, textarea, select, button")) return;
      if (event.key === "ArrowRight" || event.key === "PageDown") setFolioIndex((index) => Math.min(content.folios.length - 1, index + 1));
      if (event.key === "ArrowLeft" || event.key === "PageUp") setFolioIndex((index) => Math.max(0, index - 1));
      if (event.key === "Home") setFolioIndex(0);
      if (event.key === "End") setFolioIndex(content.folios.length - 1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selectedId, content]);

  async function seedBook() {
    if (isSupabaseConfigured()) {
      setToast("The handbook seed must be installed with the Supabase database migrations.");
      return;
    }
    const now = new Date().toISOString();
    const document = {
      id: systemDesignBook.id,
      title: systemDesignBook.title,
      author: systemDesignBook.author,
      language: systemDesignBook.language,
      description: systemDesignBook.description,
      category: systemDesignBook.category,
      sourceFilename: systemDesignBook.sourceFilename,
      sourceFormat: systemDesignBook.sourceFormat,
      renderingStrategy: systemDesignBook.renderingStrategy,
      createdAt: now,
      updatedAt: now,
      sizeBytes: JSON.stringify(systemDesignBook).length,
      visitCount: 0,
    };
    await saveDocument(document, {
      documentId: document.id,
      originalHtml: "",
      safeHtml: "",
      folios: systemDesignBook.folios,
      updatedAt: now,
    });
    await refresh();
    setSelectedId(document.id);
  }

  async function importFile(file) {
    setImportError("");
    if (!file) {
      setImportError("Choose an HTML file.");
      return;
    }
    if (!/\.(html?|xhtml)$/i.test(file.name) || file.size > 10 * 1024 * 1024) {
      setImportError("Choose an HTML file smaller than 10 MB.");
      return;
    }
    setImporting(true);
    try {
      const source = await file.text();
      const metadata = extractMetadata(source, file.name);
      let folios;
      if (/system-design-cover/.test(source) && /topic-100/.test(source) && /field-guide/.test(source)) {
        folios = systemDesignBook.folios;
      } else {
        folios = [{
          id: "page-001",
          order: 0,
          title: metadata.title,
          kind: "topic",
          partNumber: null,
          topicNumber: null,
          category: "Imported HTML",
          safeHtml: sanitizeHtml(source),
        }];
      }
      const now = new Date().toISOString();
      const id = `import-${crypto.randomUUID()}`;
      const document = {
        id,
        title: metadata.title,
        author: "",
        language: metadata.language,
        description: metadata.description,
        category: "Imported",
        sourceFilename: file.name,
        sourceFormat: "text/html",
        renderingStrategy: folios.length === 1 ? "original" : "structured",
        createdAt: now,
        updatedAt: now,
        sizeBytes: file.size,
        visitCount: 0,
      };
      await saveDocument(document, {
        documentId: id,
        originalHtml: source,
        safeHtml: folios.length === 1 ? folios[0].safeHtml : "",
        folios,
        updatedAt: now,
      });
      await refresh();
      setImportOpen(false);
      setSelectedId(id);
      setToast("Import committed to the local library.");
    } catch (error) {
      setImportError(`Import failed: ${error.message}`);
    } finally {
      setImporting(false);
    }
  }

  async function saveNote() {
    if (!selectedId || !content) return;
    const folio = content.folios[folioIndex];
    setSaveStatus("Saving...");
    try {
      await saveAnnotation(selectedId, folio.id, annotation);
      setSaveStatus("Saved");
      setToast("Annotation saved to this folio.");
    } catch (error) {
      setSaveStatus("Save failed");
      setToast(`Annotation save failed: ${error.message}`);
    }
  }

  async function exportSnapshot() {
    try {
      const [docs, annotations] = await Promise.all([listDocuments(), getAllAnnotations()]);
      const remoteDocuments = documents.filter((document) => remoteIds.has(document.id));
      const remoteContents = await Promise.all(remoteDocuments.map((document) => getSupabaseContent(document.id)));
      const contents = await Promise.all(docs.map((document) => getContent(document.id)));
      const snapshotDocs = [...docs, ...remoteDocuments];
      const payload = snapshotPayload(snapshotDocs, [...contents.filter(Boolean), ...remoteContents.filter(Boolean)], annotations);
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "HtmlArts-library.snapshot.json";
      link.click();
      URL.revokeObjectURL(url);
      setToast("Portable snapshot downloaded.");
    } catch (error) {
      setToast(`Snapshot export failed: ${error.message}`);
    }
  }

  async function importSnapshot(file) {
    try {
      const snapshot = JSON.parse(await file.text());
      if (!Array.isArray(snapshot.documents) || !Array.isArray(snapshot.contents) || !Array.isArray(snapshot.annotations)) {
        throw new Error("Snapshot relationships are incomplete");
      }
      await replaceSnapshot(snapshot);
      await refresh();
      setToast("Snapshot imported.");
    } catch (error) {
      setToast(`Snapshot import failed: ${error.message}`);
    }
  }

  function openOutboundLink(value) {
    if (window.confirm(`Open this external link?\n\n${value}`)) {
      window.open(value, "_blank", "noopener,noreferrer");
    }
  }

  const folio = content?.folios?.[folioIndex];
  const filteredDocuments = documents.filter((document) => `${document.title} ${document.category}`.toLowerCase().includes(search.toLowerCase()));
  const contentLoaded = selectedId && content;

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setSelectedId(null)} aria-label="Return to library">
          <span className="brand-mark" aria-hidden="true">H</span>
          <span className="brand-name">HtmlArts</span>
        </button>
        <nav className="main-nav" aria-label="Library">
          <button className={!contentLoaded ? "nav-button active" : "nav-button"} onClick={() => setSelectedId(null)}>Library</button>
        </nav>
        <div className="header-spacer" />
        <input className="global-search" aria-label="Search library" placeholder="Search library" value={search} onChange={(event) => setSearch(event.target.value)} />
        <button className="quiet-button" onClick={exportSnapshot}>Snapshot</button>
        <button className="primary-button" onClick={() => setImportOpen(true)}>＋ Import</button>
      </header>

      {!contentLoaded ? (
        <main className="library">
          <div className="library-heading">
            <div>
              <div className="eyebrow">Local library</div>
              <h1>Your publications</h1>
            </div>
            <button className="quiet-button" onClick={seedBook}>Add handbook seed</button>
          </div>
          {filteredDocuments.length === 0 ? (
            <section className="empty-state">
              <h2>No publications yet</h2>
              <p>Everything stays in this browser. Import an HTML file or add the supplied System Design handbook.</p>
              <div className="empty-actions">
                <button className="primary-button" onClick={seedBook}>Add System Design handbook</button>
                <button className="quiet-button" onClick={() => setImportOpen(true)}>Import HTML</button>
              </div>
            </section>
          ) : (
            <section className="document-grid" aria-label="Library documents">
              {filteredDocuments.map((document) => (
                <article className="document-card" key={document.id}>
                  <button className="document-cover" onClick={() => setSelectedId(document.id)} aria-label={`Open ${document.title}`}>
                    <span>Engineering library · {document.category}</span>
                    <strong>{document.title}</strong>
                    <span>{document.sourceFilename}</span>
                  </button>
                  <button className="card-open" onClick={() => setSelectedId(document.id)}>Open publication</button>
                </article>
              ))}
            </section>
          )}
        </main>
      ) : (
        <main className="reader">
          <aside className={contentsOpen ? "contents" : "contents collapsed"} aria-label="Publication contents">
            <input aria-label="Search contents" placeholder="Search contents" value={tocSearch} onChange={(event) => setTocSearch(event.target.value)} />
            <div className="contents-list">
              {content.folios.filter((item) => `${item.title} ${item.category}`.toLowerCase().includes(tocSearch.toLowerCase())).map((item, visibleIndex) => (
                <button
                  key={item.id}
                  className={item.kind === "divider" ? "toc-divider" : "toc-item"}
                  aria-current={folioIndex === content.folios.indexOf(item)}
                  onClick={() => setFolioIndex(content.folios.indexOf(item))}
                >
                  <span>{visibleIndex + 1}</span>{item.title}
                </button>
              ))}
              {tocSearch && !content.folios.some((item) => `${item.title} ${item.category}`.toLowerCase().includes(tocSearch.toLowerCase())) && (
                <p className="no-results">No matching contents</p>
              )}
            </div>
          </aside>
          <section className="reader-stage">
            <div className="reader-toolbar">
              <button className="icon-button" onClick={() => setContentsOpen((open) => !open)} aria-pressed={contentsOpen} aria-label="Toggle contents">☰</button>
              <button className="quiet-button" onClick={() => setSelectedId(null)}>← Library</button>
              <div className="reader-title">{documents.find((document) => document.id === selectedId)?.title}</div>
              <button className="quiet-button" onClick={() => setLargeText((large) => !large)} aria-pressed={largeText}>Text size</button>
            </div>
            {folio ? <FolioViewport folio={folio} largeText={largeText} onOutboundLink={openOutboundLink} /> : <p>Folio unavailable</p>}
            <section className="annotation">
              <label htmlFor="annotationText">Folio note</label>
              <textarea id="annotationText" value={annotation} onChange={(event) => setAnnotation(event.target.value)} placeholder="Add a note to this folio" />
              <button className="quiet-button" onClick={saveNote}>{saveStatus === "Saving..." ? "Saving..." : "Save note"}</button>
              {saveStatus && <span className="save-status">{saveStatus}</span>}
            </section>
            <nav className="folio-nav" aria-label="Folio navigation">
              <button className="page-control" disabled={folioIndex === 0} onClick={() => setFolioIndex(0)}>First</button>
              <button className="page-control" disabled={folioIndex === 0} onClick={() => setFolioIndex((index) => index - 1)}>← Previous</button>
              <input
                type="range"
                min="0"
                max={content.folios.length - 1}
                value={folioIndex}
                aria-label="Folio"
                onChange={(event) => setFolioIndex(Number(event.target.value))}
              />
              <span>{String(folioIndex + 1).padStart(3, "0")} / {String(content.folios.length).padStart(3, "0")}</span>
              <button className="page-control" disabled={folioIndex === content.folios.length - 1} onClick={() => setFolioIndex((index) => index + 1)}>Next →</button>
              <button className="page-control" disabled={folioIndex === content.folios.length - 1} onClick={() => setFolioIndex(content.folios.length - 1)}>Last</button>
            </nav>
          </section>
        </main>
      )}

      {importOpen && (
        <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setImportOpen(false)}>
          <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="importTitle">
            <h2 id="importTitle">Import HTML</h2>
            <p>Select a local HTML publication. Scripts and unsafe resources stay inactive.</p>
            <input type="file" accept=".html,.htm,text/html" onChange={(event) => importFile(event.target.files[0])} disabled={importing} />
            {importError && <p className="error" role="alert">{importError}</p>}
            <label className="snapshot-import">Or restore a snapshot
              <input type="file" accept=".json,application/json" onChange={(event) => event.target.files[0] && importSnapshot(event.target.files[0])} />
            </label>
            <button className="quiet-button" onClick={() => setImportOpen(false)}>Close</button>
          </section>
        </div>
      )}
      {toast && <div className="toast" role="status">{toast}<button aria-label="Dismiss" onClick={() => setToast("")}>×</button></div>}
    </div>
  );
}
