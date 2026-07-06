'use client'

import { motion } from 'framer-motion'
import { FaRocket, FaEye, FaAward, FaHandshake, FaCheckCircle, FaUsers, FaGlobe, FaLightbulb, FaEnvelope, FaShieldAlt, FaStar, FaTrophy, FaHeart } from 'react-icons/fa'

export default function About() {
  const timeline = [
    { year: '2016', event: 'Company Founded', description: 'ServStacks Technologies established by Kushant Patel', icon: FaRocket },
    { year: '2017', event: 'First Major Project', description: 'Deployed enterprise network for 500+ users', icon: FaAward },
    { year: '2018', event: '50+ Enterprise Clients', description: 'Expanded client base across Gujarat', icon: FaUsers },
    { year: '2020', event: 'Regional Expansion', description: 'Opened offices in multiple cities', icon: FaGlobe },
    { year: '2022', event: '300+ Projects Completed', description: 'Milestone achievement in project delivery', icon: FaTrophy },
    { year: '2023', event: 'Industry Recognition', description: 'Awarded Best IT Infrastructure Provider', icon: FaStar },
    { year: '2024', event: '500+ Active Deployments', description: 'Leading IT infrastructure partner in India', icon: FaCheckCircle },
  ]

  const values = [
    {
      icon: FaRocket,
      title: 'Innovation',
      description: 'Pioneering cutting-edge IT infrastructure solutions that drive business transformation',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaEye,
      title: 'Vision',
      description: 'Leading the future of enterprise technology with forward-thinking strategies',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaAward,
      title: 'Excellence',
      description: 'Delivering premium quality in every project with attention to detail',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaHandshake,
      title: 'Partnership',
      description: 'Building lasting relationships based on trust and mutual success',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Reliability',
      description: '99.9% uptime guarantee with 24/7 monitoring and support',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaHeart,
      title: 'Customer First',
      description: 'Your success is our priority, always going the extra mile',
      color: 'from-pink-500 to-pink-600',
    },
  ]

  const achievements = [
    { icon: FaTrophy, number: '500+', label: 'Projects Delivered' },
    { icon: FaUsers, number: '300+', label: 'Happy Clients' },
    { icon: FaStar, number: '98%', label: 'Satisfaction Rate' },
    { icon: FaAward, number: '15+', label: 'Industry Awards' },
  ]

  const team = [
    {
      name: 'Kushant Patel',
      role: 'Founder & Director',
      initials: 'KP',
      bio: 'With over 15 years of experience in IT infrastructure and enterprise solutions, Kushant founded ServStacks Technologies in 2016 with a vision to transform how businesses approach their technology infrastructure.',
      expertise: ['Network Architecture', 'Security Systems', 'Data Center Management', 'Cloud Infrastructure'],
      email: 'kushant@servstacks.com',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-white to-secondary/10 relative overflow-hidden">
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
              <span className="text-primary font-semibold text-sm">About ServStacks</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900">
              Engineering Reliable
              <br />
              <span className="text-gradient">Technology Infrastructure</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Since 2016, ServStacks Technologies has been a trusted leader in enterprise IT infrastructure,
              delivering innovative solutions that power modern businesses across India.
            </p>
          </motion.div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="professional-card p-6 text-center"
              >
                <achievement.icon className="text-4xl text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-1">{achievement.number}</div>
                <p className="text-sm text-gray-600">{achievement.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Mission & Vision - Side by Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="professional-card p-10"
            >
              <div className="w-24 h-24 bg-gradient-primary rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                <FaRocket className="text-5xl text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                To empower organizations with world-class IT infrastructure solutions that drive
                innovation, enhance security, and enable seamless operations in the digital age.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We are committed to delivering excellence through cutting-edge technology, expert guidance, and
                unwavering 24/7 support for all our clients.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="professional-card p-10"
            >
              <div className="w-24 h-24 bg-gradient-secondary rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                <FaEye className="text-5xl text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Our Vision</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-4">
                To be the most trusted technology partner in India, recognized for excellence in
                delivering transformative IT infrastructure that shapes the future of business.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                We envision a world where every organization has access to enterprise-grade technology solutions
                that drive growth and innovation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
              <FaUsers className="text-primary text-lg" />
              <span className="text-primary font-semibold text-sm">Leadership</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Meet Our Founder
            </h2>
          </motion.div>

          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-5xl mx-auto"
            >
              <div className="professional-card p-10 md:p-12">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
                  {/* Profile Image */}
                  <div className="flex-shrink-0">
                    <div className="w-56 h-56 bg-gradient-primary rounded-3xl flex items-center justify-center text-white text-7xl font-bold shadow-2xl relative overflow-hidden group">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="relative z-10">{member.initials}</span>
                    </div>
                  </div>

                  {/* Profile Content */}
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-4xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    <p className="text-2xl text-primary font-semibold mb-6">{member.role}</p>
                    
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                      {member.bio}
                    </p>
                    
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                      Under his leadership, ServStacks has grown from a startup to a trusted partner for 500+ 
                      enterprises across India, delivering cutting-edge IT infrastructure solutions that drive 
                      business success.
                    </p>

                    {/* Expertise Tags */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">Areas of Expertise:</h4>
                      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                        {member.expertise.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Contact */}
                    <div className="flex justify-center md:justify-start space-x-4">
                      <a
                        href={`mailto:${member.email}`}
                        className="flex items-center space-x-2 px-6 py-3 bg-gradient-primary text-white rounded-lg hover:shadow-lg transition-shadow"
                      >
                        <FaEnvelope className="text-lg" />
                        <span>Contact</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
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
              <span className="text-primary font-semibold text-sm">Our Journey</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Growth Timeline
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From a startup in 2016 to a leading IT infrastructure provider
            </p>
          </motion.div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary transform -translate-x-1/2" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <div className="professional-card p-6 inline-block">
                      <div className="flex items-center space-x-4 mb-3">
                        <div className={`w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center ${index % 2 === 0 ? 'order-last' : ''}`}>
                          <item.icon className="text-2xl text-white" />
                        </div>
                        <h3 className="text-3xl font-bold text-primary">{item.year}</h3>
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{item.event}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="hidden md:block relative z-10">
                    <div className="w-6 h-6 bg-primary rounded-full border-4 border-white shadow-lg" />
                  </div>

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
              <FaHeart className="text-primary text-lg" />
              <span className="text-primary font-semibold text-sm">Our Values</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              What Drives Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="professional-card p-8 text-center"
              >
                <div className={`w-24 h-24 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl`}>
                  <value.icon className="text-5xl text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
