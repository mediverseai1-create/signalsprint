import Link from "next/link";
import Logo from "@/components/site/Logo";

export const metadata = { robots: { index: false } };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="flex flex-col p-6">
        <Link href="/"><Logo /></Link>
        <div className="m-auto w-full max-w-sm py-10">{children}</div>
      </div>
      <div className="photo hidden md:block" style={{ backgroundImage: "url(/art/crowd.jpg)" }} />
    </div>
  );
}
