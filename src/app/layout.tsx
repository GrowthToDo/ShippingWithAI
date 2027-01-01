import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { Footer, Header } from "@/look/ui";
import "./globals.css";
import "@/look/look.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://shippingwith.ai"),
  title: "Shipping with AI",
  openGraph: {
    title: "Shipping with AI",
    siteName: "Shipping with AI",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  description: "Every episode is an AI workflow you can steal. Real builders screen-share workflows they actually run, made for non-technical founders and operators.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body className="site">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
