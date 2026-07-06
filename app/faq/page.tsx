'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown, FaChevronUp, FaCheckCircle } from 'react-icons/fa'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqCategories = [
    {
      category: 'General Questions',
      questions: [
        {
          q: 'What services does ServStacks Technologies provide?',
          a: 'ServStacks Technologies is a comprehensive IT infrastructure provider offering network infrastructure solutions, security systems (IP and analog CCTV), server solutions, data storage, WiFi services, fire alarm systems, public address systems, wireless communication systems, and complete IT support and maintenance services. We serve enterprises, healthcare facilities, educational institutions, government organizations, and businesses of all sizes.',
        },
        {
          q: 'What industries do you serve?',
          a: 'We serve a wide range of industries including corporate offices, hospitals and healthcare facilities, schools and universities, government institutions, manufacturing plants, retail businesses, smart buildings, financial services, and more. Our solutions are customized to meet industry-specific compliance requirements and operational needs.',
        },
        {
          q: 'Do you provide 24/7 support?',
          a: 'Yes, we offer 24/7 technical support and emergency services for all our enterprise clients. Our support team includes certified engineers available round-the-clock to address any issues and ensure your IT infrastructure operates smoothly without interruption.',
        },
        {
          q: 'What is your service area?',
          a: 'While our headquarters is in Silicon Valley, we provide services nationwide and have successfully completed international projects. We have a network of certified partners and technicians across multiple regions to ensure prompt service delivery.',
        },
      ],
    },
    {
      category: 'Network Infrastructure',
      questions: [
        {
          q: 'What is included in your network infrastructure solutions?',
          a: 'Our network infrastructure solutions include complete LAN/WAN design and implementation, enterprise-grade switches and routers, SD-WAN technology, network security appliances, load balancers, wireless access points, network monitoring systems, and structured cabling. We provide end-to-end solutions from planning to implementation and ongoing management.',
        },
        {
          q: 'How long does a typical network deployment take?',
          a: 'The timeline varies based on project scope and complexity. A small office network might take 1-2 weeks, while enterprise deployments across multiple locations can take 2-6 months. We provide detailed project timelines during the planning phase and work efficiently to minimize disruption to your operations.',
        },
        {
          q: 'Do you support multi-site network deployments?',
          a: 'Yes, we specialize in multi-site network deployments with centralized management. We implement SD-WAN solutions, MPLS networks, and VPN technologies to connect multiple locations securely and efficiently. Our solutions include centralized monitoring and management for all sites.',
        },
        {
          q: 'What network equipment brands do you work with?',
          a: 'We are certified partners with leading network equipment manufacturers including Cisco, Juniper, Aruba (HPE), Fortinet, Palo Alto Networks, Ubiquiti, and others. We recommend equipment based on your specific requirements, budget, and long-term scalability needs.',
        },
      ],
    },
    {
      category: 'Security Systems',
      questions: [
        {
          q: 'What is the difference between IP and analog CCTV systems?',
          a: 'IP CCTV systems use network cameras that transmit digital video over Ethernet, offering higher resolution (up to 4K), advanced analytics, remote access, and easier scalability. Analog systems use traditional coaxial cables and DVRs, offering a more cost-effective solution for basic surveillance needs. We help you choose the right system based on your requirements and budget.',
        },
        {
          q: 'Can you integrate multiple security systems?',
          a: 'Yes, we specialize in integrated security solutions combining CCTV surveillance, access control systems, intrusion detection, fire alarms, and visitor management into a unified platform. This provides centralized monitoring and management of all security systems from a single interface.',
        },
        {
          q: 'How long is video footage stored?',
          a: 'Storage duration depends on your requirements, available storage capacity, and compliance regulations. We design systems with adequate storage for 30-90 days of continuous recording, with options for longer retention. Cloud storage options are also available for extended archival.',
        },
        {
          q: 'Are your security systems compliant with regulations?',
          a: 'Yes, we ensure all security systems comply with relevant regulations including HIPAA for healthcare, PCI-DSS for retail, and other industry-specific requirements. We also ensure compliance with local building codes and privacy laws.',
        },
      ],
    },
    {
      category: 'Server & Data Storage',
      questions: [
        {
          q: 'What server solutions do you provide?',
          a: 'We provide comprehensive server solutions including physical servers (rack and tower), virtualization platforms (VMware, Hyper-V), server clustering for high availability, backup and disaster recovery systems, and server management services. We work with leading brands like Dell EMC, HPE, Lenovo, and Cisco UCS.',
        },
        {
          q: 'Do you offer cloud integration services?',
          a: 'Yes, we provide hybrid cloud solutions integrating on-premises infrastructure with cloud services (AWS, Azure, Google Cloud). This includes cloud migration, hybrid storage solutions, cloud backup, and disaster recovery services. We help you optimize costs while maintaining performance and security.',
        },
        {
          q: 'What data storage options are available?',
          a: 'We offer various storage solutions including SAN (Storage Area Network), NAS (Network Attached Storage), DAS (Direct Attached Storage), and cloud storage. Solutions range from entry-level NAS devices to enterprise SAN systems with advanced features like deduplication, compression, and tiering.',
        },
        {
          q: 'How do you ensure data security and backup?',
          a: 'We implement multi-layered data protection including encryption at rest and in transit, regular automated backups, offsite backup replication, disaster recovery planning, and business continuity solutions. We follow the 3-2-1 backup rule: 3 copies of data, on 2 different media types, with 1 copy offsite.',
        },
      ],
    },
    {
      category: 'Pricing & Contracts',
      questions: [
        {
          q: 'How do you price your services?',
          a: 'Pricing varies based on project scope, equipment requirements, and service level agreements. We offer competitive pricing with transparent quotes including equipment, installation, configuration, and support. We provide detailed proposals after assessing your requirements during the consultation phase.',
        },
        {
          q: 'Do you offer maintenance contracts?',
          a: 'Yes, we offer comprehensive maintenance contracts including preventive maintenance, priority support, spare parts, software updates, and regular health checks. Contracts can be customized based on your needs with options for 8x5, 24x7, or on-demand support.',
        },
        {
          q: 'What is your warranty policy?',
          a: 'All equipment comes with manufacturer warranties (typically 1-5 years depending on the product). We also offer extended warranty options and our own service warranties on installation and configuration work. Our maintenance contracts include coverage beyond manufacturer warranties.',
        },
        {
          q: 'Do you offer financing options?',
          a: 'Yes, we work with financing partners to offer flexible payment options including equipment leasing, rental programs, and installment plans. This helps businesses manage cash flow while implementing necessary IT infrastructure upgrades.',
        },
      ],
    },
  ]

  return (
    <div className="pt-20">
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
              <FaCheckCircle className="text-primary text-lg" />
              <span className="text-primary font-semibold text-sm">FAQ</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Find answers to common questions about our IT infrastructure services and solutions
            </p>
          </motion.div>

          <div className="space-y-12">
            {faqCategories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
              >
                <h2 className="text-3xl font-orbitron font-bold mb-6 text-gray-900">
                  {category.category}
                </h2>

                <div className="space-y-4">
                  {category.questions.map((faq, index) => {
                    const globalIndex = catIndex * 100 + index
                    const isOpen = openIndex === globalIndex

                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="glass-card overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                          className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-gray-50 transition-colors"
                        >
                          <span className="text-lg font-semibold text-gray-900 pr-8">
                            {faq.q}
                          </span>
                          {isOpen ? (
                            <FaChevronUp className="text-primary flex-shrink-0" />
                          ) : (
                            <FaChevronDown className="text-primary flex-shrink-0" />
                          )}
                        </button>

                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                                {faq.a}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center glass-card p-12"
          >
            <h2 className="text-3xl font-orbitron font-bold mb-4 text-gray-900">
              Still Have Questions?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Our team is here to help. Contact us for personalized assistance.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-primary text-white font-semibold rounded-lg glow-green hover:bg-secondary transition-all duration-300"
            >
              Contact Us
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
