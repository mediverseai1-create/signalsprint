"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <div><h1>Something went wrong</h1><p className="my-4">The page could not be loaded.</p><button className="btn" onClick={reset}>Try again</button></div>;
}
