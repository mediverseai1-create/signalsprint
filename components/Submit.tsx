"use client";
import { useFormStatus } from "react-dom";

export default function Submit({ children, className = "btn", confirm: ask, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { confirm?: string }) {
  const { pending } = useFormStatus();
  return <button {...rest} className={className} disabled={pending || rest.disabled} onClick={(e) => { if (ask && !window.confirm(ask)) e.preventDefault(); }}>{pending ? "Working..." : children}</button>;
}
