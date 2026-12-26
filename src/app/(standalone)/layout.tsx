import { SiteHeader, SiteFooter } from "@/components/site";

export default function StandaloneLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><SiteHeader />{children}<SiteFooter /></>;
}
