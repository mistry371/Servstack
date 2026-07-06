'use client'

import { motion } from 'framer-motion'
import { FaClipboardList, FaLightbulb, FaCogs, FaRocket, FaCheckCircle } from 'react-icons/fa'

const steps = [
  {
    icon: FaClipboardList,
    title: 'Consultation',
    description: 'We analyze your requirements and infrastructure needs',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: FaLightbulb,
    title: 'Planning',
    description: 'Custom solution design tailored to your business',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: FaCogs,
    title: 'Implementation',
    description: 'Expert deployment with minimal disruption',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: FaRocket,
    title: 'Launch',
    description: 'Thorough testing and smooth go-live process',
    color: 'from-green-500 to-green-600',
  },
]

const ProcessSection = () => {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <FaCheckCircle className="text-primary text-lg" />
            <span className="text-primary font-semibold text-sm">Our Process</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            How We Work
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A proven methodology that ensures successful project delivery every time
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 via-orange-500 to-green-500 transform -translate-y-1/2 opacity-20" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                <div className="professional-card p-8 text-center h-full">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-white border-4 border-primary rounded-full flex items-center justify-center font-bold text-primary shadow-lg">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className={`w-24 h-24 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 mt-4 shadow-xl`}>
                    <step.icon className="text-5xl text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProcessSection
