"use client"

import { useEffect, useState } from "react"
import Header from "@/components/header"
import Gallery from "@/components/gallery"
import Footer from "@/components/footer"

interface Info {
  id: number
  phone_number: string
  address: string
}

export default function GalleryPage() {
  const [infoData, setInfoData] = useState<Info | null>(null)

  useEffect(() => {
    async function fetchInfo() {
      try {
        const res = await fetch("/api/admin/change-info")
        const json = await res.json()
        if (json.data) setInfoData(json.data[0])
      } catch (err) {
        console.error("Error fetching info:", err)
      }
    }
    fetchInfo()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <Gallery />
      </div>
      <Footer data={infoData} />
    </div>
  )
}
