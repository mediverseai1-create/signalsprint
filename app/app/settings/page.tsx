import { session } from "@/lib/session";
import { invite, removeMember, saveSettings } from "@/app/app/actions";
import { resetPassword } from "@/app/auth-actions";
import { Field, Head, Table } from "@/components/app/ui";
import DeleteButton from "@/components/app/DeleteButton";
import Submit from "@/components/Submit";

export default async function Settings({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { db, wsId, ws, owner, user } = await session();
  const [{ data: members }, { data: invites }] = await Promise.all([
    db.from("members").select("user_id,email,role").eq("workspace_id", wsId),
    owner ? db.from("invites").select("id,email").eq("workspace_id", wsId) : Promise.resolve({ data: [] as { id: string; email: string }[] }),
  ]);
  return (
    <>
      <Head title="Settings" msg={(await searchParams).msg} />
      <form action={saveSettings} className="panel mt-5 grid max-w-2xl gap-3 p-5">
        <h3>Workspace and selling brief</h3><input type="hidden" name="back" value="/app/settings" />
        <Field label="Workspace name" name="name" defaultValue={ws.name} required />
        <Field label="What do you sell?" name="brief_product" area defaultValue={ws.brief_product} />
        <Field label="Who is your ideal customer?" name="brief_audience" area defaultValue={ws.brief_audience} />
        <Field label="How should drafts sound?" name="brief_tone" defaultValue={ws.brief_tone} />
        <Submit disabled={!owner}>Save</Submit>
      </form>
      <div className="mt-6 max-w-2xl">
        <h3>Team</h3>
        <Table head={["Email", "Role"]} empty="No members." rows={[...(members ?? []).map((m) => [m.email, owner && m.role !== "owner" ? <form key="r" action={removeMember} className="flex items-center gap-2"><input type="hidden" name="user_id" value={m.user_id} /><input type="hidden" name="back" value="/app/settings" />member <Submit className="btn ghost sm" confirm="Remove this person from the workspace?">Remove</Submit></form> : m.role]), ...(invites ?? []).map((i) => [i.email, <span key="i" className="flex items-center gap-2">invited <DeleteButton table="invites" id={i.id} back="/app/settings" /></span>])]} />
        {owner && <form action={invite} className="mt-3 flex gap-2"><input type="hidden" name="back" value="/app/settings" /><input className="field" type="email" name="email" placeholder="teammate@company.com" required /><Submit>Invite</Submit></form>}
      </div>
      <form action={resetPassword} className="panel mt-6 grid max-w-2xl gap-3 p-5">
        <h3>Your profile</h3><p className="text-sm">{user.email}</p>
        <Field label="New password" name="password" type="password" minLength={8} required autoComplete="new-password" />
        <Submit>Change password</Submit>
      </form>
    </>
  );
}
