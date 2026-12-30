import fs from "node:fs";

fs.renameSync("dist/index.html", "HtmlArtsV1.html");
fs.rmSync("dist", { recursive: true, force: true });
console.log("Created standalone HtmlArtsV1.html");
