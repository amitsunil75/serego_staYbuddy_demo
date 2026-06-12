import fs from "fs";

let s = fs.readFileSync(
  new URL("../../frontend/src/lib/mock-data.ts", import.meta.url),
  "utf8"
);

s = s.replace(/^import type[\s\S]*?;\r?\n\r?\n/, "");
s = s.replace(/export const (\w+): [^=\n]+=/g, "export const $1 =");
s = s.replace(/ as const/g, "");
s = s.replace(/!/g, "");

fs.writeFileSync(
  new URL("../src/lib/mock-data.js", import.meta.url),
  s
);

console.log("Converted mock-data.js");
