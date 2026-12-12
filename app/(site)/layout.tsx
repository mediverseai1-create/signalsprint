import Header from "@/components/site/Header";
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <><Header /><main>{children}</main></>;
}
