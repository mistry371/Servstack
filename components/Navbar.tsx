'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import { FaPhone } from 'react-icons/fa'
import BookCallModal from './BookCallModal'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isBookCallOpen, setIsBookCallOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        {/* Top Bar */}
        <div className="bg-gradient-primary text-white py-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center space-x-6">
                <a href="tel:+918155923333" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                  <FaPhone size={12} />
                  <span>+91 81559 23333</span>
                </a>
                <a href="mailto:info@servstacks.com" className="hidden md:block hover:opacity-80 transition-opacity">
                  info@servstacks.com
                </a>
              </div>
              <div className="text-xs md:text-sm">
                24/7 Emergency Support Available
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <div className="flex items-center">
                <div className="relative">
                  {/* Hexagon shape with ST */}
                  <div className="w-12 h-12 bg-gradient-to-br from-[#1E5665] via-[#7AC943] to-[#1E5665] rounded-lg flex items-center justify-center shadow-lg transform rotate-0 relative">
                    <span className="text-xl font-bold text-white">ST</span>
                  </div>
                </div>
                <div className="ml-3">
                  <div className="flex items-baseline">
                    <span className="text-[#1E5665] text-2xl font-bold tracking-tight">SERV</span>
                    <span className="text-[#7AC943] text-2xl font-bold tracking-tight">STACKS</span>
                  </div>
                  <p className="text-xs text-gray-600 tracking-[0.2em] font-semibold -mt-1">TECHNOLOGIES</p>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-primary transition-colors duration-300 font-medium text-sm"
                >
                  {link.name}
                </Link>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsBookCallOpen(true)}
                className="btn-primary flex items-center space-x-2 text-sm"
              >
                <FaPhone size={14} />
                <span>Book a Call</span>
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-gray-900 text-3xl"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <HiX /> : <HiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-white border-t border-gray-200 shadow-lg"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block py-3 text-gray-700 hover:text-primary transition-colors font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <button
                onClick={() => {
                  setIsBookCallOpen(true)
                  setIsMobileMenuOpen(false)
                }}
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <FaPhone size={14} />
                <span>Book a Call</span>
              </button>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Book Call Modal */}
      <BookCallModal isOpen={isBookCallOpen} onClose={() => setIsBookCallOpen(false)} />
    </>
  )
}

export default Navbar
