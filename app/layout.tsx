import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const display = Instrument_Serif({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "InvoiceFlow — Invoicing that actually feels good",
  description:
    "The modern invoicing app for freelancers and small teams. Beautiful templates, clean PDFs, fast payments — all in one place.",
  openGraph: {
    title: "InvoiceFlow — Invoicing that actually feels good",
    description:
      "The modern invoicing app for freelancers and small teams. Beautiful templates, clean PDFs, fast payments.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-ink-900">
        {children}
      </body>
    </html>
  );
}
