import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Yogesh Kasliwal — React.js Developer",
  description:
    "React.js Developer with 5+ years building enterprise-scale, accessible, high-performance web applications. Currently Senior Analyst at Accenture.",
  keywords: [
    "Yogesh Kasliwal",
    "React Developer",
    "Frontend Developer",
    "React.js",
    "TypeScript",
    "Redux Toolkit",
    "Pune",
  ],
  authors: [{ name: "Yogesh Kasliwal" }],
  openGraph: {
    title: "Yogesh Kasliwal — React.js Developer",
    description:
      "React.js Developer with 5+ years building enterprise-scale, accessible, high-performance web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
