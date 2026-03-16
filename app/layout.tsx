import type { Metadata } from "next";
import { Bebas_Neue, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Prince Soni — Data Analyst | Power BI | SQL | Python",
  description: "Portfolio of Prince Soni — Data Analyst experienced in analyzing 100K+ datasets, building 15+ KPI dashboards.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${bebasNeue.variable} ${outfit.variable} ${jetbrainsMono.variable} font-body bg-[#050810] text-[#e8edf5] overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
