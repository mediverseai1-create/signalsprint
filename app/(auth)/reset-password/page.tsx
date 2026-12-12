import { resetPassword } from "@/app/auth-actions";
import Submit from "@/components/Submit";

export const metadata = { title: "Choose a new password" };

export default async function Page({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  return (
    <form action={resetPassword} className="grid gap-4">
      <h1 style={{ fontSize: 40 }}>Choose a new password</h1>
      {msg && <p className="flash" role="status">{msg}</p>}
      <label><span className="label">New password</span><input className="field" type="password" name="password" autoComplete="new-password" minLength={8} required /></label>
      <Submit>Save password</Submit>
    </form>
  );
}
