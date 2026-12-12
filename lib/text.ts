/** Replaces {{name}} placeholders; unknown or empty values become blank. */
export function fill(template: string | null | undefined, vars: Record<string, string | null | undefined>) {
  return (template ?? "").replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => (Object.hasOwn(vars, k) ? vars[k] ?? "" : ""));
}

/** RFC 4180 style CSV parser. */
export function parseCsv(input: string): Record<string, string>[] {
  const rows: string[][] = [[]]; let cell = "", quoted = false;
  const s = input.replace(/^﻿/, "");
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) { if (c === '"' && s[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c; }
    else if (c === '"') quoted = true;
    else if (c === ",") { rows.at(-1)!.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && s[i + 1] === "\n") i++; rows.at(-1)!.push(cell); cell = ""; rows.push([]); }
    else cell += c;
  }
  rows.at(-1)!.push(cell);
  const [head, ...rest] = rows;
  const keys = head.map((h) => h.trim().toLowerCase().replace(/\s+/g, "_"));
  return rest.filter((r) => r.some((v) => v.trim())).map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
}

/** CSV output; cells that spreadsheets would treat as formulas are neutralised. */
export function toCsv(rows: Record<string, unknown>[]) {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]);
  const esc = (v: unknown) => { let s = v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\r\n");
}

export const cleanDomain = (v: string | null | undefined) => {
  const d = (v ?? "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").split(/[/?#]/)[0];
  return /^([a-z0-9-]+\.)+[a-z]{2,}$/.test(d) ? d : null;
};
