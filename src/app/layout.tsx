import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Lavien Tax Service | Expert Tax Preparation & Accounting",
  description: "Professional tax preparation, bookkeeping, and IRS representation for individuals and businesses. Licensed CPA & EA with 20+ years experience.",
  keywords: ["tax preparation", "accounting services", "IRS representation", "bookkeeping", "tax planning", "CPA", "EA"],
  authors: [{ name: "Lavien Tax Service" }],
  openGraph: {
    title: "Lavien Tax Service | Expert Tax Preparation & Accounting",
    description: "Professional tax preparation, bookkeeping, and IRS representation for individuals and businesses.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${openSans.variable} font-body antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
