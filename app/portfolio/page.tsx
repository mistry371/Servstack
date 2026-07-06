'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All')

  const categories = ['All', 'Networking', 'Security', 'Servers', 'WiFi', 'Infrastructure']

  const projects = [
    {
      title: 'Global Bank Network Upgrade',
      category: 'Networking',
      client: 'Financial Services',
      description: 'Complete network infrastructure overhaul for 200+ branches',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      technologies: ['Cisco', 'Fortinet', 'SD-WAN'],
    },
    {
      title: 'Hospital Security System',
      category: 'Security',
      client: 'Healthcare',
      description: 'Integrated IP CCTV and access control for 500-bed hospital',
      image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=800',
      technologies: ['Hikvision', 'Access Control', 'Video Analytics'],
    },
    {
      title: 'University Campus WiFi',
      category: 'WiFi',
      client: 'Education',
      description: 'High-density wireless network for 10,000+ concurrent users',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800',
      technologies: ['Aruba', 'WiFi 6', 'Cloud Management'],
    },
    {
      title: 'Data Center Deployment',
      category: 'Infrastructure',
      client: 'Technology',
      description: 'Tier III data center with redundant power and cooling',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
      technologies: ['Dell EMC', 'VMware', 'NetApp'],
    },
    {
      title: 'Manufacturing Plant Network',
      category: 'Networking',
      client: 'Manufacturing',
      description: 'Industrial network with IoT integration for smart factory',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
      technologies: ['Industrial Ethernet', 'IoT Gateway', 'SCADA'],
    },
    {
      title: 'Corporate Server Infrastructure',
      category: 'Servers',
      client: 'Corporate',
      description: 'Enterprise server deployment with high availability',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
      technologies: ['HPE', 'VMware vSphere', 'Veeam Backup'],
    },
  ]

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  return (
    <div className="pt-20">
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, #7AC943 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <FaCheckCircle className="text-primary text-lg" />
              <span className="text-primary font-semibold text-sm">Our Work</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900">
              Our <span className="text-gradient">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Showcasing excellence in IT infrastructure deployments worldwide
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeFilter === category
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="professional-card overflow-hidden group cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute top-4 right-4 px-4 py-2 bg-primary text-white font-semibold rounded-lg text-sm shadow-lg">
                    {project.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">
                    {project.title}
                  </h3>
                  <p className="text-primary mb-3 font-semibold">{project.client}</p>
                  <p className="text-gray-600 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm border border-gray-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
