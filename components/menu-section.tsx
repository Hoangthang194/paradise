"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import MenuCard from "./menu-card"

export default function MenuSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  const menus = [
    {
      id: "breakfast",
      title: "Breakfast",
      subtitle: "Paradise Breakfast",
      description:
        "Start your day with our signature breakfast featuring fresh ingredients and traditional Vietnamese flavors.",
      image: "/menu2.jpg",
      items: ["Paradise Breakfast", "Spaghetti Bolognese", "Mushroom Pasta", "Bacon Creamy Pasta"],
      color: "from-orange-400 to-yellow-300",
    },
    {
      id: "lunch",
      title: "Lunch",
      subtitle: "Fresh & Delicious",
      description: "Midday dining with our selection of fresh pasta, seafood, and Vietnamese specialties.",
      image: "/menu4.jpg",
      items: ["Spaghetti Bolognese", "Mushroom Pasta", "Basil Pesto Seafood Pasta", "Bacon Creamy Pasta"],
      color: "from-teal-400 to-green-400",
    },
    {
      id: "dinner",
      title: "Dinner",
      subtitle: "Premium Selection",
      description:
        "Evening elegance with our finest dishes including grilled meats, fresh seafood, and signature creations.",
      image: "/menu1.jpg",
      items: ["Paradise Fries", "Paradise Aubergine", "Fish and Chip", "Crispy Prawn"],
      color: "from-orange-500 to-red-400",
    },
    {
      id: "drinks",
      title: "Drinks",
      subtitle: "Craft Cocktails & More",
      description:
        "Signature cocktails, premium beers, fresh juices, and specialty beverages crafted by our expert mixologists.",
      image: "/menu3.jpg",
      items: ["Signature Cocktails", "Fresh Draft Beer", "Premium Spirits", "Fresh Juices"],
      color: "from-blue-400 to-teal-400",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  return (
    <section id="menu" className="py-20 px-4 bg-gradient-to-b from-white to-orange-50 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-pacifico text-primary mb-4">Our Menu</h2>
          <p className="text-xl text-foreground/60 font-poppins max-w-2xl mx-auto">
            Explore our diverse selection of breakfast, lunch, dinner, and premium beverages
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8 w-full"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {menus.map((menu) => (
            <MenuCard key={menu.id} menu={menu} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
