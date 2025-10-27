"use client"

import { motion } from "framer-motion"
import { useEffect, useRef } from "react"
import gsap from "gsap"
interface Props {
  data: { id: number; phone_number: string; address: string } | null
}
export default function Hero({ data }: Props) {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-logo", {
        duration: 1.2,
        opacity: 0,
        scale: 0.8,
        delay: 0.2,
      })
      gsap.from(".hero-title", {
        duration: 1,
        opacity: 0,
        y: 50,
        delay: 0.4,
      })
      gsap.from(".hero-subtitle", {
        duration: 1,
        opacity: 0,
        y: 30,
        delay: 0.6,
      })
      gsap.from(".hero-button", {
        duration: 1,
        opacity: 0,
        scale: 0.8,
        delay: 0.8,
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div
        className="absolute inset-0 bg-gradient-to-b from-orange-400 via-orange-300 to-yellow-100"
        style={{
          backgroundImage: "url(/banner_main.png)",
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent" />
      </div>

      <motion.div
        className="absolute bottom-0 left-0 w-48 h-48 opacity-30 animate-palm-sway"
        style={{ backgroundImage: "url(/1.webp)" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-56 h-56 opacity-25 animate-palm-sway"
        style={{
          backgroundImage: "url(/2.webp)",
          animationDelay: "1s",
        }}
      />

      {/* Decorative Elements */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-accent">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          className="hero-logo mb-8 flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center drop-shadow-lg border-4 border-white/30">
            <span className="text-4xl font-pacifico text-white">P</span>
          </div>
        </motion.div>

        <motion.h1
          className="hero-title text-5xl md:text-7xl font-pacifico text-primary mb-4 drop-shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Paradise
        </motion.h1>

        <motion.p
          className="hero-subtitle text-2xl md:text-3xl text-secondary font-pacifico mb-4 drop-shadow-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          My An Sunrise Cinema Bar Lounge
        </motion.p>

        <motion.p
          className="text-lg text-white/90 mb-12 max-w-2xl mx-auto font-poppins drop-shadow-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          Experience the ultimate tropical sunset beach bar with premium cinema, craft cocktails, and unforgettable
          moments
        </motion.p>

        <motion.a
          href={`tel:${data?.phone_number}`}
          className="hero-button px-8 py-4 bg-primary text-primary-foreground rounded-full font-pacifico text-lg hover:bg-primary/90 transition-all card-shadow-lg glow-primary inline-block"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          Book a Table
        </motion.a>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        <svg className="w-6 h-6 text-white drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  )
}
