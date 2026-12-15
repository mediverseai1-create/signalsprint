import Link from "next/link";
import { login } from "@/app/auth-actions";
import Submit from "@/components/Submit";

export const metadata = { title: "Sign in" };

export default async function Page({ searchParams }: { searchParams: Promise<{ msg?: string; next?: string }> }) {
  const q = await searchParams;
  return (
    <form action={login} className="grid gap-4">
      <h1 style={{ fontSize: 44 }}>Sign in to SignalSprint</h1>
      {q.msg && <p className="flash" role="status">{q.msg}</p>}
      <input type="hidden" name="next" value={q.next ?? "/app"} />
      <label><span className="label">Email</span><input className="field" type="email" name="email" autoComplete="email" required /></label>
      <label><span className="label">Password</span><input className="field" type="password" name="password" autoComplete="current-password" required /></label>
      <Submit>Sign in</Submit>
      <p className="text-sm"><Link className="underline" href="/forgot-password">Forgot password?</Link> · <Link className="underline" href="/signup">Create an account</Link></p>
    </form>
  );
}
