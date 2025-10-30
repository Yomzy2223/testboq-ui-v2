import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { DashboardNav } from "./(dashboard)/_components/dashboard-nav";
import { DashboardHeader } from "./(dashboard)/_components/dashboard-header";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Assessment Pro - Create & Manage Assessments",
  description:
    "Professional assessment platform for creating, managing, and analyzing assessments with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <div className="flex min-h-screen bg-zinc-50">
          {/* Sidebar */}
          <DashboardNav />

          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <DashboardHeader />

            {/* Page Content */}
            <main className="flex-1 p-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
