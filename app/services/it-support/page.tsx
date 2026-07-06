'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaTools, FaRocket, FaShieldAlt, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaBuilding, FaHospital, FaUniversity, FaIndustry, FaStore, FaLandmark } from 'react-icons/fa'

export default function ITSupport() {
  const benefits = [
    {
      icon: FaRocket,
      title: '24/7 Availability',
      description: 'Round-the-clock technical support with average response time under 15 minutes for critical issues.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Proactive Monitoring',
      description: 'Continuous monitoring of systems with automatic alerts preventing issues before they impact operations.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Preventive Maintenance',
      description: 'Regular maintenance schedules including updates, patches, and system optimization preventing failures.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: 'Rapid Response',
      description: 'On-site support within 4 hours for critical issues with remote support available immediately.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'Expert Team',
      description: 'Certified engineers with expertise in networking, servers, security, and enterprise applications.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaTools,
      title: 'Comprehensive Coverage',
      description: 'Support for all IT systems including network, servers, storage, security, and end-user devices.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'Minimize Downtime',
      description: 'IT downtime costs businesses $5,600 per minute. Professional support with proactive monitoring reduces downtime by 80%, protecting revenue and productivity.',
    },
    {
      icon: FaShieldAlt,
      title: 'Focus on Core Business',
      description: 'Managing IT internally diverts resources from core business. Outsourced IT support allows you to focus on business growth while experts handle technology.',
    },
    {
      icon: FaChartLine,
      title: 'Cost Predictability',
      description: 'Fixed monthly IT support costs are 40% lower than hiring full-time IT staff. Predictable costs without surprise expenses for equipment failures or emergency support.',
    },
    {
      icon: FaRocket,
      title: 'Access to Expertise',
      description: 'Small businesses can\'t afford specialized experts for every technology. Managed IT support provides access to entire team of specialists at fraction of the cost.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'Initial Assessment',
      description: 'Comprehensive audit of IT infrastructure identifying issues, risks, and improvement opportunities.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'Support Plan',
      description: 'Design customized support plan with SLAs, response times, and coverage based on your needs.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Onboarding',
      description: 'Setup monitoring tools, document systems, and establish support procedures and contacts.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Ongoing Support',
      description: 'Continuous monitoring, regular maintenance, incident response, and monthly reporting.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaBuilding,
      name: 'Corporate Offices',
      description: 'Complete IT support for offices including network, servers, and end-user support.',
    },
    {
      icon: FaHospital,
      name: 'Healthcare',
      description: '24/7 support for medical systems, EMR, and critical healthcare IT infrastructure.',
    },
    {
      icon: FaUniversity,
      name: 'Education',
      description: 'IT support for schools and universities including classroom technology and student systems.',
    },
    {
      icon: FaIndustry,
      name: 'Manufacturing',
      description: 'Support for industrial IT systems, production networks, and manufacturing applications.',
    },
    {
      icon: FaStore,
      name: 'Retail',
      description: 'POS support, inventory systems, and retail IT infrastructure maintenance.',
    },
    {
      icon: FaLandmark,
      name: 'Government',
      description: 'IT support for government offices with compliance and security requirements.',
    },
  ]

  return (
    <ServicePageLayout
      title="IT Maintenance & Technical Support"
      subtitle="Managed IT Support"
      description="Comprehensive 24/7 IT support and maintenance ensuring optimal performance of all systems. Proactive monitoring and rapid response minimizing downtime."
      heroIcon={FaTools}
      heroImage="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why IT Support Matters"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
