import type { Metadata } from "next";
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
  title: "CloudSweeper - Clean Your Cloud Accounts",
  description: "Effortlessly manage and clean up your cloud accounts across Gmail, Microsoft, and IMAP services with our intelligent duplicate detection tools.",

  other: {
    "google-site-verification": "nOTayjbU5inykSQHxEOk45zqD6lUEBW9tF-zOczhUqw",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-gray-50`}
      >
        <header className="bg-white shadow-sm sticky top-0 z-10">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <img src="/icon.png" alt="CloudSweeper Logo" className="h-12 w-16" />
              <h1 className="text-2xl font-bold text-blue-600">CloudSweeper</h1>
            </div>
            <nav className="hidden md:block">
              <ul className="flex space-x-6">
                <li><a href="/" className="text-gray-600 hover:text-blue-600 font-medium">Home</a></li>
                <li><a href="/privacy-policy" className="text-gray-600 hover:text-blue-600 font-medium">Privacy Policy</a></li>
                <li><a href="/terms" className="text-gray-600 hover:text-blue-600 font-medium">Terms</a></li>
                <li><a href="/account-deletion" className="text-gray-600 hover:text-blue-600 font-medium">Account Deletion</a></li>
              </ul>
            </nav>
            <button className="md:hidden text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </header>
        <main>{children}</main>
        <footer className="bg-white border-t mt-12 py-8">
          <div className="container mx-auto px-4 text-center text-gray-600">
            <p>© {new Date().getFullYear()} CloudSweeper. All rights reserved.</p>
            <div className="mt-4 flex justify-center space-x-6">
              <a href="/privacy-policy" className="hover:text-blue-600">Privacy Policy</a>
              <a href="/terms" className="hover:text-blue-600">Terms of Service</a>
              <a href="/account-deletion" className="hover:text-blue-600">Account Deletion</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
