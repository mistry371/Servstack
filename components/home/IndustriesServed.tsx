'use client'

import { motion } from 'framer-motion'
import { FaBuilding, FaHospital, FaUniversity, FaLandmark, FaIndustry, FaStore, FaCity, FaPlane, FaCheckCircle } from 'react-icons/fa'

const industries = [
  { 
    name: 'Corporate Offices', 
    icon: FaBuilding,
    description: 'Enterprise networks for seamless business operations',
    projects: '150+',
  },
  { 
    name: 'Healthcare', 
    icon: FaHospital,
    description: 'HIPAA-compliant IT infrastructure for hospitals',
    projects: '80+',
  },
  { 
    name: 'Education', 
    icon: FaUniversity,
    description: 'Campus-wide networks for schools and universities',
    projects: '120+',
  },
  { 
    name: 'Government', 
    icon: FaLandmark,
    description: 'Secure infrastructure for public sector',
    projects: '60+',
  },
  { 
    name: 'Manufacturing', 
    icon: FaIndustry,
    description: 'Industrial networks with IoT integration',
    projects: '90+',
  },
  { 
    name: 'Retail', 
    icon: FaStore,
    description: 'POS and inventory management systems',
    projects: '100+',
  },
  { 
    name: 'Smart Buildings', 
    icon: FaCity,
    description: 'Integrated building management systems',
    projects: '70+',
  },
  { 
    name: 'Transportation', 
    icon: FaPlane,
    description: 'Critical infrastructure for airports and stations',
    projects: '40+',
  },
]

const IndustriesServed = () => {
  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <FaCheckCircle className="text-primary text-lg" />
            <span className="text-primary font-semibold text-sm">Industries We Serve</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Trusted Across Multiple Sectors
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Specialized IT infrastructure solutions tailored to meet industry-specific requirements and compliance standards
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="professional-card p-6 text-center group"
            >
              <div className="w-20 h-20 bg-gradient-primary rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <industry.icon className="text-4xl text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-gray-900">
                {industry.name}
              </h3>
              <p className="text-sm text-gray-600 mb-3">
                {industry.description}
              </p>
              <div className="inline-block px-3 py-1 bg-primary/10 rounded-full">
                <span className="text-primary font-semibold text-sm">{industry.projects} Projects</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default IndustriesServed
