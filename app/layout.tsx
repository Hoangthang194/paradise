import type React from "react"
import type { Metadata } from "next"
import { Pacifico, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const pacifico = Pacifico({ weight: "400", subsets: ["latin"], variable: "--font-pacifico" })
const poppins = Poppins({ weight: ["300", "400", "500", "600", "700"], subsets: ["latin"], variable: "--font-poppins" })

export const metadata: Metadata = {
  title: "Paradise Beach Bar & Cinema Danang | My An Sunrise Cinema Bar Lounge",
  description:
    "Paradise Beach Bar & Cinema Danang offers a premium outdoor cinema experience, craft cocktails, and stunning sunset views at 270 Vo Nguyen Giap. The ultimate tropical beach lounge in Danang.",
  keywords: "beach bar Danang, outdoor cinema Danang, Paradise Beach Bar, sunset lounge, Danang nightlife",
  openGraph: {
    title: "Paradise Beach Bar & Cinema Danang",
    description: "Tropical sunset beach bar with premium outdoor cinema in Danang",
    type: "website",
    locale: "en_US",
  },
  robots: "index, follow",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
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
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://paradise-ruby.vercel.app" />
      </head>
      <body className={`${pacifico.variable} ${poppins.variable} font-poppins antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
