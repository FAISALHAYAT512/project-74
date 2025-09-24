import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "World Peace & Diplomacy",
  description: "Promoting peace and diplomacy across nations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head />
      <body>
        <header className="bg-indigo-900 text-white p-4">
          <nav className="flex justify-center gap-6 text-lg font-semibold">
            <Link href="/">Home</Link>
            <Link href="/initiatives">Initiatives</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main className="min-h-screen p-8">{children}</main>
        <footer className="bg-gray-900 text-white text-center p-4 mt-8">
          © {new Date().getFullYear()} World Peace & Diplomacy | All Rights Reserved
        </footer>
      </body>
    </html>
  );
}
