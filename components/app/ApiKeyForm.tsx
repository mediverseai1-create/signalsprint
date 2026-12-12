"use client";
import { useActionState } from "react";
import { createApiKey } from "@/app/app/actions";

export default function ApiKeyForm({ disabled }: { disabled: boolean }) {
  const [msg, action, pending] = useActionState(createApiKey, "");
  return <form action={action}><button className="btn sm" disabled={disabled || pending}>Create API key</button>{msg && <p className="flash break-all">{msg}</p>}</form>;
}
