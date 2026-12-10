import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Backdrop } from "./components/Backdrop";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({ subsets: ["latin"] });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RE: WIND BREAKER — Reincarnation Test",
  description: "A fan-made personality test: which Wind Breaker character are you?",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-dvh">
        <Backdrop />
        <main className="relative z-10 flex min-h-dvh flex-col justify-between">{children}</main>

      </body>
    </html>
  );
}
