import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "AB Teck Automation | Premium Industrial Automation Solutions",
  description: "Leading manufacturer and supplier of automatic doors, gates, and loading equipment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <Header />
        <main className="pt-[100px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

