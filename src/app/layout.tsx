import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CAC Payback Calculator — Brandvisor",
  description:
    "Calculate your customer acquisition cost payback period, LTV:CAC ratio, and unit economics with the Brandvisor CAC Payback Calculator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
