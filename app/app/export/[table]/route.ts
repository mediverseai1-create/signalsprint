import { session } from "@/lib/session";
import { toCsv } from "@/lib/text";

const columns: Record<string, string> = {
  contacts: "first_name,last_name,email,title,phone,linkedin_url,status,notes,created_at",
  companies: "name,domain,job_board,notes,research,created_at",
  signals: "type,title,url,created_at",
  tasks: "channel,subject,status,due_on,completed_at",
  calls: "outcome,notes,created_at",
};

export async function GET(_: Request, { params }: { params: Promise<{ table: string }> }) {
  const { table } = await params;
  if (!Object.hasOwn(columns, table)) return new Response("Not found", { status: 404 });
  const { db, wsId } = await session();
  const data: unknown[] = [];
  for (let from = 0; from < 50_000; from += 1000) {
    const page = await db.from(table).select(columns[table]).eq("workspace_id", wsId).order("created_at").order("id").range(from, from + 999);
    if (page.error) return new Response("Export failed", { status: 500 });
    data.push(...page.data);
    if (page.data.length < 1000) break;
  }
  return new Response(toCsv(data as Record<string, unknown>[]), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${table}.csv"` } });
}
