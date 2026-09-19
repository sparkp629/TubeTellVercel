import { NextResponse } from "next/server";

/**
 * Analytics collection endpoint (future use)
 * Tracks: funnel conversion, lead sources, engagement
 *
 * TODO: wire up to analytics store (PostHog/Amplitude)
 */
export async function POST(request: Request) {
  const body = await request.json();

  // TODO: persist to analytics store
  // TODO: enrich with lead score from lib/recommendations
  console.log("Analytics event:", body.event);

  return NextResponse.json({ received: true });
}