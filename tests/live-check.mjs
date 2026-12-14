// Manual end-to-end check of activation, API and cron against a running server and real Supabase.
// Creates a temporary user and deletes it afterwards.
//   node --env-file=.env.local tests/live-check.mjs http://localhost:3000
import { createHash, randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

const e = process.env, base = process.argv[2] ?? "http://localhost:3000";
const opts = { auth: { persistSession: false } };
const admin = createClient(e.NEXT_PUBLIC_SUPABASE_URL, e.SUPABASE_SERVICE_ROLE_KEY, opts);
const user = createClient(e.NEXT_PUBLIC_SUPABASE_URL, e.NEXT_PUBLIC_SUPABASE_ANON_KEY, opts);
const email = `live-check-${randomBytes(4).toString("hex")}@example.com`, password = randomBytes(12).toString("base64url");
const post = async (path, token, body) => { const r = await fetch(base + path, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: body && JSON.stringify(body) }); return `${r.status} ${await r.text()}`; };

const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
if (created.error) throw created.error;
try {
  await user.auth.signInWithPassword({ email, password });
  const { data: ws } = await user.rpc("bootstrap_workspace");
  const reference = `SS-${randomBytes(5).toString("hex").toUpperCase()}`;
  console.log("payment request", (await user.from("payment_requests").insert({ workspace_id: ws, plan: "pro", reference })).status);
  console.log("activate", await post("/api/billing/activate", e.BILLING_ADMIN_SECRET, { reference, plan: "business" }));
  console.log("plan", (await user.rpc("effective_plan", { ws })).data);
  const key = `ss_${randomBytes(24).toString("hex")}`;
  console.log("api key", (await user.from("api_keys").insert({ workspace_id: ws, key_hash: createHash("sha256").update(key).digest("hex"), prefix: key.slice(0, 10) })).status);
  console.log("signals api", await post("/api/v1/signals", key, { domain: "example.org", title: "Viewed pricing" }));
  const seq = (await user.from("sequences").insert({ workspace_id: ws, name: "t" }).select("id").single()).data.id;
  await user.from("steps").insert({ workspace_id: ws, sequence_id: seq, channel: "email" });
  const co = (await user.from("companies").select("id").single()).data.id;
  await user.from("contacts").insert({ workspace_id: ws, company_id: co, first_name: "Test", title: "VP" });
  await user.from("plays").insert({ workspace_id: ws, name: "t", signal_type: "product_event", sequence_id: seq });
  console.log("cron", await post("/api/cron/plays", e.CRON_SECRET));
  console.log("tasks created", (await user.from("tasks").select("id")).data.length);
} finally {
  console.log("cleanup", (await admin.auth.admin.deleteUser(created.data.user.id)).error?.message ?? "ok");
}
