import { redirect } from "next/navigation";
import { cache } from "react";
import { configured, supabase } from "./supabase/server";
import { PLANS, type PlanId } from "./plans";

/** Current user, workspace, plan and credit balance. Redirects when signed out. */
export const session = cache(async () => {
  if (!configured()) redirect("/setup");
  const db = await supabase();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/login");
  const { data: wsId, error } = await db.rpc("bootstrap_workspace");
  if (error || !wsId) redirect("/setup?db=1");
  const [ws, plan, limit, usage, me, unread] = await Promise.all([
    db.from("workspaces").select("*").eq("id", wsId).single(),
    db.rpc("effective_plan", { ws: wsId }),
    db.rpc("plan_credits", { ws: wsId }),
    db.rpc("used_credits", { ws: wsId }),
    db.from("members").select("role").eq("workspace_id", wsId).eq("user_id", user.id).single(),
    db.from("notifications").select("id", { count: "exact", head: true }).eq("workspace_id", wsId).eq("read", false),
  ]);
  const planId = (plan.data && plan.data in PLANS ? plan.data : "free") as PlanId;
  const used = (usage.data ?? 0) as number;
  return { db, user, ws: ws.data!, wsId: wsId as string, plan: planId, limit: (limit.data ?? 0) as number, used, owner: me.data?.role === "owner", unread: unread.count ?? 0 };
});
