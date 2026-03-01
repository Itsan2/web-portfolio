import type { Metadata } from "next";
import { Syne, Manrope } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Itsanfolio | Web Developer",
  description: "A world-class creative developer specializing in premium web experiences.",
};

import CustomCursor from "@/components/common/CustomCursor";
import LenisProvider from "@/components/providers/LenisProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={cn(
          syne.variable,
          manrope.variable,
          "bg-[#000000] text-white antialiased font-sans selection:bg-white selection:text-black"
        )}
      >
        <CustomCursor />
        <LenisProvider>
          {children}
        </LenisProvider>
        {/* Film Grain Overlay */}
        <div className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.03] contrast-150 brightness-100 bg-[url('https://res.cloudinary.com/dvw9vdy9l/image/upload/v1711200000/noise_un6skg.png')] mix-blend-overlay"></div>
        {/* Soft Vignette */}
        <div className="fixed inset-0 pointer-events-none z-[9998] bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]"></div>
      </body>
    </html>
  );
}
