import Link from "next/link";

export const metadata = { title: "Sign in unavailable", robots: { index: false } };

export default function Setup() {
  return (
    <div className="narrow py-20">
      <h1 style={{ fontSize: 48 }}>Sign in is temporarily unavailable</h1>
      <p className="lead mt-5">Account services are being restored. Please try again in a few minutes.</p>
      <Link href="/login" className="btn mt-8">Sign in</Link>
    </div>
  );
}
