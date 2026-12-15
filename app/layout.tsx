import type { Metadata } from "next";
import "./globals.css";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import WhatsAppFab from "@/components/whatsapp-fab";

export const metadata: Metadata = {
  title: "Brar Buffet & Dhaba | Mohali",
  description: "Pure-vegetarian buffet and à la carte dining at Brar Buffet & Dhaba, Mohali."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteNav /><main>{children}</main><SiteFooter /><WhatsAppFab /></body></html>;
}