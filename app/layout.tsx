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

const title = "Yogesh Kasliwal — Senior Full Stack Engineer";
const description =
  "Pune-based Senior Full Stack Engineer with 6.5+ years in IT. Explore my work in Node.js API optimization, automation and reusable React interfaces.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Yogesh Kasliwal", "Full Stack Engineer", "React.js", "TypeScript", "Node.js", "Express.js", "MySQL", "MongoDB", "Pune"],
  authors: [{ name: "Yogesh Kasliwal" }],
  openGraph: { title, description, type: "website" },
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
