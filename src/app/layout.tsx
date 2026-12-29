import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3002");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zenvyx — AI-First Creative Digital Agency",
    template: "%s | Zenvyx",
  },
  description:
    "Zenvyx is an AI-first creative digital agency building futuristic web experiences, custom AI systems & glassmorphism UI/UX. Calm Minds. Powerful Innovation.",
  keywords: [
    "Zenvyx",
    "AI agency",
    "web development",
    "Next.js 16",
    "glassmorphism UI",
    "AI automation",
    "creative digital agency",
    "Parth Gupta",
  ],
  authors: [{ name: "Parth Gupta", url: "https://guptaparth2857.netlify.app/" }],
  creator: "Zenvyx",
  publisher: "Zenvyx",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Zenvyx",
    title: "Zenvyx — Calm Minds. Powerful Innovation.",
    description:
      "AI-first creative digital agency — futuristic web experiences, custom AI systems & glassmorphism UI/UX.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenvyx — Calm Minds. Powerful Innovation.",
    description:
      "AI-first creative digital agency — futuristic web experiences, custom AI systems & glassmorphism UI/UX.",
    creator: "@teamzenvyx",
  },
  icons: {
<<<<<<< HEAD
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
=======
    icon: "/favicon.ico",
>>>>>>> 3ef51f4b43d65683619d385555d37fbdb5e5901c
  },
  robots: {
    index: true,
    follow: true,
  },
  
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080f" },
    { media: "(prefers-color-scheme: light)", color: "#08080f" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/30 selection:text-foreground">
        <Preloader />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}