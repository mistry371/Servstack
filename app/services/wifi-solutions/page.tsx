'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaWifi, FaRocket, FaShieldAlt, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaBuilding, FaStore, FaUniversity, FaHospital, FaIndustry, FaLandmark } from 'react-icons/fa'

export default function WiFiSolutions() {
  const benefits = [
    {
      icon: FaRocket,
      title: 'High-Speed Connectivity',
      description: 'Enterprise WiFi 6 technology delivering speeds up to 9.6 Gbps with support for 1000+ concurrent users.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Secure Access',
      description: 'WPA3 encryption, guest network isolation, and advanced security protocols protecting your wireless network.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Scalable Coverage',
      description: 'Mesh network architecture that expands seamlessly from small offices to large campuses without dead zones.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: 'Flexible Rental Options',
      description: 'Short-term and long-term rental plans with quick deployment for events, temporary offices, and projects.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'Centralized Management',
      description: 'Cloud-based management console for monitoring, configuration, and troubleshooting from anywhere.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaWifi,
      title: 'Seamless Roaming',
      description: 'Automatic handoff between access points ensuring uninterrupted connectivity as users move around.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'Mobility & Productivity',
      description: 'Modern workplaces demand wireless connectivity. 78% of employees use mobile devices for work. Reliable WiFi enables BYOD policies, flexible workspaces, and increased productivity without cable constraints.',
    },
    {
      icon: FaShieldAlt,
      title: 'Cost-Effective Deployment',
      description: 'Rental WiFi eliminates upfront capital costs. Perfect for temporary needs like events, construction sites, or seasonal operations. Pay only for what you use, when you use it.',
    },
    {
      icon: FaChartLine,
      title: 'Guest Experience',
      description: 'Customer WiFi is now expected in retail, hospitality, and healthcare. 62% of customers choose businesses offering free WiFi. Enhance customer satisfaction and gather valuable analytics.',
    },
    {
      icon: FaRocket,
      title: 'Quick Deployment',
      description: 'Traditional wired networks take weeks to install. Our rental WiFi can be deployed in hours, perfect for urgent needs, events, or temporary locations requiring immediate connectivity.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'Site Survey',
      description: 'RF analysis and coverage mapping to determine optimal access point placement and configuration for your space.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'Network Design',
      description: 'Custom WiFi architecture with SSID planning, security configuration, and bandwidth allocation based on your needs.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Installation & Setup',
      description: 'Professional installation of access points, controllers, and configuration of security settings and guest portals.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Support & Monitoring',
      description: '24/7 monitoring with proactive alerts, performance optimization, and on-site support for any issues.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaBuilding,
      name: 'Corporate Offices',
      description: 'Enterprise WiFi supporting laptops, smartphones, tablets, and IoT devices with seamless roaming across floors.',
    },
    {
      icon: FaStore,
      name: 'Retail Stores',
      description: 'Customer WiFi with captive portals, POS connectivity, and inventory management system integration.',
    },
    {
      icon: FaUniversity,
      name: 'Educational Institutions',
      description: 'High-density WiFi for classrooms, libraries, and campuses supporting thousands of students simultaneously.',
    },
    {
      icon: FaHospital,
      name: 'Healthcare Facilities',
      description: 'Medical-grade WiFi for patient monitoring devices, electronic health records, and staff communications.',
    },
    {
      icon: FaIndustry,
      name: 'Events & Conferences',
      description: 'Temporary high-capacity WiFi for exhibitions, conferences, weddings, and large gatherings.',
    },
    {
      icon: FaLandmark,
      name: 'Construction Sites',
      description: 'Rugged wireless solutions for temporary offices, site management, and project coordination.',
    },
  ]

  return (
    <ServicePageLayout
      title="Rental Wi-Fi Services"
      subtitle="Wireless Connectivity"
      description="Flexible, high-speed wireless solutions for temporary and permanent deployments. Enterprise-grade WiFi without the capital investment."
      heroIcon={FaWifi}
      heroImage="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why WiFi Solutions Matter"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
