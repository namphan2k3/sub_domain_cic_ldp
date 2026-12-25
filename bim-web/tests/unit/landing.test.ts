import { describe, it, expect, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { getLandingData } from "@/features/landing/service";
import { POST as postLead } from "@/app/api/leads/route";
import { listAllLeads } from "@/features/leads/service";
import { resetRateLimits } from "@/lib/rate-limit";

const ROOT_DIR = path.resolve(__dirname, "../..");

function collectImagePaths(node: unknown, out: Set<string>): void {
  if (typeof node === "string") {
    if (node.startsWith("/images/")) out.add(node);
    return;
  }
  if (Array.isArray(node)) {
    for (const item of node) collectImagePaths(item, out);
    return;
  }
  if (node && typeof node === "object") {
    for (const val of Object.values(node)) collectImagePaths(val, out);
  }
}

describe("Phase 2 Landing Content, Localized Media & Leads API", () => {
  beforeEach(() => {
    resetRateLimits();
  });

  it("loads Zod-valid VI & EN landing data with zero external LadiCDN URLs", async () => {
    const raw = fs.readFileSync(path.join(ROOT_DIR, "src/mocks/data/landing.json"), "utf-8");
    expect(raw).not.toMatch(/ladicdn\.com|ladipage\.net/i);

    const vi = await getLandingData("vi");
    const en = await getLandingData("en");
    expect(vi.nav.items.length).toBeGreaterThanOrEqual(4);
    expect(en.nav.items.length).toBe(vi.nav.items.length);
  });

  it("verifies every /images/* path referenced in landing.json exists locally in public/", () => {
    const parsed = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "src/mocks/data/landing.json"), "utf-8"));
    const refs = new Set<string>();
    collectImagePaths(parsed, refs);
    expect(refs.size).toBeGreaterThan(0);

    const missing: string[] = [];
    for (const ref of refs) {
      const full = path.join(ROOT_DIR, "public", ref.replace(/^\//, ""));
      if (!fs.existsSync(full) || fs.statSync(full).size === 0) missing.push(ref);
    }
    expect(missing).toEqual([]);
  });

  it("validates POST /api/leads (400 invalid, 201 valid, honeypot ignored, 429 rate-limit)", async () => {
    const badRes = await postLead(
      new Request("http://localhost/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.1" },
        body: JSON.stringify({ fullName: "A", email: "bad", phone: "123" }),
      }),
    );
    expect(badRes.status).toBe(400);

    const beforeCount = (await listAllLeads()).length;
    const botRes = await postLead(
      new Request("http://localhost/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.2" },
        body: JSON.stringify({
          fullName: "Bot User",
          email: "bot@example.com",
          phone: "0912345678",
          website: "https://spam.example",
        }),
      }),
    );
    expect(botRes.status).toBe(201);
    expect((await listAllLeads()).length).toBe(beforeCount);

    const okRes = await postLead(
      new Request("http://localhost/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.3" },
        body: JSON.stringify({
          fullName: "Nguyen Test",
          email: "test@example.com",
          phone: "0987654321",
          company: "CIC",
          needType: "consultation",
          locale: "vi",
        }),
      }),
    );
    expect(okRes.status).toBe(201);
    expect((await listAllLeads()).length).toBe(beforeCount + 1);

    let lastStatus = 201;
    for (let i = 0; i < 9; i++) {
      const r = await postLead(
        new Request("http://localhost/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-forwarded-for": "10.0.0.99" },
          body: JSON.stringify({
            fullName: "Burst User",
            email: "burst@example.com",
            phone: "0911223344",
          }),
        }),
      );
      lastStatus = r.status;
    }
    expect(lastStatus).toBe(429);
  });
});
