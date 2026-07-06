'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaSitemap, FaRocket, FaShieldAlt, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaBuilding, FaHospital, FaUniversity, FaIndustry, FaWarehouse, FaHotel } from 'react-icons/fa'

export default function InfrastructureSetup() {
  const benefits = [
    {
      icon: FaRocket,
      title: 'Turnkey Solutions',
      description: 'Complete IT infrastructure from ground up including network, servers, storage, and security systems.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Future-Proof Design',
      description: 'Scalable architecture designed for 5-10 year lifecycle with room for growth and technology upgrades.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Structured Cabling',
      description: 'Professional Cat6A/Cat7 cabling with proper labeling, testing, and documentation for easy management.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: 'Project Management',
      description: 'Dedicated project manager ensuring on-time, on-budget delivery with regular progress updates.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'Vendor Coordination',
      description: 'Single point of contact coordinating multiple vendors, contractors, and stakeholders.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaSitemap,
      title: 'Documentation',
      description: 'Complete as-built documentation including network diagrams, cable maps, and configuration details.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'Foundation for Success',
      description: 'IT infrastructure is the foundation of modern business. Poor initial setup leads to ongoing problems, costly retrofits, and operational inefficiencies. Proper setup from day one saves millions.',
    },
    {
      icon: FaShieldAlt,
      title: 'Avoid Costly Mistakes',
      description: 'Retrofitting infrastructure costs 3-5x more than proper initial installation. Common mistakes include inadequate cabling, poor network design, and insufficient capacity planning.',
    },
    {
      icon: FaChartLine,
      title: 'Operational Efficiency',
      description: 'Well-designed infrastructure reduces downtime by 80%, improves employee productivity, and enables smooth operations from day one without growing pains.',
    },
    {
      icon: FaRocket,
      title: 'Competitive Advantage',
      description: 'Modern infrastructure enables digital transformation, cloud adoption, and innovative technologies. Companies with proper infrastructure are 3x more likely to succeed.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'Requirements Gathering',
      description: 'Understand business needs, user count, applications, and future growth plans to design appropriate infrastructure.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'Design & Planning',
      description: 'Create detailed designs for network, cabling, data center, security, and all IT systems.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Implementation',
      description: 'Professional installation of all infrastructure components with quality assurance and testing.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Handover & Training',
      description: 'Complete documentation, staff training, and smooth handover with ongoing support.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaBuilding,
      name: 'New Office Buildings',
      description: 'Complete IT infrastructure for new corporate offices from cabling to cloud connectivity.',
    },
    {
      icon: FaHospital,
      name: 'Healthcare Facilities',
      description: 'Medical-grade infrastructure for hospitals, clinics, and diagnostic centers.',
    },
    {
      icon: FaUniversity,
      name: 'Educational Campuses',
      description: 'Campus-wide infrastructure for schools, colleges, and universities.',
    },
    {
      icon: FaIndustry,
      name: 'Manufacturing Plants',
      description: 'Industrial IT infrastructure with IoT integration and production system connectivity.',
    },
    {
      icon: FaWarehouse,
      name: 'Warehouses & Logistics',
      description: 'Infrastructure for warehouse management, inventory tracking, and logistics operations.',
    },
    {
      icon: FaHotel,
      name: 'Hospitality',
      description: 'Hotel IT infrastructure including guest WiFi, PMS, and property management systems.',
    },
  ]

  return (
    <ServicePageLayout
      title="IT Infrastructure Setup"
      subtitle="Complete Infrastructure"
      description="Complete IT infrastructure design and implementation from ground up. Turnkey solutions for new facilities, expansions, and relocations."
      heroIcon={FaSitemap}
      heroImage="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why Infrastructure Setup Matters"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
