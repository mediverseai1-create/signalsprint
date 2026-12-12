import Link from "next/link";
import { forgot } from "@/app/auth-actions";
import Submit from "@/components/Submit";

export const metadata = { title: "Reset your password" };

export default async function Page({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  return (
    <form action={forgot} className="grid gap-4">
      <h1 style={{ fontSize: 40 }}>Reset your password</h1>
      {msg && <p className="flash" role="status">{msg}</p>}
      <label><span className="label">Email</span><input className="field" type="email" name="email" required /></label>
      <Submit>Send reset link</Submit>
      <Link className="text-sm underline" href="/login">Back to sign in</Link>
    </form>
  );
}
