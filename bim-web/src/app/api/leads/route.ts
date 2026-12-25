import { NextResponse } from "next/server";
import { z } from "zod";
import { createLeadInputSchema } from "@/features/leads/schema";
import { submitLead } from "@/features/leads/service";
import { checkRateLimit } from "@/lib/rate-limit";

const payloadSchema = createLeadInputSchema.extend({
  website: z.string().optional().default(""),
});

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = payloadSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // Honeypot trap: silently accept bot submissions without storing them.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json({ ok: true, id: "accepted" }, { status: 201 });
  }

  const ip = getClientIp(request);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } },
    );
  }

  const { website: _website, ...leadInput } = parsed.data;
  const saved = await submitLead(leadInput);
  return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
}
