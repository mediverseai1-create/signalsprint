import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { configured, supabase } from "@/lib/supabase/server";

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const base = process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin;
  const next = ["/app", "/reset-password"].includes(p.get("next") ?? "") ? p.get("next")! : "/app";
  if (configured()) {
    const db = await supabase();
    const code = p.get("code"), hash = p.get("token_hash");
    const { error } = code ? await db.auth.exchangeCodeForSession(code)
      : hash ? await db.auth.verifyOtp({ token_hash: hash, type: (p.get("type") ?? "email") as EmailOtpType })
      : { error: new Error("missing") };
    if (!error) return NextResponse.redirect(new URL(next, base));
  }
  return NextResponse.redirect(new URL("/login?msg=That+link+is+invalid+or+has+expired.", base));
}
