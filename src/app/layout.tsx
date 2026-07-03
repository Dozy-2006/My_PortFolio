import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "G. Prakash | Backend & Full Stack Developer | AI & Data Science",
  description: "Professional portfolio of G. Prakash, an AI & Data Science undergraduate and aspiring Backend/Full Stack Developer. Exploring scalable backend systems, RESTful APIs, and intelligent machine learning solutions.",
  keywords: ["G. Prakash", "Backend Developer", "Full Stack Developer", "AI Engineer", "Software Engineer Portfolio", "Data Science Student", "PostgreSQL", "Flask", "React", "Node.js", "Express", "MongoDB"],
  authors: [{ name: "G. Prakash" }],
  openGraph: {
    title: "G. Prakash | Backend & Full Stack Developer Portfolio",
    description: "I build scalable backend systems, RESTful APIs, intelligent software solutions, and AI-powered applications.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
