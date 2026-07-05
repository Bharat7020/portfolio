import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Bharat Kamble | CS Student & Aspiring Full Stack Developer",
  description: "Computer Science student passionate about building modern, responsive, and user-friendly web applications using React, Next.js, Supabase, and Prisma.",
  keywords: ["Bharat Kamble", "Portfolio", "Full Stack Developer", "Computer Science Student", "React", "Next.js", "Supabase", "Prisma"],
  authors: [{ name: "Bharat Kamble" }],
  openGraph: {
    title: "Bharat Kamble | CS Student & Aspiring Full Stack Developer",
    description: "Computer Science student passionate about building modern, responsive, and user-friendly web applications using React, Next.js, Supabase, and Prisma.",
    url: "https://bharatkamble.dev",
    siteName: "Bharat Kamble Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bharat Kamble | CS Student & Aspiring Full Stack Developer",
    description: "Computer Science student passionate about building modern, responsive, and user-friendly web applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" style={{ colorScheme: "dark" }}>
      <body className={`${outfit.variable} ${jetbrainsMono.variable} font-sans bg-background-light dark:bg-background-dark text-zinc-900 dark:text-zinc-100 min-h-screen relative antialiased`}>
        {children}
      </body>
    </html>
  );
}
