export function sanitizeHtml(html) {
  const parser = new DOMParser();
  const parsed = parser.parseFromString(String(html), "text/html");
  parsed.querySelectorAll("script, style, link, iframe, object, embed, form, input, button, textarea, select, option").forEach((node) => node.remove());

  for (const element of parsed.querySelectorAll("*")) {
    for (const attribute of [...element.attributes]) {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.trim();
      if (name.startsWith("on") || name === "style" || name === "srcdoc") {
        element.removeAttribute(attribute.name);
      } else if (name === "src" || name === "poster" || name === "background") {
        element.removeAttribute(attribute.name);
      } else if (name === "href") {
        if (!/^https?:\/\//i.test(value) && !/^mailto:/i.test(value) && !/^#[\w-]+$/.test(value)) {
          element.removeAttribute(attribute.name);
        }
      }
    }
  }
  return parsed.body.innerHTML;
}

export function extractMetadata(html, filename) {
  const parser = new DOMParser();
  const parsed = parser.parseFromString(String(html), "text/html");
  const title = parsed.querySelector("title")?.textContent.trim()
    || parsed.querySelector("h1")?.textContent.trim()
    || filename.replace(/\.html?$/i, "");
  const description = parsed.querySelector('meta[name="description"]')?.getAttribute("content") || "";
  const language = parsed.documentElement.lang || "en";
  return { title, description, language };
}
