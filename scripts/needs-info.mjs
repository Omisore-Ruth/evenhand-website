// Lists every fact the agency still has to supply.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const files = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(join(dir, f.name)) : [join(dir, f.name)]));

let count = 0;
for (const file of files("src").filter((f) => /\.tsx?$/.test(f) && !f.endsWith("lib/needs.ts"))) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(/\bneeds\(\s*(["`])([\s\S]*?)\1/g)) {
    const line = source.slice(0, match.index).split("\n").length;
    console.log(`${file}:${line}  ${match[2]}`);
    count++;
  }
}
console.log(`\n${count} facts needed from the client.`);
