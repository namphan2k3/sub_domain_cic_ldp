import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import tailwindConfig from "../../tailwind.config";
import { parseServerEnv } from "@/lib/env";
import { compareByPriorityAndRecency, normalizeVietnameseSearch } from "@/lib/types";
import { getLocalizedSiteMeta } from "@/features/settings/service";
import { listAllLeads, submitLead } from "@/features/leads/service";

const ROOT_DIR = path.resolve(__dirname, "../..");
const SRC_DIR = path.join(ROOT_DIR, "src");

function collectFiles(dir: string, exts = [".ts", ".tsx"]): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const results: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, exts));
    } else if (entry.isFile() && exts.includes(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

describe("CIC Cubicost Governance, Design Tokens & 3-Layer Gate", () => {
  describe("1. CIC × EnjiCAD Brand Tokens, Fonts & Motion CSS", () => {
    it("defines exact EnjiCAD-inspired CIC colors and fluid clamp() typography", () => {
      const colors = tailwindConfig.theme?.extend?.colors as Record<string, Record<string, string>>;
      expect(colors.brand.primary).toBe("#F77B44");
      expect(colors.brand["primary-hover"]).toBe("#E86930");
      expect(colors.brand.accent).toBe("#FB5114");
      expect(colors.brand.amber).toBe("#FD8A0C");
      expect(colors.brand.gold).toBe("#FFB005");
      expect(colors.brand.navy).toBe("#131B32");
      expect(colors.brand.footer).toBe("#0B1B36");

      const fontSize = tailwindConfig.theme?.extend?.fontSize as Record<string, [string, Record<string, string>]>;
      expect(fontSize["display-hero"][0]).toContain("clamp(");
      expect(fontSize["heading-section"][0]).toContain("clamp(");
      expect(fontSize["heading-card"][0]).toContain("clamp(");
    });

    it("ships local Open Sans font and CIC Since 1990 assets", () => {
      const layout = fs.readFileSync(path.join(SRC_DIR, "app/layout.tsx"), "utf-8");
      expect(layout).toContain("next/font/local");
      expect(layout).toContain("OpenSans-Variable.ttf");
      expect(fs.existsSync(path.join(SRC_DIR, "app/fonts/OpenSans-Variable.ttf"))).toBe(true);
      expect(fs.existsSync(path.join(ROOT_DIR, "public/assets/cic-logo-since-1990.png"))).toBe(true);
      expect(fs.existsSync(path.join(ROOT_DIR, "public/assets/cic-logo-since-1990.webp"))).toBe(true);
      expect(fs.existsSync(path.join(ROOT_DIR, "public/assets/cic-mark-orange.webp"))).toBe(true);
      expect(fs.existsSync(path.join(ROOT_DIR, "public/assets/favicon.ico"))).toBe(true);
    });

    it("includes EnjiCAD CSS effects, 3-tier buttons, slanted band, and reduced-motion guard", () => {
      const css = fs.readFileSync(path.join(SRC_DIR, "app/globals.css"), "utf-8");
      for (const marker of [
        ".btn-sm",
        ".btn-md",
        ".btn-lg",
        ".cic-gradient-btn",
        ".cic-band",
        ".fx-btn",
        ".fx-shine",
        ".fx-lift",
        ".fx-icon",
        ".fx-float",
        ".fx-pulse",
        "[data-reveal]",
        ".marquee-track",
        "prefers-reduced-motion: reduce",
      ]) {
        expect(css, `globals.css must contain ${marker}`).toContain(marker);
      }
    });

    it("keeps dev script free of --turbo and forbids heavy animation libraries", () => {
      const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "package.json"), "utf-8"));
      expect(pkg.scripts?.dev).toBe("next dev -p 3032");
      expect(pkg.scripts?.dev).not.toContain("--turbo");

      const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };
      for (const banned of ["framer-motion", "gsap", "aos", "lottie-web", "wow.js"]) {
        expect(allDeps[banned], `Forbidden animation library: ${banned}`).toBeUndefined();
      }
    });
  });

  describe("2. Architecture Boundaries, File Size & Zero-Hardcode Rules", () => {
    const allSrc = collectFiles(SRC_DIR, [".ts", ".tsx"]);
    const uiFiles = [
      ...collectFiles(path.join(SRC_DIR, "app"), [".ts", ".tsx"]),
      ...collectFiles(path.join(SRC_DIR, "components"), [".ts", ".tsx"]),
    ];
    const tsxFiles = collectFiles(SRC_DIR, [".tsx"]);

    it("enforces <= 450 lines per .ts/.tsx file in src/**", () => {
      const oversized: string[] = [];
      for (const file of allSrc) {
        const lines = fs.readFileSync(file, "utf-8").split(/\r?\n/).length;
        if (lines > 450) oversized.push(`${path.relative(ROOT_DIR, file)} (${lines} lines)`);
      }
      expect(oversized).toEqual([]);
    });

    it("forbids UI layer from importing repos, mock JSON, or Supabase client directly", () => {
      const forbidden = /from\s+["'][^"']*(?:mock\.repo|db\.repo|mocks\/data|@supabase\/supabase-js)[^"']*["']/;
      const violations = uiFiles
        .filter((f) => forbidden.test(fs.readFileSync(f, "utf-8")))
        .map((f) => path.relative(ROOT_DIR, f));
      expect(violations).toEqual([]);
    });

    it("forbids hardcoded contact strings, legacy addresses, hex utilities, tiny fonts, dark buttons, and browser dialogs", () => {
      const violations: string[] = [];
      for (const file of tsxFiles) {
        const rel = path.relative(ROOT_DIR, file).replace(/\\/g, "/");
        const content = fs.readFileSync(file, "utf-8");

        if (/088\s*691\s*6666|088\s*645\s*2020|cic\.dcs@cic\.com\.vn|info@cic\.com\.vn|37\s*Lê\s*Đại\s*Hành/i.test(content)) {
          violations.push(`${rel}: hardcoded contact info or legacy address`);
        }
        if (/\b(window\.)?(confirm|alert|prompt)\s*\(/.test(content)) {
          violations.push(`${rel}: forbidden browser dialog`);
        }
        if (/(?:bg|text|border|ring)-\[#[0-9a-fA-F]{3,8}\]/.test(content)) {
          violations.push(`${rel}: hardcoded hex color utility`);
        }
        if (/text-\[(8|9|10|11)px\]/.test(content)) {
          violations.push(`${rel}: forbidden tiny font size`);
        }
        if (/<(?:button|a)\b[^>]*className=[^>]*\bbg-(?:slate-800|slate-900|slate-950|black|zinc-900)(?!\/)\b/.test(content)) {
          violations.push(`${rel}: forbidden solid dark button`);
        }
      }
      expect(violations).toEqual([]);
    });
  });

  describe("3. Env Guard, Shared Helpers & Mock-Layer Services", () => {
    it("defaults to isolated schema cubicost_web and enforces production guards", () => {
      const devEnv = parseServerEnv({ NODE_ENV: "development" });
      expect(devEnv.SUPABASE_DB_SCHEMA).toBe("cubicost_web");
      expect(devEnv.SUPABASE_STORAGE_BUCKET).toBe("cubicost-media");

      expect(() => parseServerEnv({ NODE_ENV: "production", DATA_SOURCE: "db" })).toThrow();
      expect(() =>
        parseServerEnv({
          NODE_ENV: "production",
          DATA_SOURCE: "db",
          DATABASE_URL: "postgres://user:pass@localhost:5432/db",
          ADMIN_SESSION_SECRET: "short",
        }),
      ).toThrow(/ADMIN_SESSION_SECRET/);
    });

    it("normalizes Vietnamese search and sorts deterministically", () => {
      expect(normalizeVietnameseSearch("Phần mềm Kỹ thuật Xây dựng")).toBe("phan mem ky thuat xay dung");
      const rows = [
        { id: "old", sortOrder: 1, updatedAt: "2026-10-01T00:00:00Z" },
        { id: "new", sortOrder: 1, updatedAt: "2026-12-24T00:00:00Z" },
        { id: "second", sortOrder: 2, updatedAt: "2026-12-24T00:00:00Z" },
      ];
      expect([...rows].sort(compareByPriorityAndRecency).map((x) => x.id)).toEqual(["new", "old", "second"]);
    });

    it("loads Zod-valid bilingual settings and accepts mock leads", async () => {
      const viMeta = await getLocalizedSiteMeta("vi");
      const enMeta = await getLocalizedSiteMeta("en");
      expect(viMeta.contact.hotline).toBe("088 691 6666");
      expect(enMeta.slogan).toBe("Keeping pace with technology");

      const created = await submitLead({
        fullName: "Nguyen Van A",
        email: "a@example.com",
        phone: "0912345678",
        company: "CIC Test",
        address: "Hanoi",
        needType: "consultation",
        message: "Test Phase 1",
        locale: "vi",
        sourcePage: "/",
      });
      expect(created.status).toBe("new");
      const all = await listAllLeads();
      expect(all.some((l) => l.id === created.id)).toBe(true);
    });
  });

  describe("4. Mandatory Governance & Phase 2 Plan Docs Presence", () => {
    const requiredDocs = [
      "AGENTS.md",
      "CHANGELOG.md",
      ".agent/rules/01-project.md",
      ".agent/rules/02-architecture.md",
      ".agent/rules/03-code-style.md",
      ".agent/rules/04-do-and-dont.md",
      ".agent/rules/05-security-and-cms.md",
      ".agent/workflows/add-field.md",
      ".agent/workflows/before-commit.md",
      ".agent/workflows/new-entity.md",
      ".agent/workflows/new-page.md",
      ".agent/workflows/switch-to-db.md",
      ".agent/workflows/visual-audit.md",
      "docs/00-bat-dau-tu-day.md",
      "docs/01-sitemap.md",
      "docs/02-data-model.md",
      "docs/03-kien-truc.md",
      "docs/04-task-board.md",
      "docs/05-quyet-dinh.md",
      "docs/06-chuc-nang-he-thong.md",
      "docs/07-nhat-ky-lam-viec.md",
      "docs/08-security-and-seo-roadmap.md",
      "docs/11-nhat-ky-update-production.md",
      "docs/features/01-he-thong-hieu-ung-va-mau-sac-ui.md",
      "docs/superpowers/plans/2026-12-24-phase-2-landing-page-mockup-plan.md",
    ];

    it("verifies all mandatory governance docs exist", () => {
      const missing = requiredDocs.filter((rel) => !fs.existsSync(path.join(ROOT_DIR, rel)));
      expect(missing).toEqual([]);
    });

    it("enforces mandatory 1:1 visual layout fidelity rule (ADR-007) in AGENTS.md and ADRs", () => {
      const agents = fs.readFileSync(path.join(ROOT_DIR, "AGENTS.md"), "utf-8");
      const adrs = fs.readFileSync(path.join(ROOT_DIR, "docs/05-quyet-dinh.md"), "utf-8");
      expect(agents).toContain("Kế Thừa Giao Diện 1:1");
      expect(adrs).toContain("ADR-007");
    });
  });
});
