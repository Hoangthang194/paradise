"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

interface MenuItem {
  id: string
  title: string
  subtitle: string
  description: string
  image: string
  fallbackImage?: string
  items: string[]
  color: string
}

interface MenuCardProps {
  menu: MenuItem
}

export default function MenuCard({ menu }: MenuCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [imageError, setImageError] = useState(false)

  // Fix hydration mismatch
  useEffect(() => {
    setIsMounted(true)
  }, [])

  // Get the correct image source
  const getImageSrc = () => {
    if (imageError && menu.fallbackImage) {
      return menu.fallbackImage
    }
    return menu.image || "/18.webp"
  }

  // Prevent body scroll when modal is open
  

  return (
    <>
      <motion.div
        className="menu-card group cursor-pointer w-full"
        whileHover={{ y: -10 }}
        transition={{ duration: 0.3 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsModalOpen(true)}
      >
      <div className="relative  rounded-2xl overflow-hidden card-shadow-lg hover:card-shadow-lg transition-all">
        {/* Background Image */}
        <img
          src={getImageSrc()}
          alt={menu.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={() => setImageError(true)}
          onLoad={() => setImageError(false)}
        />

        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t ${menu.color} opacity-0 group-hover:opacity-70 transition-opacity duration-300`}
        />

        {/* Content - Hidden on mobile */}
        <motion.div
          className="absolute inset-0 flex flex-col justify-end p-8 text-white hidden md:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0.8 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-4xl font-pacifico font-bold mb-2">{menu.title}</h3>
          <p className="text-sm font-poppins mb-4 opacity-90">{menu.subtitle}</p>

          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              <p className="text-sm font-poppins leading-relaxed">{menu.description}</p>
              <div className="flex flex-wrap gap-2">
                {menu.items.map((item, idx) => (
                  <span key={idx} className="text-xs bg-white/20 px-3 py-1 rounded-full backdrop-blur">
                    {item}
                  </span>
                ))}
              </div>
              <motion.button
                className="mt-4 px-6 py-2 bg-white text-foreground rounded-full font-pacifico font-semibold hover:bg-white/90 transition-colors card-shadow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation()
                  setIsModalOpen(true)
                }}
              >
                View Full Menu
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>

    {/* Image Modal */}
    {isMounted && (
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <motion.div
              className="relative max-w-4xl w-full max-h-[90vh] overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                onClick={() => setIsModalOpen(false)}
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Modal Content */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={getImageSrc()}
                  alt={menu.title}
                  className="w-full h-auto max-h-[80vh] object-contain"
                  onError={() => setImageError(true)}
                  onLoad={() => setImageError(false)}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    )}

    </>
  )
}
