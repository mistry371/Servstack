'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaNetworkWired, FaWifi, FaShieldAlt, FaCamera, FaServer, FaDatabase, FaLock, FaSitemap, FaBroadcastTower, FaBell, FaBullhorn, FaTools, FaLaptop, FaCheckCircle } from 'react-icons/fa'

export default function Services() {
  const services = [
    {
      icon: FaNetworkWired,
      title: 'Network Infrastructure Solutions',
      slug: 'network-infrastructure',
      description: 'Enterprise-grade networking architecture with high-performance switches, routers, and network management systems.',
      features: ['LAN/WAN Setup', 'Network Design', 'Load Balancing', 'Network Monitoring'],
      industries: ['Corporate', 'Healthcare', 'Education'],
    },
    {
      icon: FaWifi,
      title: 'Rental Wi-Fi Services',
      slug: 'wifi-solutions',
      description: 'Flexible wireless connectivity solutions for events, temporary offices, and short-term deployments.',
      features: ['High-Speed WiFi', 'Scalable Solutions', 'Event Coverage', 'Temporary Deployments'],
      industries: ['Events', 'Construction', 'Retail'],
    },
    {
      icon: FaShieldAlt,
      title: 'Security Systems Infrastructure',
      slug: 'security-systems',
      description: 'Comprehensive security solutions including access control, intrusion detection, and perimeter security.',
      features: ['Access Control', 'Intrusion Detection', 'Perimeter Security', 'Biometric Systems'],
      industries: ['Government', 'Banking', 'Corporate'],
    },
    {
      icon: FaCamera,
      title: 'IP CCTV Camera Systems',
      slug: 'cctv-surveillance',
      description: 'High-definition IP-based surveillance with intelligent video analytics and remote monitoring capabilities.',
      features: ['HD Cameras', 'Video Analytics', 'Remote Monitoring', 'Cloud Storage'],
      industries: ['Retail', 'Healthcare', 'Manufacturing'],
    },
    {
      icon: FaCamera,
      title: 'Analog CCTV Camera Systems',
      slug: 'cctv-surveillance',
      description: 'Cost-effective analog surveillance solutions with DVR recording and reliable performance.',
      features: ['DVR Recording', 'Multiple Channels', 'Night Vision', 'Motion Detection'],
      industries: ['Small Business', 'Residential', 'Warehouses'],
    },
    {
      icon: FaTools,
      title: 'System Support Services',
      slug: 'it-support',
      description: 'Comprehensive maintenance and support for all IT systems with 24/7 monitoring and rapid response.',
      features: ['24/7 Monitoring', 'Preventive Maintenance', 'Rapid Response', 'System Updates'],
      industries: ['All Industries'],
    },
    {
      icon: FaServer,
      title: 'Server Support Services',
      slug: 'server-solutions',
      description: 'Enterprise server management including installation, configuration, optimization, and ongoing support.',
      features: ['Server Installation', 'Performance Tuning', 'Backup Solutions', 'Disaster Recovery'],
      industries: ['Enterprise', 'Data Centers', 'Cloud Providers'],
    },
    {
      icon: FaBroadcastTower,
      title: 'Wireless Communication Systems',
      slug: 'wireless-systems',
      description: 'Advanced wireless communication infrastructure for seamless connectivity across facilities.',
      features: ['Point-to-Point Links', 'Mesh Networks', 'Long-Range WiFi', 'Radio Systems'],
      industries: ['Campus', 'Industrial', 'Remote Sites'],
    },
    {
      icon: FaBell,
      title: 'Fire Alarm Systems',
      slug: 'fire-alarm',
      description: 'Life-safety fire detection and alarm systems with intelligent monitoring and emergency response.',
      features: ['Smoke Detection', 'Heat Sensors', 'Emergency Alerts', 'Central Monitoring'],
      industries: ['Buildings', 'Factories', 'Hospitals'],
    },
    {
      icon: FaBullhorn,
      title: 'Public Address (PA) Systems',
      slug: 'pa-systems',
      description: 'Professional audio systems for announcements, emergency communications, and background music.',
      features: ['Zone Control', 'Emergency Override', 'Background Music', 'Paging Systems'],
      industries: ['Schools', 'Malls', 'Airports'],
    },
    {
      icon: FaDatabase,
      title: 'Data Storage Solutions',
      slug: 'data-storage',
      description: 'Scalable storage infrastructure including SAN, NAS, and cloud-integrated storage systems.',
      features: ['SAN/NAS', 'Cloud Storage', 'Data Tiering', 'Storage Virtualization'],
      industries: ['Enterprise', 'Media', 'Healthcare'],
    },
    {
      icon: FaLock,
      title: 'Data Security Solutions',
      slug: 'data-security',
      description: 'Advanced data protection with encryption, DLP, and comprehensive security policies.',
      features: ['Data Encryption', 'DLP Systems', 'Security Audits', 'Compliance Management'],
      industries: ['Finance', 'Healthcare', 'Legal'],
    },
    {
      icon: FaLaptop,
      title: 'Licensed Software Solutions',
      slug: 'software-solutions',
      description: 'Enterprise software licensing, deployment, and management for all business applications.',
      features: ['License Management', 'Software Deployment', 'Compliance Tracking', 'Volume Licensing'],
      industries: ['All Industries'],
    },
    {
      icon: FaSitemap,
      title: 'IT Infrastructure Setup',
      slug: 'infrastructure-setup',
      description: 'Complete IT infrastructure design and implementation from ground up for new facilities.',
      features: ['Infrastructure Design', 'Cabling Systems', 'Data Center Setup', 'Network Architecture'],
      industries: ['New Buildings', 'Expansions', 'Relocations'],
    },
    {
      icon: FaTools,
      title: 'IT Maintenance & Technical Support',
      slug: 'it-support',
      description: 'Ongoing maintenance and technical support ensuring optimal performance of all IT systems.',
      features: ['Preventive Maintenance', 'Technical Support', 'System Optimization', 'Documentation'],
      industries: ['All Industries'],
    },
    {
      icon: FaLaptop,
      title: 'IT Hardware Support & Repair',
      slug: 'hardware-support',
      description: 'Professional hardware repair and replacement services with genuine parts and warranty.',
      features: ['Hardware Diagnostics', 'Component Replacement', 'Warranty Service', 'Spare Parts'],
      industries: ['All Industries'],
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
              <span className="text-primary font-semibold text-sm">Our Services</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive IT infrastructure solutions designed for enterprise excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 4) * 0.1 }}
                whileHover={{ y: -5 }}
                className="professional-card p-8 cursor-pointer"
              >
                <Link href={`/services/${service.slug}`}>
                  <div className="flex items-start mb-6">
                    <div className="w-16 h-16 bg-gradient-primary rounded-xl flex items-center justify-center mr-6 flex-shrink-0">
                      <service.icon className="text-3xl text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-gray-900">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-lg font-semibold text-primary mb-2">Key Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-gray-700">
                          <FaCheckCircle className="text-primary mr-2 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-primary mb-2">Industries:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.industries.map((industry, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm border border-primary/30"
                        >
                          {industry}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 text-primary font-semibold hover:text-secondary transition-colors">
                    Learn More →
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
