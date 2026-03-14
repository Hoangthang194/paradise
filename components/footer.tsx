"use client"

import { motion } from "framer-motion"
interface Props {
  data: { id: number; phone_number: string; address: string } | null
}

export default function Footer({ data }: Props) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-secondary to-accent text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid md:grid-cols-4 gap-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
                <span className="text-lg font-pacifico text-white">P</span>
              </div>
              <div>
                <h3 className="text-xl font-pacifico font-bold">Paradise</h3>
                <p className="text-xs font-poppins text-white/80">My An Sunrise</p>
              </div>
            </div>
            <p className="text-white/80 font-poppins text-sm">Premium dining and entertainment experience in Danang</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-pacifico font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-poppins text-white/80 text-sm">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/menu" className="hover:text-white transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-pacifico font-bold mb-4">Contact</h4>
            <ul className="space-y-2 font-poppins text-white/80 text-sm">
              <li>270 Võ Nguyên Giáp, Bắc Mỹ Phú, Ngũ Hành Sơn, Đà Nẵng 550000</li>
              <li>0946 188 848</li>
              <li>hoangtran.tw.2963@gmail.com</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-pacifico font-bold mb-4">Hours</h4>
            <ul className="space-y-2 font-poppins text-white/80 text-sm">
              <li>Monday - Sunday</li>
              <li>08:00 AM - 02:00 AM</li>
              <li className="pt-2 text-white">Open Daily</li>
            </ul>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-white/20 my-8" />

        {/* Bottom */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center text-white/60 font-poppins text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p>&copy; {currentYear} Paradise Beach Bar & Cinema Danang. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="/sitemap" className="hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
