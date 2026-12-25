import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

const FORBIDDEN_FILES = [
  /^\.env$/i,
  /^\.env\.(?!example$)/i,
  /\.pem$/i,
  /\.key$/i,
  /id_rsa$/i,
  /\.sql$/i,
];

const SECRET_PATTERNS = [
  { id: "PRIVATE_KEY_BLOCK", description: "Private key block", regex: /-----BEGIN (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----/ },
  { id: "GOOGLE_API_KEY", description: "Google API Key", regex: /\bAIzaSy[0-9A-Za-z_-]{33}\b/ },
  { id: "SUPABASE_SECRET_KEY", description: "Supabase secret key", regex: /\b(?:sb_secret_[0-9A-Za-z_-]{20,}|sbp_[0-9a-f]{32,})\b/ },
  { id: "POSTGRES_URI", description: "Hardcoded PostgreSQL URI", regex: /postgres(?:ql)?:\/\/[^/\s:@]+:[^@\s"'`]+@[^/\s"'`]+\.[a-z]{2,}/i },
  { id: "AWS_ACCESS_KEY_ID", description: "AWS Access Key", regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { id: "GITHUB_PAT", description: "GitHub Token", regex: /\b(?:ghp_[0-9A-Za-z]{36}|github_pat_[0-9A-Za-z_]{50,})\b/ },
];

const SKIP_DIRS = new Set(["node_modules", ".next", ".git", "out", "build", "coverage"]);
const SKIP_EXTS = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".svg", ".pdf", ".mp4", ".webm", ".woff", ".woff2", ".ttf", ".eot", ".lock"]);

function walkWorkspace(dir, base = dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkWorkspace(full, base, out);
    } else if (entry.isFile()) {
      out.push(path.relative(base, full).replace(/\\/g, "/"));
    }
  }
  return out;
}

function getFilesToScan(rootDir) {
  try {
    const raw = execSync("git ls-files", {
      cwd: rootDir,
      encoding: "utf-8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    const tracked = raw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    if (tracked.length > 0) return tracked;
  } catch {
    // Fallback to workspace walk before initial commit
  }
  return walkWorkspace(rootDir);
}

export function runSecretScan(rootDir = ROOT_DIR) {
  const findings = [];
  const files = getFilesToScan(rootDir);

  for (const relPath of files) {
    const normalized = relPath.replace(/\\/g, "/");
    const isMigrationSql = normalized.startsWith("supabase/migrations/") && normalized.endsWith(".sql");
    const baseName = path.basename(normalized);

    for (const rule of FORBIDDEN_FILES) {
      if (rule.test(baseName) && !(rule.source === "\\.sql$" && isMigrationSql)) {
        findings.push({ file: normalized, rule: "FORBIDDEN_FILE", detail: `Sensitive file "${normalized}" must not be tracked.` });
      }
    }

    const ext = path.extname(normalized).toLowerCase();
    if (SKIP_EXTS.has(ext) || normalized === "package-lock.json" || normalized === "scripts/secret-scan.mjs" || normalized.startsWith("tests/")) {
      continue;
    }

    const fullPath = path.join(rootDir, normalized);
    if (!fs.existsSync(fullPath)) continue;

    let content = "";
    try {
      content = fs.readFileSync(fullPath, "utf-8");
    } catch {
      continue;
    }

    for (const pattern of SECRET_PATTERNS) {
      if (pattern.regex.test(content)) {
        findings.push({ file: normalized, rule: pattern.id, detail: `${pattern.description} detected in "${normalized}".` });
      }
    }
  }

  return { passed: findings.length === 0, scannedCount: files.length, findings };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const result = runSecretScan(ROOT_DIR);
  if (!result.passed) {
    console.error("[CIC BIM Consulting Secret Scan] FAILED:");
    for (const f of result.findings) {
      console.error(`  - [${f.rule}] ${f.file}: ${f.detail}`);
    }
    process.exit(1);
  }
  console.log(`[CIC BIM Consulting Secret Scan] PASSED – Scanned ${result.scannedCount} files, 0 secrets found.`);
}
