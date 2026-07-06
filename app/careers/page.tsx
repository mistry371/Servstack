'use client'

import { motion } from 'framer-motion'
import { FaRocket, FaUsers, FaGraduationCap, FaHeart, FaLaptop, FaBriefcase, FaCheckCircle } from 'react-icons/fa'

export default function Careers() {
  const benefits = [
    { icon: FaRocket, title: 'Career Growth', description: 'Continuous learning and advancement opportunities' },
    { icon: FaUsers, title: 'Great Team', description: 'Work with talented professionals' },
    { icon: FaGraduationCap, title: 'Training', description: 'Industry certifications and skill development' },
    { icon: FaHeart, title: 'Work-Life Balance', description: 'Flexible schedules and remote options' },
    { icon: FaLaptop, title: 'Latest Tech', description: 'Work with cutting-edge technology' },
    { icon: FaBriefcase, title: 'Competitive Pay', description: 'Industry-leading compensation packages' },
  ]

  const positions = [
    {
      title: 'Senior Network Engineer',
      department: 'Infrastructure',
      location: 'Surat / Remote',
      type: 'Full-time',
      description: 'Design and implement enterprise network solutions',
    },
    {
      title: 'Security Systems Specialist',
      department: 'Security',
      location: 'Surat',
      type: 'Full-time',
      description: 'Deploy and maintain security infrastructure',
    },
    {
      title: 'Server Administrator',
      department: 'Infrastructure',
      location: 'Remote',
      type: 'Full-time',
      description: 'Manage enterprise server environments',
    },
    {
      title: 'Technical Support Engineer',
      department: 'Support',
      location: 'Surat / Remote',
      type: 'Full-time',
      description: 'Provide technical support to enterprise clients',
    },
  ]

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
              <span className="text-primary font-semibold text-sm">Careers</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900">
              Join Our <span className="text-gradient">Team</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Build your career with a leader in IT infrastructure
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-24"
          >
            <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
              Why Work With Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="professional-card p-8 text-center"
                >
                  <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <benefit.icon className="text-4xl text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-12 text-center text-gray-900">
              Open Positions
            </h2>
            <div className="space-y-6">
              {positions.map((position, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="professional-card p-8"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-2xl font-bold mb-2 text-gray-900">
                        {position.title}
                      </h3>
                      <p className="text-gray-600 mb-2">{position.description}</p>
                      <div className="flex flex-wrap gap-3">
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm border border-primary/30">
                          {position.department}
                        </span>
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm border border-blue-200">
                          {position.location}
                        </span>
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm border border-gray-200">
                          {position.type}
                        </span>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-primary"
                    >
                      Apply Now
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
