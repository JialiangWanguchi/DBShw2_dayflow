import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import { DayFlowProvider } from "@/context/DayFlowContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DayFlow - Day Planner",
  description: "Plan your day with tasks, notes, and schedule",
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
      <body className="min-h-full flex flex-col bg-zinc-50">
        <DayFlowProvider>
          <Nav />
          <main className="flex-1 mx-auto w-full max-w-5xl px-6 py-8">
            {children}
          </main>
        </DayFlowProvider>
      </body>
    </html>
  );
}
