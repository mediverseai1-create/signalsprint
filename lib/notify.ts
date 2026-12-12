import type { SupabaseClient } from "@supabase/supabase-js";
import { safeFetch } from "./safe-fetch";
import { atLeast, type PlanId } from "./plans";

/** In-app notification, plus Slack (Pro) and webhook (Business) when configured. */
export async function notify(db: SupabaseClient, ws: { id: string; slack_webhook: string; webhook_url: string }, plan: PlanId, text: string) {
  await db.from("notifications").insert({ workspace_id: ws.id, text });
  const post = (url: string, body: unknown) => safeFetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }, 2000).catch(() => null);
  if (ws.slack_webhook?.startsWith("https://hooks.slack.com/") && atLeast(plan, "pro")) await post(ws.slack_webhook, { text });
  if (ws.webhook_url?.startsWith("https://") && atLeast(plan, "business")) await post(ws.webhook_url, { event: "notification", text });
}
