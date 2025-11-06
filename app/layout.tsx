import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "NurCore Cloud | Professional Software Development & Digital Solutions in Pakistan",
  description:
    "NurCore Cloud provides custom software development, web development, mobile apps, and digital marketing solutions. Trusted by 500+ businesses worldwide.",
  keywords: [
    "software development",
    "web development",
    "mobile apps",
    "digital marketing",
    "cloud solutions",
    "Pakistan",
    "NurCore Cloud",
  ],
  authors: [{ name: "NurCore Cloud" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.nurcorecloud.com",
    siteName: "NurCore Cloud",
    title: "NurCore Cloud | Professional Software Development & Digital Solutions",
    description: "Transform your ideas into powerful digital solutions with NurCore Cloud's expert team.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NurCore Cloud | Professional Software Development",
    description: "Transform your ideas into powerful digital solutions",
  },
  robots: "index, follow",
  verification: { google: "your-google-verification-code" },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "NurCore Cloud",
              url: "https://www.nurcorecloud.com",
              logo: "/logo.png",
              description: "Professional software development and digital solutions company",
              email: "info@nurcorecloud.com",
              telephone: "+92-3188312992",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+92-3188312992",
                contactType: "Customer Service",
              },
              address: {
                "@type": "PostalAddress",
                addressCountry: "PK",
              },
              sameAs: [
                "https://www.facebook.com/nurcorecloud",
                "https://www.linkedin.com/company/nurcorecloud",
                "https://www.instagram.com/nurcorecloud",
              ],
            }),
          }}
        />
      </head>
      <body className={`${_geist.className} antialiased`}>{children}</body>
    </html>
  )
}
