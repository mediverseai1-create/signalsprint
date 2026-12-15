import Link from "next/link";
import { signup } from "@/app/auth-actions";
import Submit from "@/components/Submit";

export const metadata = { title: "Create your account" };

export default async function Page({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  return (
    <form action={signup} className="grid gap-4">
      <h1 style={{ fontSize: 44 }}>Create your SignalSprint account</h1>
      {msg && <p className="flash" role="status">{msg}</p>}
      <label><span className="label">Work email</span><input className="field" type="email" name="email" autoComplete="email" required /></label>
      <label><span className="label">Password</span><input className="field" type="password" name="password" autoComplete="new-password" minLength={8} required /></label>
      <Submit>Create account</Submit>
      <p className="text-sm">By continuing you agree to the <Link className="underline" href="/legal/terms">Terms</Link> and <Link className="underline" href="/legal/privacy">Privacy policy</Link>.</p>
      <p className="text-sm">Already have an account? <Link className="underline" href="/login">Sign in</Link></p>
    </form>
  );
}
