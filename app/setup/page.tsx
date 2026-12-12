import Link from "next/link";

export const metadata = { title: "Setup required", robots: { index: false } };

export default async function Setup({ searchParams }: { searchParams: Promise<{ db?: string }> }) {
  const { db } = await searchParams;
  return (
    <div className="narrow py-20">
      <h1 style={{ fontSize: 48 }}>Accounts are not connected yet</h1>
      <p className="lead mt-5">{db ? "Supabase is configured, but the database schema is missing. Run supabase/schema.sql in the Supabase SQL editor." : "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, run supabase/schema.sql, then rebuild the application."}</p>
      <Link href="/" className="btn mt-8">Back to home</Link>
    </div>
  );
}
