export function Mark({ size = 22 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 14 12 2v7h5L7 22v-8H2Zm13-3h7v11h-7z"/></svg>;
}
export default function Logo() {
  return <span className="logo"><Mark />signalsprint</span>;
}
