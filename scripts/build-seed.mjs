import fs from "node:fs";

const sourcePath = "System_Design_Engineering_Handbook_Physical_Writing.html";
const outputPath = "src/seed/systemDesignBook.js";
const source = fs.readFileSync(sourcePath, "utf8");
const start = source.indexOf("const BOOK_DATA =");
if (start < 0) throw new Error("BOOK_DATA was not found");

const magPagesStart = source.indexOf("\n\n    const magPages", start);
if (magPagesStart < 0) throw new Error("BOOK_DATA boundary was not found");

const declaration = source.slice(start + "const BOOK_DATA =".length, magPagesStart).trim();
const data = JSON.parse(declaration.replace(/;\s*$/, ""));
if (!Array.isArray(data.pages) || data.pages.length !== 114) {
  throw new Error(`Expected 114 seed folios, received ${data.pages?.length ?? 0}`);
}

const ids = new Set();
const folios = data.pages.map((page, order) => {
  if (!page.id || ids.has(page.id)) throw new Error(`Invalid or duplicate folio ID: ${page.id}`);
  ids.add(page.id);
  let kind = "topic";
  if (page.isCover) kind = "cover";
  else if (page.id === "about-this-book") kind = "frontmatter";
  else if (page.id === "system-design-index") kind = "contents";
  else if (page.id === "field-guide") kind = "backmatter";
  else if (page.isDivider || /^chapter-\d+$/.test(page.id)) kind = "divider";

  const topicMatch = page.category?.match(/CHAPTER\s+(\d+)\s+.*TOPIC\s+(\d+)/i);
  const partMatch = page.category?.match(/PART\s+(\d+)/i);
  return {
    id: page.id,
    order,
    title: String(page.title || ""),
    kind,
    partNumber: topicMatch ? Number(topicMatch[1]) : partMatch ? Number(partMatch[1]) : null,
    topicNumber: topicMatch ? Number(topicMatch[2]) : null,
    category: page.category || "",
    safeHtml: String(page.content || ""),
  };
});

const counts = folios.reduce((acc, folio) => {
  acc[folio.kind] = (acc[folio.kind] || 0) + 1;
  return acc;
}, {});
const expected = { cover: 1, frontmatter: 1, contents: 1, divider: 10, topic: 100, backmatter: 1 };
for (const [kind, count] of Object.entries(expected)) {
  if (counts[kind] !== count) throw new Error(`Expected ${count} ${kind} folios, received ${counts[kind] || 0}`);
}

fs.mkdirSync("src/seed", { recursive: true });
const book = {
  id: "system-design",
  title: "System Design",
  author: "Engineering Handbook",
  language: "en",
  description: "A practical handbook for understanding, designing and operating reliable software systems.",
  category: "Handbooks",
  sourceFilename: "System_Design_Engineering_Handbook_Physical_Writing.html",
  sourceFormat: "text/html",
  renderingStrategy: "structured",
  folios,
};
fs.writeFileSync(outputPath, `export const systemDesignBook = ${JSON.stringify(book, null, 2)};\n`);
console.log(`Built ${folios.length}-folio seed manifest`);
