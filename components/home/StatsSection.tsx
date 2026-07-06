'use client'

import { motion } from 'framer-motion'
import { FaProjectDiagram, FaUsers, FaAward, FaSmile } from 'react-icons/fa'
import { useEffect, useState } from 'react'

const stats = [
  { icon: FaProjectDiagram, value: 500, suffix: '+', label: 'Projects Completed', color: 'from-blue-500 to-blue-600' },
  { icon: FaUsers, value: 300, suffix: '+', label: 'Happy Clients', color: 'from-green-500 to-green-600' },
  { icon: FaAward, value: 15, suffix: '+', label: 'Years Experience', color: 'from-purple-500 to-purple-600' },
  { icon: FaSmile, value: 98, suffix: '%', label: 'Client Satisfaction', color: 'from-orange-500 to-orange-600' },
]

const StatsSection = () => {
  const [counters, setCounters] = useState(stats.map(() => 0))
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (!hasAnimated) return

    const intervals = stats.map((stat, index) => {
      const increment = stat.value / 50
      return setInterval(() => {
        setCounters(prev => {
          const newCounters = [...prev]
          if (newCounters[index] < stat.value) {
            newCounters[index] = Math.min(newCounters[index] + increment, stat.value)
          }
          return newCounters
        })
      }, 30)
    })

    return () => intervals.forEach(clearInterval)
  }, [hasAnimated])

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-white to-secondary/5 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #7AC943 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onViewportEnter={() => setHasAnimated(true)}
              className="professional-card p-8 text-center group hover:scale-105 transition-transform duration-300"
            >
              <div className={`w-20 h-20 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-shadow`}>
                <stat.icon className="text-4xl text-white" />
              </div>
              <div className="text-5xl font-bold text-gray-900 mb-2">
                {Math.floor(counters[index])}{stat.suffix}
              </div>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
