'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaShieldAlt, FaCheckCircle, FaArrowRight, FaCamera, FaLock, FaBell } from 'react-icons/fa'

export default function SecuritySystems() {
  const features = [
    'Access Control Systems',
    'Intrusion Detection',
    'Perimeter Security',
    'Biometric Authentication',
    'Visitor Management',
    'Integration with CCTV',
  ]

  const benefits = [
    'Enhanced facility security',
    'Real-time threat detection',
    'Automated access management',
    'Compliance with security standards',
    'Reduced security incidents',
    'Centralized monitoring',
  ]

  return (
    <div className="pt-20">
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-red-50 rounded-full mb-6">
                <FaShieldAlt className="text-red-600 text-lg" />
                <span className="text-red-600 font-semibold text-sm">Security Solutions</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
                Security Systems Infrastructure
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Comprehensive security solutions including access control, intrusion detection, and perimeter security to protect your facilities and assets.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary"
                  >
                    Request Consultation
                  </motion.button>
                </Link>
                <Link href="/portfolio">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-secondary"
                  >
                    View Projects
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="professional-card p-4">
                <img
                  src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&h=600&fit=crop"
                  alt="Security Systems"
                  className="w-full h-auto rounded-lg"
                />
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="professional-card p-8"
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Key Features</h2>
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <FaCheckCircle className="text-primary text-xl flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="professional-card p-8"
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Benefits</h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <FaCheckCircle className="text-primary text-xl flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
