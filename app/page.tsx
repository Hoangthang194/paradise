"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Header from "@/components/header"
import Hero from "@/components/hero"
import MenuSection from "@/components/menu-section"
import Gallery from "@/components/gallery"
import About from "@/components/about"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

gsap.registerPlugin(ScrollTrigger)

interface Info {
  id: number
  phone_number: string
  address: string
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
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
    // Initialize GSAP animations
    const ctx = gsap.context(() => {
      // Animate menu cards on scroll
      gsap.utils.toArray<HTMLElement>(".menu-card").forEach((card) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            end: "top 20%",
            scrub: 1,
          },
          opacity: 0,
          y: 50,
          duration: 0.8,
        })
      })

      // Animate gallery items
      gsap.utils.toArray<HTMLElement>(".gallery-item").forEach((item, index) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
          opacity: 0,
          scale: 0.8,
          duration: 0.6,
          delay: index * 0.1,
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen bg-background">
      <Header />
      <Hero data={infoData} />
      <About />
      <MenuSection />
      <Gallery />
      <Contact data={infoData}/>
      <Footer data={infoData}/>
    </div>
  )
}
