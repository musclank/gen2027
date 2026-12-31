import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CREATOR OS — The operating system for creators",
  description: "Create, own, grow, and earn in the next generation creator economy."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}