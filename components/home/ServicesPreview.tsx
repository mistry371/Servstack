'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaNetworkWired, FaShieldAlt, FaServer, FaWifi, FaCamera, FaTools, FaDatabase, FaLock, FaArrowRight, FaCheckCircle } from 'react-icons/fa'

const services = [
  {
    icon: FaNetworkWired,
    title: 'Network Infrastructure',
    description: 'Enterprise-grade networking solutions with high-performance switches, routers, and SD-WAN technology.',
    link: '/services/network-infrastructure',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: FaShieldAlt,
    title: 'Security Systems',
    description: 'Comprehensive security infrastructure including access control, intrusion detection, and surveillance.',
    link: '/services',
    color: 'from-red-500 to-red-600',
  },
  {
    icon: FaCamera,
    title: 'CCTV Surveillance',
    description: 'IP and analog CCTV systems with intelligent video analytics and 24/7 monitoring capabilities.',
    link: '/services',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: FaServer,
    title: 'Server Solutions',
    description: 'Robust server infrastructure with virtualization, clustering, and high-availability configurations.',
    link: '/services',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: FaDatabase,
    title: 'Data Storage',
    description: 'Scalable storage solutions including SAN, NAS, and cloud-integrated storage systems.',
    link: '/services',
    color: 'from-yellow-500 to-yellow-600',
  },
  {
    icon: FaWifi,
    title: 'WiFi Solutions',
    description: 'High-density wireless networks supporting thousands of concurrent users with seamless roaming.',
    link: '/services',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    icon: FaLock,
    title: 'Data Security',
    description: 'Advanced data protection with encryption, DLP systems, and comprehensive security policies.',
    link: '/services',
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: FaTools,
    title: 'IT Support',
    description: '24/7 technical support and maintenance services ensuring optimal performance of all systems.',
    link: '/services',
    color: 'from-orange-500 to-orange-600',
  },
]

const ServicesPreview = () => {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <FaCheckCircle className="text-primary text-lg" />
            <span className="text-primary font-semibold text-sm">Our Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Comprehensive IT Infrastructure Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From network design to 24/7 support, we provide end-to-end IT infrastructure services tailored to your business needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={service.link}>
                <div className="professional-card p-8 h-full group cursor-pointer">
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="text-3xl text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Learn More Link */}
                  <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                    <span>Learn More</span>
                    <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link href="/services">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg"
            >
              View All Services
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default ServicesPreview
