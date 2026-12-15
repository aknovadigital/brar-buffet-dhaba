import type { Metadata } from "next";
import "./globals.css";
import SiteNav from "@/components/site-nav";
import SiteFooter from "@/components/site-footer";
import WhatsAppFab from "@/components/whatsapp-fab";

export const metadata: Metadata = {
  title: "Brar Buffet & Dhaba | Mohali",
  description: "Pure-vegetarian buffet and à la carte dining at Brar Buffet & Dhaba, Mohali.",
  metadataBase: new URL("https://brardhaba.com"),
  applicationName: "Brar Buffet & Dhaba",
  icons: { icon: "/images/brar-logo.png", apple: "/images/brar-logo.png" },
  openGraph: { type: "website", siteName: "Brar Buffet & Dhaba", title: "Brar Buffet & Dhaba | Mohali", description: "Enjoy pure-vegetarian buffet and à la carte dining at our Mohali outlets.", images: [{ url: "/images/brar-logo.png", alt: "Brar Buffet & Dhaba" }] },
  twitter: { card: "summary", title: "Brar Buffet & Dhaba | Mohali", description: "Pure-vegetarian buffet and à la carte dining in Mohali.", images: ["/images/brar-logo.png"] }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteNav /><main>{children}</main><SiteFooter /><WhatsAppFab /></body></html>;
}