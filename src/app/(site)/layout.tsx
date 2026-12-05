import { SiteHeader, SiteFooter } from "@/components/site";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><SiteHeader />{children}<SiteFooter /></>;
}
