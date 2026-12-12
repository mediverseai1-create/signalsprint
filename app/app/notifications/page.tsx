import { session } from "@/lib/session";
import { markRead } from "@/app/app/actions";
import { Head, Table, when } from "@/components/app/ui";
import Submit from "@/components/Submit";

export default async function Notifications() {
  const { db, wsId } = await session();
  const { data } = await db.from("notifications").select("*").eq("workspace_id", wsId).order("created_at", { ascending: false }).limit(100);
  return (
    <>
      <Head title="Notifications"><form action={markRead}><input type="hidden" name="back" value="/app/notifications" /><Submit className="btn ghost sm">Mark all read</Submit></form></Head>
      <Table head={["Date", "Message"]} empty="Nothing yet." rows={(data ?? []).map((n) => [when(n.created_at), n.read ? n.text : <b key="t">{n.text}</b>])} />
    </>
  );
}
