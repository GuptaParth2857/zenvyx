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

export const metadata: Metadata = {
  metadataBase: new URL("https://zenvyx.com"), // apna domain daal dena
  title: {
    default: "Zenvyx — AI & Creative Digital Agency",
    template: "%s | Zenvyx",
  },
  description:
    "Zenvyx is an AI-powered creative digital agency building futuristic web experiences, AI products, and brand identities.",
  keywords: [
    "Zenvyx",
    "AI agency",
    "web development",
    "creative agency",
    "Next.js",
    "UI/UX design",
  ],
  authors: [{ name: "Zenvyx" }],
  creator: "Zenvyx",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zenvyx.com",
    siteName: "Zenvyx",
    title: "Zenvyx — AI & Creative Digital Agency",
    description:
      "AI-powered creative digital agency building futuristic web experiences.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zenvyx",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenvyx — AI & Creative Digital Agency",
    description:
      "AI-powered creative digital agency building futuristic web experiences.",
    images: ["/og-image.png"],
    creator: "@zenvyx",
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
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
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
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