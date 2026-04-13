import type { Metadata } from "next";
import { Poppins, Square_Peg } from "next/font/google";

import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const squarePeg = Square_Peg({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-square-peg",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tunewave Music",
    template: "%s | Tunewave Music",
  },
  description:
    "Label and artist services — distribution, rights, promotion, analytics, publishing, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${squarePeg.variable}`}>
      <body className="min-h-screen overflow-x-hidden antialiased">{children}</body>
    </html>
  );
}
