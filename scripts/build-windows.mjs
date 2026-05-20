import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const localCli = path.join(root, "node_modules", "electron-builder", "cli.js");
const knownCliPaths = [
  localCli,
  path.join(
    "C:",
    "Users",
    "guzel",
    "Documents",
    "Codex",
    "2026-04-29",
    "vector-text-extruder-yap-caz-yani",
    "2D to 3D",
    "node_modules",
    "electron-builder",
    "cli.js"
  ),
  path.join(
    "C:",
    "Users",
    "guzel",
    "Documents",
    "Codex",
    "pixelmaxxxing",
    "node_modules",
    "electron-builder",
    "cli.js"
  ),
];

const cli = knownCliPaths.find((candidate) => fs.existsSync(candidate));

if (!cli) {
  console.error("electron-builder was not found. Run npm install, then retry npm run pack:windows.");
  process.exit(1);
}

const windowsDir = path.join(root, "Rooms windows");
const itchDir = path.join(root, "Rooms itch");
const setupFile = path.join(windowsDir, "Rooms Setup.exe");
const stalePortableFile = path.join(windowsDir, "Rooms.exe");

fs.rmSync(stalePortableFile, { force: true });
fs.rmSync(setupFile, { force: true });
fs.rmSync(itchDir, { recursive: true, force: true });

const result = spawnSync(
  process.execPath,
  [cli, "--config", "electron-builder.windows.json"],
  {
    cwd: root,
    stdio: "inherit",
    shell: false,
  }
);

if ((result.status ?? 1) !== 0) {
  process.exit(result.status ?? 1);
}

if (!fs.existsSync(setupFile)) {
  console.error(`Expected setup installer was not created: ${setupFile}`);
  process.exit(1);
}

fs.mkdirSync(itchDir, { recursive: true });
fs.copyFileSync(setupFile, path.join(itchDir, "Rooms Setup.exe"));
fs.writeFileSync(
  path.join(itchDir, "README.txt"),
  "Upload Rooms Setup.exe to itch.io as the Windows setup installer.\n",
  "utf8"
);

console.log(`Windows app written to ${path.join(windowsDir, "win-unpacked")}`);
console.log(`Setup installer written to ${setupFile}`);
console.log(`Itch upload folder written to ${itchDir}`);
