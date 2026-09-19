/**
 * Lead scoring & recommendation engine
 *
 * Current: rule-based priority scoring
 * Future: ML-powered enrichment (requires AI_GATEWAY_API_KEY)
 */
export type LeadPriority = "low" | "medium" | "high" | "vip";

export type Recommendation = {
  priority: LeadPriority;
  tags: string[];
};

/**
 * Score a lead based on domain & engagement signals.
 * Simple rule-based approach.
 *
 * TODO: replace with AI model when gateway is configured
 */
export function scoreLead(email: string): Recommendation {
  const domain = email.split("@")[1] || "unknown";
  const priority: LeadPriority = domain.endsWith(".app") ? "vip" : "medium";
  return { priority, tags: [domain] };
}

/**
 * TODO: Real-time content analysis pipeline
 * Parse online video content for key methods and actionable timestamps
 *
 * Expected integration: Vercel AI Gateway + semantic search
 */
export async function analyzeContent(_videoId: string): Promise<void> {
  void _videoId; // Reserved for future implementation
  throw new Error("Not implemented");
}