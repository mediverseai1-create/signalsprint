// Single source of truth for plans. Keep credit numbers in sync with plan_credits() in supabase/schema.sql.
export const PLANS = {
  free: { name: "Free", price: "$0", unit: "Free forever", blurb: "Evaluate the platform on your own pipeline.", credits: 100, seats: 3, includes: "Includes:", features: ["AI agent and account research", "CSV import and export", "Hiring, news and website signals", "Multi-channel sequences", "Click-to-call dialer", "Up to 3 seats"] },
  base: { name: "Starter", price: "$47", unit: "/ seat / mo", blurb: "For an operator running outbound.", credits: 800, seats: 1000, includes: "Everything in Free, plus:", features: ["800 credits per seat each month", "Unlimited seats", "AI drafting at higher volume", "Everything you import stays yours"] },
  pro: { name: "Pro", price: "$97", unit: "/ seat / mo", blurb: "For revenue teams that share a pipeline.", credits: 2400, seats: 1000, includes: "Everything in Starter, plus:", features: ["2,400 credits per seat each month", "Slack notifications", "14-day free trial, no card required"] },
  business: { name: "Business", price: "Custom", unit: "Billed annually", blurb: "For organizations with custom volume and governance.", credits: 20000, seats: 1000, includes: "Everything in Pro, plus:", features: ["Automated plays", "Signals API and webhooks", "Workspace credit pool"] },
} as const;
export type PlanId = keyof typeof PLANS;
export const RANK: Record<PlanId, number> = { free: 0, base: 1, pro: 2, business: 3 };
export const atLeast = (plan: PlanId, min: PlanId) => RANK[plan] >= RANK[min];
export const COSTS = { agent: 5, draft: 2, research: 3, signals: 1 } as const;
