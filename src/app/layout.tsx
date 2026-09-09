import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, JetBrains_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { env } from "@/lib/env";
import SiteLoader from "@/components/SiteLoader";
import { StructuredData } from "@/components/StructuredData";
import { organizationSchema } from "@/data/schema/organisation";
import { localBusinessSchema } from "@/data/schema/localBusiness";
import {
  ajeenaPersonSchema,
  nikhilPersonSchema,
  sidhiquePersonSchema,
} from "@/data/schema/mentors";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  authors: [{ name: "ArtUs Academy", url: "https://artusacademy.com" }],
  title: {
    default:
      "ArtUs Academy - Web Dev, Digital Marketing & Video Editing Courses in Kochi",
    template: "%s • ArtUs Academy",
  },
  description:
    "Industry-ready Web Development, Digital Marketing, and Video Editing courses in Kochi with real project training, expert mentorship, and job placement support.",
  keywords: [
    "ArtUs Academy",
    "Learn Web development",
    "Web Development Course Kochi",
    "Digital Marketing Course Kochi",
    "Video Editing Course Kochi",
    "Video Editing Training Kochi",
    "Adobe Premiere Pro & After Effects Course Kochi",
    "Best Video Editing Institute Kochi",
    "Full Stack Developer Training Kerala",
    "Digital Marketing Institute Kerala",
    "Coding Bootcamp Kochi",
    "Online Digital Marketing Classes",
    "Placement Training Kochi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://artusacademy.com",
    siteName: "ArtUs Academy",
    title: "ArtUs Academy - Learn by Building",
    description:
      "Learn Web Development, Digital Marketing, and Video Editing through real-world projects, expert mentors, and job-ready training in Kochi.",
    images: [{ url: "/images/banner.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ArtUs Academy",
    description:
      "Web Dev, Digital Marketing, and Video Editing taught by pros. Learn by building.",
    images: [{ url: "/images/banner.png" }],
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#6C47FF" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1A1A" },
  ],
};

import { Suspense } from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${geistSans.className} ${jetBrainsMono.variable}`}>
        <Analytics />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Suspense fallback={null}>
            <SiteLoader />
          </Suspense>
          <Toaster position="top-center" richColors />
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <main>{children}</main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </ThemeProvider>
        <StructuredData data={organizationSchema} />
        <StructuredData data={localBusinessSchema} />
        <StructuredData data={nikhilPersonSchema} />
        <StructuredData data={ajeenaPersonSchema} />
        <StructuredData data={sidhiquePersonSchema} />
      </body>
    </html>
  );
}
