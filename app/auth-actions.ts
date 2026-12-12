"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { configured, supabase } from "@/lib/supabase/server";

const site = () => (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
const to = (path: string, msg: string): never => redirect(`${path}${path.includes("?") ? "&" : "?"}msg=${encodeURIComponent(msg)}`);
const email = z.string().trim().email("Enter a valid email address.").max(200);
const password = z.string().min(8, "Use at least 8 characters.").max(200);
const safeNext = (v: FormDataEntryValue | null) => (typeof v === "string" && /^\/app(\/|\?|$)/.test(v) ? v : "/app");

export async function login(form: FormData) {
  if (!configured()) redirect("/setup");
  const next = safeNext(form.get("next"));
  const back = `/login?next=${encodeURIComponent(next)}`;
  const e = email.safeParse(form.get("email"));
  if (!e.success) to(back, e.error.issues[0].message);
  const { error } = await (await supabase()).auth.signInWithPassword({ email: e.data!, password: String(form.get("password") ?? "") });
  if (error) to(back, error.message);
  redirect(next);
}

export async function signup(form: FormData) {
  if (!configured()) redirect("/setup");
  const r = z.object({ email, password }).safeParse(Object.fromEntries(form));
  if (!r.success) to("/signup", r.error.issues[0].message);
  const { data, error } = await (await supabase()).auth.signUp({ ...r.data!, options: { emailRedirectTo: `${site()}/auth/confirm?next=/app` } });
  if (error) to("/signup", error.message);
  if (data.session) redirect("/app");
  to("/login", "Check your email to confirm your account, then sign in.");
}

export async function forgot(form: FormData) {
  if (!configured()) redirect("/setup");
  const e = email.safeParse(form.get("email"));
  if (!e.success) to("/forgot-password", e.error.issues[0].message);
  await (await supabase()).auth.resetPasswordForEmail(e.data!, { redirectTo: `${site()}/auth/confirm?next=/reset-password` });
  to("/forgot-password", "If that address has an account, a reset link is on its way.");
}

export async function resetPassword(form: FormData) {
  if (!configured()) redirect("/setup");
  const p = password.safeParse(form.get("password"));
  if (!p.success) to("/reset-password", p.error.issues[0].message);
  const { error } = await (await supabase()).auth.updateUser({ password: p.data! });
  if (error) to("/reset-password", error.message);
  redirect("/app");
}

export async function logout() {
  if (configured()) await (await supabase()).auth.signOut();
  redirect("/");
}

export async function lead(_: string, form: FormData): Promise<string> {
  const r = z.object({
    kind: z.enum(["demo", "contact", "partner", "careers"]), name: z.string().trim().min(1, "Enter your name.").max(120), email,
    company: z.string().max(200).optional(), message: z.string().max(4000).optional(),
  }).safeParse(Object.fromEntries(form));
  if (!r.success) return r.error.issues[0].message;
  if (form.get("website")) return "Thank you, we will be in touch.";
  if (!configured()) return "This form is not connected yet, so your message was not sent.";
  const { error } = await (await supabase()).from("leads").insert(r.data);
  return error ? "Something went wrong and your message was not sent." : "Thank you, we will be in touch.";
}
