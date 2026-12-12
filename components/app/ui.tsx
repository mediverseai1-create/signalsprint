export function Head({ title, text, msg, children }: { title: string; text?: string; msg?: string; children?: React.ReactNode }) {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1>{title}</h1>{text && <p className="mt-1 text-sm" style={{ color: "var(--soft)" }}>{text}</p>}</div>
        <div className="flex flex-wrap items-center gap-2">{children}</div>
      </div>
      {msg && <p className="flash" role="status">{msg}</p>}
    </>
  );
}
export function Table({ head, rows, empty }: { head: string[]; rows: React.ReactNode[][]; empty: string }) {
  return (
    <div className="panel tablewrap mt-5">
      <table className="table">
        <thead><tr>{head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}
          {!rows.length && <tr><td colSpan={head.length} style={{ color: "var(--mute)", padding: 28 }}>{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
export function Field({ label, name, type = "text", area, ...rest }: { label: string; name: string; type?: string; area?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <label><span className="label">{label}</span>{area ? <textarea className="field" name={name} rows={3} defaultValue={rest.defaultValue} placeholder={rest.placeholder} maxLength={2000} /> : <input className="field" name={name} type={type} {...rest} />}</label>;
}
export function Select({ label, name, options, defaultValue }: { label: string; name: string; options: (readonly [string, string])[]; defaultValue?: string }) {
  return <label><span className="label">{label}</span><select className="field" name={name} defaultValue={defaultValue}>{options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label>;
}
export const when = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
