'use client'

import { motion } from 'framer-motion'
import { FaNetworkWired, FaShieldAlt, FaServer, FaDatabase, FaCloud, FaHeadset, FaCheckCircle } from 'react-icons/fa'

const expertise = [
  { name: 'Networking', icon: FaNetworkWired, level: 95, color: 'from-blue-500 to-blue-600' },
  { name: 'Security', icon: FaShieldAlt, level: 92, color: 'from-red-500 to-red-600' },
  { name: 'Infrastructure', icon: FaServer, level: 98, color: 'from-green-500 to-green-600' },
  { name: 'Enterprise Servers', icon: FaDatabase, level: 90, color: 'from-purple-500 to-purple-600' },
  { name: 'Data Storage', icon: FaDatabase, level: 94, color: 'from-orange-500 to-orange-600' },
  { name: 'Cloud Infrastructure', icon: FaCloud, level: 88, color: 'from-indigo-500 to-indigo-600' },
]

const TechnologyExpertise = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <FaCheckCircle className="text-primary text-lg" />
            <span className="text-primary font-semibold text-sm">Our Expertise</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Technology Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Decades of experience in enterprise IT infrastructure and solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertise.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="professional-card p-8"
            >
              <div className="flex items-center mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${tech.color} rounded-xl flex items-center justify-center mr-4 shadow-lg`}>
                  <tech.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  {tech.name}
                </h3>
              </div>
              
              {/* Progress Bar */}
              <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-3">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${tech.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                  className={`absolute top-0 left-0 h-full bg-gradient-to-r ${tech.color}`}
                />
              </div>
              <p className="text-right text-gray-900 font-bold text-lg">{tech.level}%</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechnologyExpertise
