import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Search, PlusCircle } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StayFinder - Premium Flat & PG Discovery Engine",
  description: "Find the perfect flat or PG with immersive 360 virtual tours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]`}>
        {/* Navigation Bar */}
        <nav className="sticky top-0 z-50 glass border-b border-[var(--color-border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-20 items-center">
              <div className="flex items-center gap-2">
                <Search className="h-6 w-6 text-[var(--color-primary)]" />
                <Link href="/" className="text-2xl font-bold tracking-tight">
                  Stay<span className="text-[var(--color-primary)]">Finder</span>
                </Link>
              </div>
              <div className="flex items-center gap-4">
                <Link href="/admin" className="flex items-center gap-2 text-sm font-medium hover:text-[var(--color-primary)] transition-colors px-4 py-2 rounded-full hover:bg-[var(--color-muted)]">
                  <PlusCircle className="h-4 w-4" />
                  <span className="hidden sm:inline">Add Property</span>
                </Link>
              </div>
            </div>
          </div>
        </nav>
        
        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
