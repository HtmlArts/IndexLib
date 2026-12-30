const DB_NAME = "HtmlArtsIndexLib";
const DB_VERSION = 1;

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("documents")) db.createObjectStore("documents", { keyPath: "id" });
      if (!db.objectStoreNames.contains("content")) db.createObjectStore("content", { keyPath: "documentId" });
      if (!db.objectStoreNames.contains("annotations")) db.createObjectStore("annotations", { keyPath: "folioKey" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function transaction(storeNames, mode, operation) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeNames, mode);
    const result = operation(tx);
    tx.oncomplete = () => resolve(typeof result === "object" && result?.result ? result.result : result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error("Storage transaction was aborted"));
  });
}

export async function listDocuments() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction("documents", "readonly").objectStore("documents").getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveDocument(document, content) {
  await transaction(["documents", "content"], "readwrite", (tx) => {
    tx.objectStore("documents").put(document);
    tx.objectStore("content").put(content);
  });
}

export async function getContent(documentId) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction("content", "readonly").objectStore("content").get(documentId);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

export async function saveAnnotation(documentId, folioId, text) {
  await transaction(["annotations"], "readwrite", (tx) => {
    tx.objectStore("annotations").put({
      folioKey: `${documentId}:${folioId}`,
      documentId,
      folioId,
      text,
      updatedAt: new Date().toISOString(),
    });
  });
}

export async function getAnnotation(documentId, folioId) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const key = `${documentId}:${folioId}`;
    const request = db.transaction("annotations", "readonly").objectStore("annotations").get(key);
    request.onsuccess = () => resolve(request.result?.text || "");
    request.onerror = () => reject(request.error);
  });
}

export async function getAllAnnotations() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction("annotations", "readonly").objectStore("annotations").getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function replaceSnapshot(snapshot) {
  if (snapshot.version !== 1) throw new Error("Unsupported snapshot version");
  const documentIds = new Set(snapshot.documents.map((document) => document.id));
  const contentIds = new Set(snapshot.contents.map((content) => content.documentId));
  if (!snapshot.documents.every((document) => contentIds.has(document.id))) {
    throw new Error("Snapshot contains a document without content");
  }
  if (!snapshot.annotations.every((annotation) => documentIds.has(annotation.documentId) && annotation.folioId)) {
    throw new Error("Snapshot contains an invalid annotation relationship");
  }
  await transaction(["documents", "content", "annotations"], "readwrite", (tx) => {
    for (const document of snapshot.documents) tx.objectStore("documents").put(document);
    for (const content of snapshot.contents) tx.objectStore("content").put(content);
    for (const annotation of snapshot.annotations) tx.objectStore("annotations").put(annotation);
  });
}
