import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIUB Tech Fest 2026",
  description: "AIUB Tech Fest Portal",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
