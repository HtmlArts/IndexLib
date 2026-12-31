import fs from "node:fs";

fs.renameSync("dist/index.html", "IndexLib.html");
fs.rmSync("dist", { recursive: true, force: true });
console.log("Created standalone IndexLib.html");
