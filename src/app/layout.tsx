import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ATLAS — Universal AI Business Infrastructure", description: "A connected operating foundation for modern businesses." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
