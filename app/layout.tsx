import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import QuickBar from "@/components/site/QuickBar";
import Motion from "@/components/site/Motion";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const generalSans = localFont({
  src: [
    { path: "./fonts/GeneralSans-400.woff2", weight: "400" },
    { path: "./fonts/GeneralSans-500.woff2", weight: "500" },
    { path: "./fonts/GeneralSans-700.woff2", weight: "700" },
  ],
  variable: "--font-sans",
});

const description =
  "Waters India designs and installs water treatment plants in Bangalore and across Karnataka: softeners, RO, WTP, STP, ETP, DM (EDI), rainwater harvesting and biogas.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Waters India | Water treatment plants in Bangalore", template: "%s | Waters India" },
  description,
  keywords: ["Water treatment Bangalore", "STP", "WTP", "RO", "ETP", "Water softener", "DM EDI", "Rainwater harvesting", "Biogas", "Waters India"],
  openGraph: { type: "website", siteName: "Waters India", images: ["/work/vessels-red.jpg"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#1464b4" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={generalSans.variable}>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <Header />
        {children}
        <Footer />
        <QuickBar />
        <Motion />
      </body>
    </html>
  );
}
