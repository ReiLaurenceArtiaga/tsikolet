import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chocolate Personality Quiz",
  description: "Find out what type of chocolate matches your personality!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#fdf6f0] text-[#5a3e2b]">{children}</body>
    </html>
  );
}
