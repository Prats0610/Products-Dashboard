import "./globals.css";
import { ReactNode } from "react";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Zedexel Marketplace",
  description: "Products Dashboard",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <header className="border-b border-gray-200 dark:border-gray-800">
          <div className="container flex items-center justify-between h-16">
            <Link href="/" className="text-lg font-bold">
              Zedexel Marketplace
            </Link>
            <nav className="flex gap-3 items-center">
              <ThemeToggle />
            </nav>
          </div>
        </header>
        <Navbar />
        <main className="container py-6">{children}</main>
      </body>
    </html>
  );
}
