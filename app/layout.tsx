import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "User Management",
    template: "%s | User Management",
  },
  description: "Manage user accounts, roles, statuses, and directory records.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <Link
              href="/"
              className="text-sm font-bold tracking-tight text-slate-900 hover:text-indigo-600"
            >
              User Management
            </Link>
            <nav
              aria-label="Primary navigation"
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-slate-600"
            >
              <Link href="/" className="hover:text-indigo-600">
                Home
              </Link>
              <Link href="/about" className="hover:text-indigo-600">
                About
              </Link>
              <Link href="/users" className="hover:text-indigo-600">
                Users
              </Link>
              <Link href="/contact" className="hover:text-indigo-600">
                Contact
              </Link>
              <Link href="/faqs" className="hover:text-indigo-600">
                FAQs
              </Link>
              <Link href="/dashboard" className="hover:text-indigo-600">
                Dashboard
              </Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}