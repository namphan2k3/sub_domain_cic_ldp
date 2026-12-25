import "server-only";
import fs from "node:fs";
import path from "node:path";

const cache = new Map<string, unknown>();

export function loadMockJson<T>(filename: string, parse: (raw: unknown) => T): T {
  if (cache.has(filename)) {
    return cache.get(filename) as T;
  }
  const fullPath = path.join(process.cwd(), "src", "mocks", "data", filename);
  const raw = JSON.parse(fs.readFileSync(fullPath, "utf-8")) as unknown;
  const parsed = parse(raw);
  cache.set(filename, parsed);
  return parsed;
}

export function clearMockCache(filename?: string): void {
  if (filename) {
    cache.delete(filename);
    return;
  }
  cache.clear();
}
