'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaArrowRight } from 'react-icons/fa'
import BookCallModal from '../BookCallModal'

const CTASection = () => {
  const [isBookCallOpen, setIsBookCallOpen] = useState(false)

  return (
    <>
      <section className="cta-section relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Transform Your IT Infrastructure?
              </h2>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Let's discuss how ServStacks can help you build a robust, scalable, and secure IT infrastructure that drives business growth.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <FaPhone className="text-2xl" />
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Call Us Now</p>
                    <a href="tel:+918155923333" className="text-xl font-bold hover:opacity-80 transition-opacity">
                      +91 81559 23333
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <FaEnvelope className="text-2xl" />
                  </div>
                  <div>
                    <p className="text-sm opacity-80">Email Us</p>
                    <a href="mailto:info@servstacks.com" className="text-xl font-bold hover:opacity-80 transition-opacity">
                      info@servstacks.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsBookCallOpen(true)}
                  className="bg-white text-secondary px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
                >
                  <FaPhone />
                  <span>Book Free Consultation</span>
                </motion.button>
                <motion.a
                  href="/contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-secondary transition-all flex items-center justify-center space-x-2"
                >
                  <span>Contact Us</span>
                  <FaArrowRight />
                </motion.a>
              </div>
            </motion.div>

            {/* Right Content - Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { number: '500+', label: 'Projects Delivered' },
                { number: '99.9%', label: 'Uptime Guarantee' },
                { number: '24/7', label: 'Support Available' },
                { number: '15+', label: 'Years Experience' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl text-center border border-white/20"
                >
                  <div className="text-5xl font-bold mb-2">{stat.number}</div>
                  <p className="opacity-90">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <BookCallModal isOpen={isBookCallOpen} onClose={() => setIsBookCallOpen(false)} />
    </>
  )
}

export default CTASection
