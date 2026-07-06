'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaArrowRight, FaNetworkWired, FaShieldAlt, FaWifi, FaCheckCircle, FaCheck } from 'react-icons/fa'

const projects = [
  {
    title: 'Enterprise Network Transformation',
    client: 'Fortune 500 Financial Institution',
    description: 'Complete network infrastructure upgrade across 200+ branches with SD-WAN implementation',
    icon: FaNetworkWired,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    category: 'Networking',
    results: ['40% Cost Reduction', '99.9% Uptime', '3x Performance Boost'],
  },
  {
    title: 'Hospital Security & Surveillance',
    client: '500-Bed Multi-Specialty Hospital',
    description: 'IP CCTV system with 200+ cameras and integrated access control for comprehensive security',
    icon: FaShieldAlt,
    image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=800&h=600&fit=crop',
    category: 'Security',
    results: ['200+ Cameras', 'HIPAA Compliant', '24/7 Monitoring'],
  },
  {
    title: 'Campus WiFi Deployment',
    client: 'Leading University',
    description: 'High-density wireless network supporting 10,000+ concurrent users across 50-acre campus',
    icon: FaWifi,
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop',
    category: 'WiFi',
    results: ['10,000+ Users', 'WiFi 6 Technology', 'Seamless Roaming'],
  },
]

const FeaturedProjects = () => {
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
            <span className="text-primary font-semibold text-sm">Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real-world examples of how we've helped businesses transform their IT infrastructure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="professional-card overflow-hidden group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="px-4 py-2 bg-white text-primary font-semibold rounded-lg text-sm shadow-lg">
                    {project.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                    <project.icon className="text-primary text-2xl" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm text-primary font-semibold mb-2">{project.client}</p>
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="space-y-2 mb-4">
                  {project.results.map((result, idx) => (
                    <div key={idx} className="flex items-center text-sm">
                      <FaCheck className="text-primary mr-2 flex-shrink-0" />
                      <span className="text-gray-700">{result}</span>
                    </div>
                  ))}
                </div>
                <Link href="/portfolio" className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                  <span>View Case Study</span>
                  <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/portfolio">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary text-lg"
            >
              View All Projects
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProjects
