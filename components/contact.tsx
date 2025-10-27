"use client"
import { motion } from "framer-motion"
import { data } from "framer-motion/client"
import { useInView } from "react-intersection-observer"
interface Props {
  data: { id: number; phone_number: string; address: string } | null
}
export default function Contact({ data }: Props) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="contact" className="bg-background">
      <motion.div
        ref={ref}
        className="w-full h-96 md:h-[500px] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3835.8520071393057!2d108.20220!3d16.05440!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x314219c792e1c163%3A0x1234567890ab!2s270%20Vo%20Nguyen%20Giap%2C%20Danang!5e0!3m2!1sen!2s!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </motion.div>

      <div className="py-20 px-4 bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {/* Location */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 card-shadow-lg hover:card-shadow-lg transition-all"
            >
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="font-pacifico font-bold text-foreground text-lg mb-2">Location</h3>
              <p className="text-foreground/60 font-poppins">{data?.address}</p>
            </motion.div>

            {/* Phone */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 card-shadow-lg hover:card-shadow-lg transition-all"
            >
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <h3 className="font-pacifico font-bold text-foreground text-lg mb-2">Phone</h3>
              <p className="text-foreground/60 font-poppins">{data?.phone_number}</p>
            </motion.div>

            {/* Hours */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 card-shadow-lg hover:card-shadow-lg transition-all"
            >
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="font-pacifico font-bold text-foreground text-lg mb-2">Hours</h3>
              <p className="text-foreground/60 font-poppins">Open from 08:00 AM until late</p>
            </motion.div>
          </motion.div>

          {/* Booking Buttons */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col md:flex-row gap-6 mt-12 justify-center"
          >
            <motion.a
              href={`tel:${data?.phone_number}`}
              className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-pacifico font-semibold hover:bg-primary/90 transition-all text-center card-shadow-lg glow-primary"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Call to Book: {data?.phone_number}
            </motion.a>
            <motion.a
              href="https://www.google.com/maps/search/Paradise+Beach+Bar+Cinema+Danang/@16.0544,108.2022,15z"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-pacifico font-semibold hover:bg-secondary/90 transition-all text-center card-shadow-lg"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Directions
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
