export function Mark({ size = 22 }: { size?: number }) {
  return (
    <svg width={Math.round(size * 1.12)} height={size} viewBox="48 36 164 148" aria-hidden="true">
      <path fill="#3b1613" d="M157 37V90L201 91Q214 94 205 106L150 160V119H49Z" />
      <path fill="#902b13" d="M106 126H139V150L112 178Q107 183 99 183H56Z" />
    </svg>
  );
}
export default function Logo() {
  return <span className="logo"><Mark />SignalSprint</span>;
}
