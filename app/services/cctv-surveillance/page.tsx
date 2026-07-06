'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaCamera, FaCheckCircle } from 'react-icons/fa'

export default function CCTVSurveillance() {
  return (
    <div className="pt-20">
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-50 rounded-full mb-6">
                <FaCamera className="text-purple-600 text-lg" />
                <span className="text-purple-600 font-semibold text-sm">CCTV Solutions</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
                IP & Analog CCTV Camera Systems
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                High-definition IP and analog CCTV systems with intelligent video analytics, 24/7 monitoring, and cloud storage capabilities.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn-primary">
                    Request Consultation
                  </motion.button>
                </Link>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="professional-card p-4">
              <img src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=800&h=600&fit=crop" alt="CCTV" className="w-full h-auto rounded-lg" />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
