import { z } from "zod";
import { bearerMatches } from "@/lib/secret";
import { admin } from "@/lib/supabase/server";

// Trusted activation: call only after verifying the payment in your provider's dashboard.
export async function POST(req: Request) {
  if (!bearerMatches(req.headers.get("authorization"), process.env.BILLING_ADMIN_SECRET)) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const body = z.object({ reference: z.string().min(6).max(40), days: z.number().int().min(1).max(400).default(31), action: z.enum(["activate", "reject"]).default("activate"), plan: z.enum(["base", "pro", "business"]).optional() }).safeParse(await req.json().catch(() => null));
  if (!body.success) return Response.json({ error: "Invalid body" }, { status: 400 });
  const db = admin();
  if (!db) return Response.json({ error: "SUPABASE_SERVICE_ROLE_KEY is not set" }, { status: 503 });
  const { data: pr } = await db.from("payment_requests").select("*").eq("reference", body.data.reference).eq("status", "pending").limit(1).maybeSingle();
  if (!pr) return Response.json({ error: "No pending request with that reference" }, { status: 404 });
  if (body.data.action === "activate") {
    const { error } = await db.from("workspaces").update({ plan: body.data.plan ?? pr.plan, plan_renews_at: new Date(Date.now() + body.data.days * 864e5).toISOString() }).eq("id", pr.workspace_id);
    if (error) return Response.json({ error: "Update failed" }, { status: 500 });
  }
  await db.from("payment_requests").update({ status: body.data.action === "activate" ? "confirmed" : "rejected" }).eq("id", pr.id);
  return Response.json({ ok: true });
}
