import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JeevanOS - AI Citizen Intelligence Platform",
  description: "A national-scale AI operating system that proactively identifies risks, models interventions, and unlocks opportunity to ensure no citizen is left behind.",
  icons: {
    icon: '/favicon.ico',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-brand-bg text-foreground antialiased grid-bg relative">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] glow-overlay-indigo pointer-events-none opacity-40 rounded-full" />
        <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] glow-overlay-teal pointer-events-none opacity-30 rounded-full" />
        
        {children}
      </body>
    </html>
  );
}
