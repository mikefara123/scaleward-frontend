import { ThemeProvider } from "@components/theme-provider";
import Providers from "@lib/providers";
import "@styles/globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
    default: "Scaleward - Project Management & Team Collaboration Platform",
    template: "%s | Scaleward",
  },
  description:
    "Streamline your project management with Scaleward. Track requests, manage tasks, collaborate with your team, and scale your business efficiently.",
  keywords: [
    "project management",
    "team collaboration",
    "task management",
    "request tracking",
    "business scaling",
    "productivity tools",
    "project tracking",
    "team workspace",
  ],
  authors: [{ name: "Scaleward" }],
  creator: "Scaleward",
  publisher: "Scaleward",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "https://scaleward.com"
  ),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Scaleward",
    title: "Scaleward - Project Management & Team Collaboration Platform",
    description:
      "Streamline your project management with Scaleward. Track requests, manage tasks, collaborate with your team, and scale your business efficiently.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Scaleward - Project Management Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scaleward - Project Management & Team Collaboration Platform",
    description:
      "Streamline your project management with Scaleward. Track requests, manage tasks, collaborate with your team, and scale your business efficiently.",
    images: ["/og-image.png"],
    creator: "@scaleward",
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Providers>{children}</Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
