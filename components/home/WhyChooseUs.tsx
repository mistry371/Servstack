'use client'

import { motion } from 'framer-motion'
import { FaAward, FaClock, FaUsers, FaShieldAlt, FaChartLine, FaHeadset, FaCheckCircle } from 'react-icons/fa'

const features = [
  {
    icon: FaAward,
    title: '15+ Years of Excellence',
    description: 'Proven track record of delivering enterprise-grade IT solutions across multiple industries.',
  },
  {
    icon: FaClock,
    title: '24/7 Support',
    description: 'Round-the-clock technical support and emergency services to keep your business running.',
  },
  {
    icon: FaUsers,
    title: 'Expert Team',
    description: 'Certified engineers and technicians with extensive experience in enterprise IT infrastructure.',
  },
  {
    icon: FaShieldAlt,
    title: '99.9% Uptime SLA',
    description: 'Industry-leading service level agreements ensuring maximum availability and reliability.',
  },
  {
    icon: FaChartLine,
    title: 'Scalable Solutions',
    description: 'Infrastructure designed to grow with your business, from startups to large enterprises.',
  },
  {
    icon: FaHeadset,
    title: 'Dedicated Account Manager',
    description: 'Personal point of contact for all your IT infrastructure needs and concerns.',
  },
]

const WhyChooseUs = () => {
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
            <span className="text-primary font-semibold text-sm">Why Choose Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Your Trusted IT Infrastructure Partner
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine technical expertise, industry experience, and customer-first approach to deliver exceptional results
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="professional-card p-8 text-center"
            >
              <div className="w-24 h-24 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                <feature.icon className="text-5xl text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
