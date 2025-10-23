"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useState, useEffect } from "react"

export default function Gallery() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  // All gallery images from public folder
  const allGalleryItems = [
    { id: 1, image: "/1.webp", title: "Tropical Paradise" },
    { id: 2, image: "/2.webp", title: "Beach Sunset" },
    { id: 3, image: "/3.webp", title: "Elegant Dining" },
    { id: 4, image: "/4.webp", title: "Beach View" },
    { id: 5, image: "/5.webp", title: "Craft Cocktails" },
    { id: 6, image: "/6.webp", title: "Gourmet Cuisine" },
    { id: 7, image: "/7.webp", title: "Entertainment" },
    { id: 8, image: "/8.webp", title: "Night Ambiance" },
    { id: 9, image: "/9.webp", title: "Tropical Bar" },
    { id: 10, image: "/10.webp", title: "Sunset Lounge" },
    { id: 11, image: "/11.webp", title: "Ocean View" },
    { id: 12, image: "/12.webp", title: "Tropical Garden" },
    { id: 13, image: "/13.webp", title: "Beach Bar" },
    { id: 14, image: "/14.webp", title: "Pool View" },
    { id: 15, image: "/15.webp", title: "Restaurant Interior" },
    { id: 16, image: "/16.webp", title: "Tropical Drinks" },
    { id: 17, image: "/17.webp", title: "Beach Restaurant" },
    { id: 18, image: "/18.webp", title: "Paradise View" },
    { id: 19, image: "/20.webp", title: "Tropical Lounge" },
    { id: 20, image: "/21.webp", title: "Ocean Paradise" },
  ]

  // Calculate total slides (9 items per slide, 3x3 grid)
  const itemsPerSlide = 9
  const totalSlides = Math.ceil(allGalleryItems.length / itemsPerSlide)

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [isAutoPlay, totalSlides])

  // Get current slide items
  const getCurrentSlideItems = () => {
    const startIndex = currentSlide * itemsPerSlide
    const endIndex = startIndex + itemsPerSlide
    return allGalleryItems.slice(startIndex, endIndex)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
    setIsAutoPlay(false) // Stop auto-play when user interacts
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
    setIsAutoPlay(false) // Stop auto-play when user interacts
  }

  const goToSlide = (slideIndex: number) => {
    setCurrentSlide(slideIndex)
    setIsAutoPlay(false) // Stop auto-play when user interacts
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="gallery" className="py-20 px-4 bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-pacifico text-primary mb-4">Gallery</h2>
          <p className="text-xl text-foreground/60 font-poppins">Discover the beauty and elegance of Paradise</p>
        </motion.div>

        {/* Gallery Slider */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all duration-300 hover:scale-110"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all duration-300 hover:scale-110"
          >
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Gallery Grid */}
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-3 lg:grid-cols-3 gap-6"
          >
            {getCurrentSlideItems().map((item, index) => (
              <div
                key={`${currentSlide}-${item.id}`}
                className="gallery-item group relative h-64 rounded-2xl overflow-hidden card-shadow-lg cursor-pointer hover:scale-105 hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={item.image || "/17.webp"}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onLoad={() => console.log(`✅ Image loaded: ${item.image}`)}
                  onError={(e) => {
                    console.error(`❌ Failed to load image: ${item.image}`)
                    e.currentTarget.src = "/17.webp"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent group-hover:from-black/60 group-hover:via-black/20 group-hover:to-transparent transition-all duration-300 flex items-end justify-center pb-4">
                  <h3 className="text-white text-xl font-pacifico font-bold drop-shadow-lg">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-primary scale-125'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
