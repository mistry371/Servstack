'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FaLinkedin, FaTwitter, FaFacebook, FaInstagram, FaYoutube, FaWhatsapp, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-xl font-bold text-white">ST</span>
                </div>
                <div className="ml-3">
                  <div className="flex items-baseline">
                    <span className="text-white text-2xl font-bold tracking-tight">SERV</span>
                    <span className="text-primary text-2xl font-bold tracking-tight">STACKS</span>
                  </div>
                  <p className="text-xs text-gray-400 tracking-[0.2em] font-semibold -mt-1">TECHNOLOGIES</p>
                </div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Empowering businesses with cutting-edge IT infrastructure solutions. Your trusted partner for enterprise technology.
            </p>
            <div className="flex space-x-3">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-300">
                <FaLinkedin size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-300">
                <FaTwitter size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-300">
                <FaFacebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-300">
                <FaInstagram size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-300">
                <FaYoutube size={20} />
              </a>
              <a href="https://wa.me/918155923333" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-300">
                <FaWhatsapp size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-gray-300 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/portfolio" className="text-gray-300 hover:text-primary transition-colors">Portfolio</Link></li>
              <li><Link href="/resources" className="text-gray-300 hover:text-primary transition-colors">Resources</Link></li>
              <li><Link href="/faq" className="text-gray-300 hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/careers" className="text-gray-300 hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Our Services</h3>
            <ul className="space-y-3">
              <li><Link href="/services/network-infrastructure" className="text-gray-300 hover:text-primary transition-colors">Network Infrastructure</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-primary transition-colors">Security Systems</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-primary transition-colors">Server Solutions</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-primary transition-colors">Data Storage</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-primary transition-colors">WiFi Solutions</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-primary transition-colors">IT Support</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-300">
                <FaMapMarkerAlt className="mt-1 text-primary flex-shrink-0" size={18} />
                <span className="leading-relaxed">UG-31, High Field Ascot, Fire Station, VIP Rd, opp. Palm Avenue, near Vesu, Vesu, Surat, Gujarat 395007</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <FaPhone className="text-primary flex-shrink-0" size={18} />
                <a href="tel:+918155923333" className="hover:text-primary transition-colors">+91 81559 23333</a>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <FaEnvelope className="text-primary flex-shrink-0" size={18} />
                <a href="mailto:info@servstacks.com" className="hover:text-primary transition-colors">info@servstacks.com</a>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-sm text-gray-400 mb-2">Business Hours:</p>
              <p className="text-gray-300 text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
              <p className="text-primary text-sm font-semibold mt-2">24/7 Emergency Support</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} ServStacks Technologies. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link href="/privacy-policy" className="text-gray-400 hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-service" className="text-gray-400 hover:text-primary transition-colors">Terms of Service</Link>
              <Link href="/sitemap" className="text-gray-400 hover:text-primary transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
