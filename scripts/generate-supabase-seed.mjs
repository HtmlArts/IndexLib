import fs from "node:fs";
import { systemDesignBook } from "../src/seed/systemDesignBook.js";

function literal(value) {
  if (value === null || value === undefined) return "null";
  if (typeof value === "number") return String(value);
  return `'${String(value).replaceAll("'", "''")}'`;
}

const book = systemDesignBook;
const statements = [
  `insert into public.books (id, title, author, language, description, category, source_filename, source_format, rendering_strategy, size_bytes, folio_count)
values (${[
    book.id,
    book.title,
    book.author,
    book.language,
    book.description,
    book.category,
    book.sourceFilename,
    book.sourceFormat,
    book.renderingStrategy,
    JSON.stringify(book).length,
    book.folios.length,
  ].map(literal).join(", ")})
on conflict (id) do update set
  title = excluded.title,
  author = excluded.author,
  language = excluded.language,
  description = excluded.description,
  category = excluded.category,
  source_filename = excluded.source_filename,
  source_format = excluded.source_format,
  rendering_strategy = excluded.rendering_strategy,
  size_bytes = excluded.size_bytes,
  folio_count = excluded.folio_count,
  updated_at = now();`,
];

const folioValues = book.folios.map((folio) => `  (${[
  book.id,
  folio.id,
  folio.order,
  folio.title,
  folio.kind,
  folio.partNumber,
  folio.topicNumber,
  folio.category,
  folio.safeHtml,
].map(literal).join(", ")})`);

statements.push(`insert into public.book_folios (document_id, id, folio_order, title, kind, part_number, topic_number, category, safe_html)
values
${folioValues.join(",\n")}
on conflict (document_id, id) do update set
  folio_order = excluded.folio_order,
  title = excluded.title,
  kind = excluded.kind,
  part_number = excluded.part_number,
  topic_number = excluded.topic_number,
  category = excluded.category,
  safe_html = excluded.safe_html;`);

fs.writeFileSync(
  "supabase/migrations/20261230190001_seed_system_design_book.sql",
  `${statements.join("\n\n")}\n`,
);
console.log(`Generated idempotent Supabase seed for ${book.folios.length} folios`);
