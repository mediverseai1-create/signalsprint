import "./globals.css";
import type { Metadata } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", axes: ["opsz"] });

export const metadata: Metadata = {
  title: { default: "SignalSprint | Turn buying signals into conversations", template: "%s | SignalSprint" },
  description: "The AI-native revenue engine for B2B teams: analyze accounts, rank buying signals and automate outreach from one workspace.",
};

export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${sans.variable} ${serif.variable}`}><body>{children}</body></html>;
}
