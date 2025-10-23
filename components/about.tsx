"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white via-orange-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Image */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative h-96 rounded-2xl overflow-hidden card-shadow-lg">
              <img
                src="/banner.webp"
                alt="Paradise Beach Bar Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <motion.div
              className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
            />
          </motion.div>

          {/* Content */}
          <motion.div variants={containerVariants} className="space-y-6">
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-pacifico text-primary">
              About Paradise
            </motion.h2>

            <motion.p variants={itemVariants} className="text-lg text-foreground/80 font-poppins leading-relaxed">
              Welcome to Paradise - My An Sunrise Cinema Bar Lounge, Danang's premier destination for luxury dining and
              entertainment. Nestled along the pristine coastline, we offer an unforgettable experience combining
              exquisite cuisine, craft cocktails, and world-class entertainment.
            </motion.p>

            <motion.p variants={itemVariants} className="text-lg text-foreground/80 font-poppins leading-relaxed">
              Our carefully curated menu features Vietnamese specialties, international favorites, and signature dishes
              crafted by our award-winning chefs. Whether you're enjoying breakfast, lunch, dinner, or late-night
              cocktails, every moment at Paradise is designed to be extraordinary.
            </motion.p>

            <motion.div variants={itemVariants} className="flex gap-8 pt-4">
              <div className="bg-white rounded-xl p-4 card-shadow">
                <p className="text-3xl font-pacifico text-primary">270</p>
                <p className="text-foreground/60 font-poppins text-sm">Vo Nguyen Giap St</p>
              </div>
              <div className="bg-white rounded-xl p-4 card-shadow">
                <p className="text-3xl font-pacifico text-primary">08:00</p>
                <p className="text-foreground/60 font-poppins text-sm">Open Daily</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
