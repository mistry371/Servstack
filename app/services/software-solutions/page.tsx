'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaLaptop, FaRocket, FaShieldAlt, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaBuilding, FaHospital, FaUniversity, FaIndustry, FaStore, FaCloud } from 'react-icons/fa'

export default function SoftwareSolutions() {
  const benefits = [
    {
      icon: FaRocket,
      title: 'Volume Licensing',
      description: 'Cost-effective enterprise licensing agreements with Microsoft, Adobe, Autodesk, and other vendors.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Compliance Management',
      description: 'License tracking and audit protection ensuring compliance with software vendor agreements.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Centralized Deployment',
      description: 'Automated software deployment and updates across all workstations from central console.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: 'Subscription Management',
      description: 'Manage SaaS subscriptions, renewals, and user assignments from single dashboard.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'User Training',
      description: 'Training programs for Microsoft 365, Adobe Creative Cloud, and other enterprise applications.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaLaptop,
      title: 'Technical Support',
      description: '24/7 support for software issues, troubleshooting, and optimization.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'License Compliance',
      description: 'Software audits can result in fines of $100,000+ for non-compliance. Proper license management protects against unexpected costs and legal issues from vendor audits.',
    },
    {
      icon: FaShieldAlt,
      title: 'Cost Optimization',
      description: 'Companies waste 30% of software spend on unused licenses. Proper management identifies unused licenses, optimizes subscriptions, and reduces costs significantly.',
    },
    {
      icon: FaChartLine,
      title: 'Productivity',
      description: 'Right software tools increase productivity by 40%. Employees with proper software and training complete tasks faster and produce better results.',
    },
    {
      icon: FaRocket,
      title: 'Security',
      description: 'Unlicensed software often contains malware. Legitimate licensed software receives security updates protecting against vulnerabilities and cyber threats.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'License Audit',
      description: 'Inventory current software, identify licensing gaps, and assess compliance status.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'Procurement',
      description: 'Negotiate volume licensing agreements and procure required software at best prices.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Deployment',
      description: 'Automated deployment of software across workstations with configuration management.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Ongoing Management',
      description: 'License tracking, renewal management, and regular compliance audits.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaBuilding,
      name: 'Corporate',
      description: 'Microsoft 365, Adobe Creative Cloud, and business applications for enterprises.',
    },
    {
      icon: FaHospital,
      name: 'Healthcare',
      description: 'Medical software licensing including EMR, PACS, and healthcare-specific applications.',
    },
    {
      icon: FaUniversity,
      name: 'Education',
      description: 'Academic licensing for Microsoft, Adobe, Autodesk, and educational software.',
    },
    {
      icon: FaIndustry,
      name: 'Manufacturing',
      description: 'CAD/CAM software, ERP systems, and manufacturing-specific applications.',
    },
    {
      icon: FaStore,
      name: 'Retail',
      description: 'POS software, inventory management, and retail-specific applications.',
    },
    {
      icon: FaCloud,
      name: 'IT Services',
      description: 'Development tools, cloud services, and IT management software.',
    },
  ]

  return (
    <ServicePageLayout
      title="Licensed Software Solutions"
      subtitle="Software Licensing"
      description="Enterprise software licensing, deployment, and management. Ensure compliance, optimize costs, and maximize productivity with proper software management."
      heroIcon={FaLaptop}
      heroImage="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why Software Solutions Matter"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
