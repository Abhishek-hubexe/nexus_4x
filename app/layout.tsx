import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({ 
  subsets: ["latin"],
  variable: "--font-syne",
});

const dmSans = DM_Sans({ 
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "NEXUS | Futuristic Tech Brand",
  description: "Next Generation AI & Tech Developer Club",
};

import { EditModeProvider } from "@/components/EditModeContext";
import PageTransition from "@/components/PageTransition";
import CustomCursor from "@/components/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={`${syne.variable} ${dmSans.variable} font-sans bg-background text-foreground antialiased`}>
        <EditModeProvider>
          <CustomCursor />
          <div className="grid-overlay" />
          <PageTransition>
            {children}
          </PageTransition>
        </EditModeProvider>
      </body>
    </html>
  );
}
