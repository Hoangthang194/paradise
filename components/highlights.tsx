"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export default function Highlights() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const highlights = [
    {
      icon: "🎬",
      title: "Cinema",
      description: "Premium movie experience with comfortable seating and latest releases",
    },
    {
      icon: "🍹",
      title: "Bar",
      description: "Craft cocktails and premium beverages crafted by expert mixologists",
    },
    {
      icon: "🌅",
      title: "Lounge",
      description: "Relax with stunning sunset views and tropical ambiance",
    },
  ]

  return (
    <section ref={ref} className="py-20 px-4 bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-pacifico text-center text-primary mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          Experience Paradise
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-8 text-center card-shadow-lg hover:card-shadow-lg transition-all hover:scale-105"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <div className="text-6xl mb-4">{item.icon}</div>
              <h3 className="text-2xl font-pacifico text-primary mb-4">{item.title}</h3>
              <p className="text-foreground/70 font-poppins">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
