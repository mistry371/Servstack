'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { FaArrowRight, FaCheckCircle, FaAward, FaClock, FaUsers, FaPlay, FaShieldAlt } from 'react-icons/fa'
import BookCallModal from '../BookCallModal'

const HeroSection = () => {
  const [isBookCallOpen, setIsBookCallOpen] = useState(false)

  const features = [
    { icon: FaClock, text: '24/7 Expert Support' },
    { icon: FaShieldAlt, text: '99.9% Uptime SLA' },
    { icon: FaCheckCircle, text: 'Scalable Solutions' },
    { icon: FaUsers, text: 'Dedicated Team' }
  ]

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-primary/5 to-secondary/10 pt-32 pb-20">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle, #7AC943 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
            animate={{
              backgroundPosition: ['0px 0px', '50px 50px'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"
          animate={{
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl"
          animate={{
            y: [0, -30, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 px-5 py-3 bg-white rounded-full mb-6 shadow-lg"
              >
                <FaAward className="text-primary text-xl" />
                <span className="text-gray-900 font-semibold">Trusted by 500+ Enterprises</span>
              </motion.div>

              {/* Main Heading */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900 leading-tight">
                Powering Your Business with
                <span className="text-gradient block mt-2">Next-Gen IT Infrastructure</span>
              </h1>

              {/* Description */}
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Enterprise-grade networking, security systems, and IT solutions designed to scale with your business. Experience 99.9% uptime and 24/7 expert support.
              </p>

              {/* Feature Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="text-white text-lg" />
                    </div>
                    <span className="text-gray-700 font-medium text-sm">{feature.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsBookCallOpen(true)}
                  className="btn-primary flex items-center justify-center space-x-2 text-lg group"
                >
                  <span>Book Free Consultation</span>
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <Link href="/services">
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-secondary flex items-center justify-center space-x-2 text-lg group"
                  >
                    <FaPlay className="text-sm" />
                    <span>Explore Services</span>
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            {/* Right Content - Image & Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              {/* Main Image Card */}
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="professional-card p-4 relative z-10 overflow-hidden"
                >
                  <img
                    src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop"
                    alt="IT Infrastructure Solutions"
                    className="w-full h-auto rounded-lg"
                  />
                  
                  {/* Overlay Badge */}
                  <div className="absolute top-8 left-8 bg-white/95 backdrop-blur-sm px-6 py-4 rounded-xl shadow-xl">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <FaCheckCircle className="text-white text-2xl" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900">500+</p>
                        <p className="text-sm text-gray-600">Projects Done</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Stats Cards */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  whileHover={{ scale: 1.05 }}
                  className="absolute -bottom-6 -left-6 bg-gradient-primary text-white p-6 rounded-xl shadow-2xl z-20"
                >
                  <div className="flex items-center space-x-3">
                    <FaShieldAlt className="text-4xl" />
                    <div>
                      <p className="text-3xl font-bold">99.9%</p>
                      <p className="text-sm opacity-90">Uptime SLA</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  whileHover={{ scale: 1.05 }}
                  className="absolute -top-6 -right-6 bg-white p-6 rounded-xl shadow-2xl border border-gray-100 z-20"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-secondary rounded-lg flex items-center justify-center">
                      <FaClock className="text-white text-2xl" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-900">24/7</p>
                      <p className="text-sm text-gray-600">Support</p>
                    </div>
                  </div>
                </motion.div>

                {/* Background Decoration */}
                <div className="absolute -top-8 -right-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
                <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -z-10" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <motion.div
              className="w-1.5 h-3 bg-primary rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      <BookCallModal isOpen={isBookCallOpen} onClose={() => setIsBookCallOpen(false)} />
    </>
  )
}

export default HeroSection
