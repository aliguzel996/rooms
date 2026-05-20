import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "Rooms web");
const files = ["index.html", "styles.css", "app.js"];
const directories = ["vendor", "build"];

await fs.rm(outDir, { recursive: true, force: true });
await fs.mkdir(outDir, { recursive: true });

for (const file of files) {
  await fs.copyFile(path.join(root, file), path.join(outDir, file));
}

for (const directory of directories) {
  await fs.cp(path.join(root, directory), path.join(outDir, directory), {
    recursive: true,
  });
}

await fs.writeFile(
  path.join(outDir, "README.txt"),
  "Upload these files together to any static web host, or open index.html directly in a browser.\n",
  "utf8"
);

console.log(`Web build written to ${outDir}`);
