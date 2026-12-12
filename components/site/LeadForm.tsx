"use client";
import { useActionState } from "react";
import { lead } from "@/app/auth-actions";

export default function LeadForm({ kind }: { kind: "demo" | "contact" | "partner" | "careers" }) {
  const [msg, action, pending] = useActionState(lead, "");
  return (
    <form action={action} className="panel grid max-w-xl gap-4 p-6">
      <input type="hidden" name="kind" value={kind} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999 }} />
      <label><span className="label">Name</span><input className="field" name="name" required /></label>
      <label><span className="label">Work email</span><input className="field" name="email" type="email" required /></label>
      <label><span className="label">Company</span><input className="field" name="company" /></label>
      <label><span className="label">Message</span><textarea className="field" name="message" rows={4} /></label>
      <button className="btn" disabled={pending}>{pending ? "Sending..." : "Send"}</button>
      {msg && <p role="status" className="flash">{msg}</p>}
    </form>
  );
}
