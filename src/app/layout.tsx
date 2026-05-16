import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Abdullah Waheed | AI & BI Specialist",
  description: "Portfolio of Abdullah Waheed, a Machine Learning and Data Analysis expert specializing in Predictive Modeling and Business Intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-background text-foreground antialiased selection:bg-accent selection:text-white`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
