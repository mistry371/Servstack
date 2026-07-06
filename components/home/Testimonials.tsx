'use client'

import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft, FaUser, FaCheckCircle } from 'react-icons/fa'

const testimonials = [
  {
    name: 'Rajesh Kumar',
    position: 'IT Director',
    company: 'Fortune 500 Bank',
    initial: 'RK',
    rating: 5,
    text: 'ServStacks transformed our network infrastructure across 200+ branches. Their expertise and 24/7 support have been invaluable. We achieved 40% cost reduction while improving performance.',
  },
  {
    name: 'Dr. Priya Sharma',
    position: 'CTO',
    company: 'Multi-Specialty Hospital',
    initial: 'PS',
    rating: 5,
    text: 'The HIPAA-compliant network and security systems deployed by ServStacks have exceeded our expectations. Their team understands healthcare IT requirements perfectly.',
  },
  {
    name: 'Amit Patel',
    position: 'Operations Manager',
    company: 'Manufacturing Plant',
    initial: 'AP',
    rating: 5,
    text: 'Outstanding service! The industrial network with IoT integration has revolutionized our smart factory operations. Highly recommend ServStacks for enterprise solutions.',
  },
  {
    name: 'Sarah Johnson',
    position: 'VP Technology',
    company: 'Educational Institution',
    initial: 'SJ',
    rating: 5,
    text: 'The campus-wide WiFi deployment supporting 10,000+ users is flawless. ServStacks delivered on time and within budget. Their ongoing support is exceptional.',
  },
]

const Testimonials = () => {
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
            <span className="text-primary font-semibold text-sm">Client Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it - hear from businesses that trust ServStacks for their IT infrastructure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="professional-card p-8 relative"
            >
              <FaQuoteLeft className="text-4xl text-primary/20 absolute top-6 right-6" />
              
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  {testimonial.initial}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.position}</p>
                  <p className="text-sm text-primary font-semibold">{testimonial.company}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-lg" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 professional-card p-8"
        >
          <div className="text-center">
            <div className="stats-number">500+</div>
            <p className="text-gray-600">Happy Clients</p>
          </div>
          <div className="text-center">
            <div className="stats-number">1000+</div>
            <p className="text-gray-600">Projects Completed</p>
          </div>
          <div className="text-center">
            <div className="stats-number">98%</div>
            <p className="text-gray-600">Satisfaction Rate</p>
          </div>
          <div className="text-center">
            <div className="stats-number">15+</div>
            <p className="text-gray-600">Years Experience</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
