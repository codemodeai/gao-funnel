import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { name, email, business_name, business_type, revenue_range, team_size, bottleneck_text, instagram_url, facebook_url, website_url } = body;

  if (!name || !email || !business_name || !business_type || !revenue_range || !team_size || !bottleneck_text) {
    return NextResponse.json({ error: "Required fields are missing" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
    return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
  }
  if (!instagram_url && !facebook_url && !website_url) {
    return NextResponse.json({ error: "At least one URL is required" }, { status: 400 });
  }
  if (String(bottleneck_text).trim().length < 10) {
    return NextResponse.json({ error: "Bottleneck description too short" }, { status: 400 });
  }

  const internalSystemUrl = process.env.INTERNAL_SYSTEM_URL;
  const funnelId = process.env.INTERNAL_SYSTEM_FUNNEL_ID;
  const funnelKey = process.env.INTERNAL_SYSTEM_FUNNEL_KEY;

  if (!internalSystemUrl || !funnelId || !funnelKey) {
    console.log("[GAO Funnel] Dev mode — internal system env vars not set. Payload:", JSON.stringify(body, null, 2));
    return NextResponse.json({ success: true, mode: "dev" });
  }

  try {
    const upstream = await fetch(`${internalSystemUrl}/api/hooks/${funnelId}?key=${funnelKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });

    if (!upstream.ok) {
      console.error("[GAO Funnel] Internal system returned", upstream.status);
      return NextResponse.json({ error: "Failed to process submission" }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[GAO Funnel] Webhook error:", err);
    return NextResponse.json({ error: "Could not reach internal system" }, { status: 503 });
  }
}
