import { session } from "@/lib/session";
import { saveIntegrations } from "@/app/app/actions";
import { Field, Head, Table, when } from "@/components/app/ui";
import ApiKeyForm from "@/components/app/ApiKeyForm";
import DeleteButton from "@/components/app/DeleteButton";
import Submit from "@/components/Submit";

export default async function Integrations({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { db, wsId, ws, plan, owner } = await session();
  const { data: keys } = owner ? await db.from("api_keys").select("id,prefix,created_at").eq("workspace_id", wsId) : { data: [] };
  return (
    <>
      <Head title="Integrations" text="Send signals in and notifications out." msg={(await searchParams).msg} />
      {!owner && <p className="flash">Only the workspace owner can change integrations.</p>}
      {owner && <>
        <form action={saveIntegrations} className="panel mt-5 grid max-w-2xl gap-3 p-5">
          <input type="hidden" name="back" value="/app/integrations" />
          <Field label="Slack incoming webhook (Pro)" name="slack_webhook" defaultValue={ws.slack_webhook} placeholder="https://hooks.slack.com/services/..." />
          <Field label="Your webhook URL (Business)" name="webhook_url" defaultValue={ws.webhook_url} placeholder="https://..." />
          <Submit>Save</Submit>
        </form>
        <div className="panel mt-6 max-w-2xl p-5">
          <h3>Signals API (Business)</h3>
          <pre className="my-3 overflow-x-auto text-xs">{`curl -X POST ${process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain"}/api/v1/signals \\
  -H "Authorization: Bearer YOUR_KEY" -H "Content-Type: application/json" \\
  -d '{"domain":"example.com","title":"Viewed pricing"}'`}</pre>
          <ApiKeyForm disabled={plan !== "business"} />
          <Table head={["Key", "Created", ""]} empty="No keys." rows={(keys ?? []).map((k) => [`${k.prefix}…`, when(k.created_at), <DeleteButton key="d" table="api_keys" id={k.id} back="/app/integrations" />])} />
        </div>
      </>}
    </>
  );
}
