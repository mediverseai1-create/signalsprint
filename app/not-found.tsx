import Link from "next/link";

export default function NotFound() {
  return <div className="narrow py-32 text-center"><h1>Page not found</h1><p className="lead my-6">That address does not lead anywhere.</p><Link className="btn" href="/">Back to home</Link></div>;
}
