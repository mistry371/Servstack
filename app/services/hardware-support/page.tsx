'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaLaptop, FaRocket, FaShieldAlt, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaBuilding, FaHospital, FaUniversity, FaIndustry, FaStore, FaLandmark } from 'react-icons/fa'

export default function HardwareSupport() {
  const benefits = [
    {
      icon: FaRocket,
      title: 'Rapid Repair',
      description: 'Same-day repair service for most hardware issues with on-site support for critical systems.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Genuine Parts',
      description: 'Only OEM and certified replacement parts ensuring compatibility and reliability.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Warranty Management',
      description: 'Track and manage hardware warranties, coordinate with vendors for warranty claims.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: 'Preventive Maintenance',
      description: 'Regular hardware maintenance including cleaning, firmware updates, and component testing.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'Certified Technicians',
      description: 'Factory-trained technicians certified by Dell, HP, Lenovo, Cisco, and other major vendors.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaLaptop,
      title: 'Spare Parts Inventory',
      description: 'Stock of common spare parts enabling immediate repairs without waiting for parts delivery.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'Minimize Downtime',
      description: 'Hardware failures cause immediate productivity loss. Professional repair service with spare parts inventory reduces downtime from days to hours, minimizing business impact.',
    },
    {
      icon: FaShieldAlt,
      title: 'Extend Equipment Life',
      description: 'Regular maintenance extends hardware life by 40%. Preventive care identifies issues early, preventing catastrophic failures and maximizing ROI on IT investments.',
    },
    {
      icon: FaChartLine,
      title: 'Cost Savings',
      description: 'Professional repair costs 60% less than replacement. Proper maintenance and timely repairs avoid premature replacements, saving thousands in hardware costs.',
    },
    {
      icon: FaRocket,
      title: 'Data Protection',
      description: 'Hardware failures risk data loss. Professional repair with proper procedures protects data during repairs and ensures proper backup before component replacement.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'Diagnostics',
      description: 'Comprehensive hardware diagnostics identifying root cause of issues using professional tools.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'Repair Planning',
      description: 'Assess repair options, check warranty status, and plan repair approach minimizing downtime.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Repair & Testing',
      description: 'Professional repair with genuine parts followed by thorough testing ensuring proper operation.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Documentation',
      description: 'Complete repair documentation including parts replaced, tests performed, and warranty information.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaBuilding,
      name: 'Corporate Offices',
      description: 'Desktop, laptop, and printer repair for office environments with on-site support.',
    },
    {
      icon: FaHospital,
      name: 'Healthcare',
      description: 'Medical equipment, workstations, and specialized healthcare hardware support.',
    },
    {
      icon: FaUniversity,
      name: 'Education',
      description: 'Computer lab maintenance, projector repair, and educational technology support.',
    },
    {
      icon: FaIndustry,
      name: 'Manufacturing',
      description: 'Industrial PC repair, barcode scanners, and manufacturing equipment support.',
    },
    {
      icon: FaStore,
      name: 'Retail',
      description: 'POS terminal repair, barcode scanners, and retail hardware maintenance.',
    },
    {
      icon: FaLandmark,
      name: 'Government',
      description: 'Government-grade hardware support with security clearance and compliance.',
    },
  ]

  return (
    <ServicePageLayout
      title="IT Hardware Support & Repair"
      subtitle="Hardware Services"
      description="Professional hardware repair and replacement services with genuine parts and warranty. Minimize downtime with rapid repair and preventive maintenance."
      heroIcon={FaLaptop}
      heroImage="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why Hardware Support Matters"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
