import type React from "react"
import type { Metadata } from "next"
import { Pacifico, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const pacifico = Pacifico({ weight: "400", subsets: ["latin"], variable: "--font-pacifico" })
const poppins = Poppins({ weight: ["300", "400", "500", "600", "700"], subsets: ["latin"], variable: "--font-poppins" })

export const metadata: Metadata = {
  title: "Paradise - My An Sunrise Cinema Bar Lounge | Danang Beach Bar",
  description:
    "Experience the ultimate tropical sunset beach bar in Danang. Paradise offers premium cinema, craft cocktails, fresh juices, and stunning sunset views. Book your table today.",
  keywords: "beach bar Danang, cinema bar, sunset lounge, cocktails, Vietnamese cuisine, entertainment",
  openGraph: {
    title: "Paradise - My An Sunrise Cinema Bar Lounge",
    description: "Tropical sunset beach bar with cinema and premium dining in Danang",
    type: "website",
    locale: "en_US",
  },
  robots: "index, follow",
  generator: "v0.app",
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
        <link rel="canonical" href="https://paradisebeachcinema.com" />
      </head>
      <body className={`${pacifico.variable} ${poppins.variable} font-poppins antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
