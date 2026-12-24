import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, "..");
const runtimeDirectory = path.resolve(rootDir, "src-tauri/tdlib");
const licenseDirectory = path.resolve(runtimeDirectory, "licenses");
const allowedRuntimeRoot = path.resolve(rootDir, "node_modules/@prebuilt-tdlib");

const { getTdjson } = await import("prebuilt-tdlib").catch((error) => {
  throw new Error(
    `Pinned TDLib runtime is unavailable; run npm ci before preparing TDLib: ${error.message}`,
  );
});

const sourceBinaryPath = fs.realpathSync(getTdjson());
const relativeSource = path.relative(allowedRuntimeRoot, sourceBinaryPath);
if (
  relativeSource.startsWith(`..${path.sep}`) ||
  relativeSource === ".." ||
  path.isAbsolute(relativeSource)
) {
  throw new Error("TDLib runtime resolved outside the locked @prebuilt-tdlib package.");
}

if (!fs.statSync(sourceBinaryPath).isFile()) {
  throw new Error(`TDLib runtime is not a regular file: ${sourceBinaryPath}`);
}

fs.mkdirSync(runtimeDirectory, { recursive: true });
fs.mkdirSync(licenseDirectory, { recursive: true });

const binaryFileName = path.basename(sourceBinaryPath);
const targetBinaryPath = path.join(runtimeDirectory, binaryFileName);
fs.copyFileSync(sourceBinaryPath, targetBinaryPath);
console.log(`Prepared lockfile-pinned TDLib runtime: ${targetBinaryPath}`);

const licenseFile = path.join(licenseDirectory, "TDLib-LICENSE_1_0.txt");
if (!fs.existsSync(licenseFile)) {
  fs.writeFileSync(
    licenseFile,
    "Boost Software License - Version 1.0\nhttps://www.boost.org/LICENSE_1_0.txt\n",
    "utf8",
  );
}
