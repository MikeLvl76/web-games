import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { StorageProvider } from "@/components/provider/storage";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/ui/app-sidebar";
import { HomeIcon } from "lucide-react";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Web games",
  description: "Play games in your browser!",
  icons: {
    icon: "./images/logo-icon.ico",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StorageProvider>
          <SidebarProvider defaultOpen={false}>
            <AppSidebar />
            <main className="relative flex-1">
              <div className="fixed hidden sm:top-4 sm:ml-4 z-50 sm:flex sm:flex-col sm:items-center sm:gap-4">
                <SidebarTrigger className="rounded-full p-2 bg-slate-300/50 shadow-xl/30" />
                <Link
                  href="/"
                  className="rounded-full p-2 bg-blue-400 shadow-xl/30 hover:cursor-pointer"
                >
                  <HomeIcon color="white" className="size-5 sm:size-7" />
                </Link>
              </div>
              <div className="overflow-y-auto h-full no-scrollbar">
                {children}
              </div>
            </main>
          </SidebarProvider>
        </StorageProvider>
      </body>
    </html>
  );
}
