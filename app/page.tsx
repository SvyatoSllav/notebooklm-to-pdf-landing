"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [email, setEmail] = useState("")
  const [feature, setFeature] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isValidEmail, setIsValidEmail] = useState(false)
  const [userCountry, setUserCountry] = useState("")

  useEffect(() => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    setIsValidEmail(emailRegex.test(email))
  }, [email])

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((response) => response.json())
      .then((data) => {
        setUserCountry(data.country_code || "US")
      })
      .catch(() => {
        setUserCountry("US") // Default fallback
      })
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isValidEmail) {
      console.log("[v0] Form submitted with geo data:", { email, feature, country: userCountry })
      setIsSubmitted(true)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "NotebookLM to PDF Chrome Extension",
            description: "Convert NotebookLM conversations to beautiful PDFs with perfect formatting",
            url: "https://notebooklm-pdf.com",
            mainEntity: {
              "@type": "SoftwareApplication",
              name: "NotebookLM to PDF",
              applicationCategory: "Productivity",
              operatingSystem: "Chrome Browser",
            },
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://notebooklm-pdf.com",
                },
              ],
            },
          }),
        }}
      />

      <div className="fixed top-4 right-4 z-50"></div>

      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance bg-gradient-to-r from-white via-purple-400 to-pink-400 bg-clip-text text-transparent [text-shadow:_0_0_30px_rgb(168_85_247_/_50%)]">
            Export NotebookLM to PDF with chats and notes
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Save every insight, code block and citation as a crisp PDF—without sending data anywhere.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="pulse-glow bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-lg px-8 py-6"
              onClick={() =>
                window.open(
                  "https://chromewebstore.google.com/detail/notebooklm-to-pdf/micfpbhlllbdpgdkkgdimdpmpeefoamk",
                  "_blank",
                )
              }
            >
              Export Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
