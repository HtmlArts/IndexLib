const projectUrl = import.meta.env.VITE_SUPABASE_URL || "https://ruhjerldicdhberpndwk.supabase.co";
const publishableKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

export function isSupabaseConfigured() {
  return Boolean(publishableKey);
}

async function selectRows(table, query) {
  const response = await fetch(`${projectUrl}/rest/v1/${table}?${query}`, {
    headers: {
      apikey: publishableKey,
      Authorization: `Bearer ${publishableKey}`,
    },
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Supabase read failed (${response.status}): ${detail}`);
  }
  return response.json();
}

export async function listSupabaseDocuments() {
  const rows = await selectRows(
    "books",
    "select=id,title,author,language,description,category,source_filename,source_format,rendering_strategy,created_at,updated_at,size_bytes,folio_count&order=title.asc",
  );
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    author: row.author,
    language: row.language,
    description: row.description,
    category: row.category,
    sourceFilename: row.source_filename,
    sourceFormat: row.source_format,
    renderingStrategy: row.rendering_strategy,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    sizeBytes: row.size_bytes,
    folioCount: row.folio_count,
    storage: "supabase",
  }));
}

export async function getSupabaseContent(documentId) {
  const rows = await selectRows(
    "book_folios",
    `select=id,folio_order,title,kind,part_number,topic_number,category,safe_html&document_id=eq.${encodeURIComponent(documentId)}&order=folio_order.asc`,
  );
  if (rows.length === 0) return null;
  return {
    documentId,
    originalHtml: "",
    safeHtml: "",
    folios: rows.map((row) => ({
      id: row.id,
      order: row.folio_order,
      title: row.title,
      kind: row.kind,
      partNumber: row.part_number,
      topicNumber: row.topic_number,
      category: row.category,
      safeHtml: row.safe_html,
    })),
  };
}
