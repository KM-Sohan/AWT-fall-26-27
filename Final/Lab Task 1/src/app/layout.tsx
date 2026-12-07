import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AIUB Course Registration",
  description: "AIUB student course registration system",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
