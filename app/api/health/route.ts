export const dynamic = "force-dynamic";
export function GET() {
  return Response.json({ ok: true, supabase: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL), ai: Boolean(process.env.GEMINI_API_KEY) });
}
