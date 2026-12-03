// Fails if manifest.json, package.json and versions.json disagree on the version.
import { readFileSync } from "node:fs";

const read = (f) => JSON.parse(readFileSync(f, "utf8"));
const manifest = read("manifest.json");
const pkg = read("package.json");
const versions = read("versions.json");
const problems = [];
if (pkg.version !== manifest.version) problems.push(`package.json is ${pkg.version}, manifest.json is ${manifest.version}`);
if (versions[manifest.version] !== manifest.minAppVersion)
  problems.push(`versions.json should map ${manifest.version} to ${manifest.minAppVersion}`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`Version ${manifest.version} is consistent.`);
