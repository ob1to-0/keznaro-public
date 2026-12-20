import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const manifest = JSON.parse(readFileSync("publication-manifest.json", "utf8"));
const tracked = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
  .split("\0")
  .filter(Boolean);

// 1. Strict allowlist enforcement
const unexpected = tracked.filter((file) => !manifest.files.includes(file));
if (unexpected.length > 0) {
  throw new Error("Files not approved for public publication: " + unexpected.join(", "));
}

const missing = manifest.files.filter((file) => !existsSync(file));
if (missing.length > 0) {
  throw new Error("Allowlisted files missing from workspace: " + missing.join(", "));
}

// 2. Automated leak & private-artifact scan across all tracked text files
const BINARY_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".ico", ".woff", ".woff2", ".pdf"]);
const FORBIDDEN_PATTERNS = [
  { name: "personal gmail address", re: /@gmail\.com/i },
  { name: "railway token", re: /\brlwy_[A-Za-z0-9_]{8,}\b/ },
  { name: "resend api key", re: /\bre_[A-Za-z0-9_]{12,}\b/ },
  { name: "aws access key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "private key block", re: /BEGIN [A-Z ]*PRIVATE KEY/ },
  { name: "internal railway hostname", re: /\.railway\.internal\b/i },
  { name: "local windows path", re: /[A-Za-z]:\\(?:Users|keznaro|comand-)/i },
  { name: "private java package", re: /\bcom\.casebridge\.backend\b/ },
  { name: "backend spring import", re: /\borg\.springframework\./ },
  { name: "sql migration ddl", re: /\bCREATE\s+TABLE\b/i },
  { name: "private api endpoint", re: /\/api\/(?:admin|auth|organizer|registrations)\b/ },
];

const violations = [];
for (const file of tracked) {
  if (file === "scripts/verify-public.mjs" || file === "package-lock.json") continue;
  if (BINARY_EXTENSIONS.has(path.extname(file).toLowerCase())) continue;

  const content = readFileSync(file, "utf8");
  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.re.test(content)) {
      violations.push(`${file}: matched forbidden pattern "${rule.name}"`);
    }
  }
}

if (violations.length > 0) {
  throw new Error("Public leak check failed:\n- " + violations.join("\n- "));
}

console.log(`Verified ${tracked.length} allowlisted public files with 0 leak violations.`);
