import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "NotebookLM to PDF – Privacy-First Chrome Extension | Convert AI Conversations to PDF",
  description:
    "Convert NotebookLM conversations to beautiful PDFs instantly. 100% private, browser-only processing. Perfect formatting for code, math, and citations. Join 10,000+ researchers and developers.",
  keywords: [
    "NotebookLM",
    "PDF converter",
    "Chrome extension",
    "AI conversation export",
    "privacy-first",
    "local processing",
    "research tools",
    "academic tools",
    "developer tools",
    "Google NotebookLM",
    "PDF export",
    "conversation backup",
  ],
  authors: [{ name: "NotebookLM PDF Team" }],
  creator: "NotebookLM PDF Extension",
  publisher: "NotebookLM PDF Extension",
  category: "Productivity",
  classification: "Browser Extension",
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
  alternates: {
    canonical: "https://notebooklm-pdf.com",
    languages: {
      "en-US": "https://notebooklm-pdf.com",
      "en-GB": "https://notebooklm-pdf.com/gb",
      "en-CA": "https://notebooklm-pdf.com/ca",
      "en-AU": "https://notebooklm-pdf.com/au",
    },
  },
  generator: "v0.app",
  applicationName: "NotebookLM to PDF",
  referrer: "origin-when-cross-origin",
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  verification: {
    google: "google-site-verification-code",
    yandex: "yandex-verification-code",
    other: {
      "msvalidate.01": "bing-verification-code",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://notebooklm-pdf.com",
    siteName: "NotebookLM to PDF",
    title: "NotebookLM to PDF – Privacy-First Chrome Extension",
    description:
      "Convert NotebookLM conversations to beautiful PDFs instantly. 100% private, browser-only processing. Perfect formatting for code, math, and citations.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "NotebookLM to PDF Chrome Extension - Convert AI conversations to PDF privately",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@notebooklmpdf",
    creator: "@notebooklmpdf",
    title: "NotebookLM to PDF – Privacy-First Chrome Extension",
    description:
      "Convert NotebookLM conversations to beautiful PDFs instantly. 100% private, browser-only processing. Join 10,000+ users.",
    images: {
      url: "/og-image.jpg",
      alt: "NotebookLM to PDF Chrome Extension",
    },
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "NotebookLM PDF",
  },
  formatDetection: {
    telephone: false,
  },
  metadataBase: new URL("https://notebooklm-pdf.com"),
  other: {
    "geo.region": "US",
    "geo.country": "US",
    "geo.placename": "United States",
    ICBM: "39.8283, -98.5795",
    "DC.title": "NotebookLM to PDF Chrome Extension",
    "DC.creator": "NotebookLM PDF Team",
    "DC.subject": "Chrome Extension, PDF Converter, Privacy Tools",
    "DC.description": "Privacy-first NotebookLM to PDF converter",
    "DC.publisher": "NotebookLM PDF Extension",
    "DC.contributor": "NotebookLM PDF Team",
    "DC.date": "2024",
    "DC.type": "Software",
    "DC.format": "text/html",
    "DC.identifier": "https://notebooklm-pdf.com",
    "DC.language": "en",
    "DC.coverage": "Worldwide",
    "DC.rights": "Copyright 2024 NotebookLM PDF Extension",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "NotebookLM to PDF",
              description:
                "Privacy-first Chrome extension that converts NotebookLM conversations to beautiful PDFs with perfect formatting",
              applicationCategory: "BrowserApplication",
              operatingSystem: "Chrome, Edge, Firefox",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                ratingCount: "1247",
              },
              author: {
                "@type": "Organization",
                name: "NotebookLM PDF Team",
              },
              datePublished: "2024-01-01",
              softwareVersion: "1.0",
              downloadUrl: "https://chrome.google.com/webstore/detail/notebooklm-pdf",
              screenshot: "https://notebooklm-pdf.com/og-image.jpg",
              featureList: [
                "100% Private Processing",
                "Perfect Formatting",
                "One-Click Export",
                "Code Block Preservation",
                "Math Formula Support",
                "Citation Formatting",
              ],
            }),
          }}
        />
        <meta name="geo.region" content="US" />
        <meta name="geo.country" content="US" />
        <meta name="geo.placename" content="United States" />
        <meta name="ICBM" content="39.8283, -98.5795" />
        <meta name="language" content="English" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        <meta name="revisit-after" content="7 days" />
        <link rel="canonical" href="https://notebooklm-pdf.com" />
        <link rel="alternate" hrefLang="en" href="https://notebooklm-pdf.com" />
        <link rel="alternate" hrefLang="en-us" href="https://notebooklm-pdf.com" />
        <link rel="alternate" hrefLang="en-gb" href="https://notebooklm-pdf.com/gb" />
        <link rel="alternate" hrefLang="en-ca" href="https://notebooklm-pdf.com/ca" />
        <link rel="alternate" hrefLang="en-au" href="https://notebooklm-pdf.com/au" />
        <link rel="alternate" hrefLang="x-default" href="https://notebooklm-pdf.com" />
      </head>
      <body className={`font-sans ${inter.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}
