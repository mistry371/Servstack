'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaNetworkWired, FaShieldAlt, FaRocket, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaBuilding, FaHospital, FaUniversity, FaIndustry, FaStore, FaLandmark } from 'react-icons/fa'

export default function NetworkInfrastructure() {
  const benefits = [
    {
      icon: FaRocket,
      title: 'High Performance',
      description: 'Enterprise-grade switches and routers delivering blazing-fast speeds up to 100Gbps for seamless operations.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Enhanced Security',
      description: 'Multi-layer security protocols including firewalls, intrusion detection, and encrypted data transmission.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Scalable Architecture',
      description: 'Flexible infrastructure that grows with your business, from 10 to 10,000+ users without performance degradation.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: '99.9% Uptime',
      description: 'Redundant systems and failover mechanisms ensuring continuous operations with minimal downtime.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'Expert Support',
      description: '24/7 monitoring and support from certified network engineers with average response time under 15 minutes.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaNetworkWired,
      title: 'SD-WAN Integration',
      description: 'Software-defined networking for intelligent traffic routing, cost optimization, and improved application performance.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'Business Continuity',
      description: 'A robust network infrastructure is the backbone of modern business operations. Downtime costs businesses an average of $5,600 per minute. Our solutions ensure your operations never stop, protecting your revenue and reputation.',
    },
    {
      icon: FaShieldAlt,
      title: 'Data Security',
      description: 'With cyber threats increasing by 600% since 2020, secure network infrastructure is critical. We implement enterprise-grade security measures to protect your sensitive data from breaches, ransomware, and unauthorized access.',
    },
    {
      icon: FaChartLine,
      title: 'Competitive Advantage',
      description: 'Fast, reliable networks enable real-time collaboration, cloud applications, and data-driven decision making. Companies with modern infrastructure are 3x more likely to outperform competitors in their industry.',
    },
    {
      icon: FaRocket,
      title: 'Future-Ready Technology',
      description: 'As businesses adopt IoT, AI, and cloud services, network demands multiply. Our infrastructure is designed for tomorrow\'s technologies, ensuring you\'re always ahead of the curve without costly upgrades.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'Assessment & Planning',
      description: 'Comprehensive analysis of your current infrastructure, business requirements, and growth projections. We create a detailed roadmap tailored to your specific needs and budget.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'Design & Architecture',
      description: 'Custom network design with redundancy, security, and scalability built-in. We select optimal hardware, configure VLANs, and plan IP addressing schemes for maximum efficiency.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Implementation & Testing',
      description: 'Professional installation with minimal disruption to operations. Rigorous testing of all components, security protocols, and failover systems before going live.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Monitoring & Support',
      description: '24/7 network monitoring with proactive alerts, regular maintenance, and immediate response to issues. Continuous optimization based on usage patterns and performance metrics.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaBuilding,
      name: 'Corporate Offices',
      description: 'High-speed networks supporting 100+ concurrent users with seamless VoIP, video conferencing, and cloud application access.',
    },
    {
      icon: FaHospital,
      name: 'Healthcare',
      description: 'HIPAA-compliant networks with secure patient data transmission, medical device integration, and 99.99% uptime requirements.',
    },
    {
      icon: FaUniversity,
      name: 'Education',
      description: 'Campus-wide networks supporting thousands of students with high-bandwidth requirements for e-learning and research.',
    },
    {
      icon: FaIndustry,
      name: 'Manufacturing',
      description: 'Industrial networks with IoT integration, real-time monitoring, and ruggedized equipment for harsh environments.',
    },
    {
      icon: FaStore,
      name: 'Retail',
      description: 'Secure POS networks with inventory management integration, customer WiFi, and multi-location connectivity.',
    },
    {
      icon: FaLandmark,
      name: 'Government',
      description: 'High-security networks with compliance to government standards, encrypted communications, and access control.',
    },
  ]

  return (
    <ServicePageLayout
      title="Network Infrastructure Solutions"
      subtitle="Enterprise Networking"
      description="Build a robust, scalable, and secure network infrastructure that powers your business operations with 99.9% uptime and enterprise-grade performance."
      heroIcon={FaNetworkWired}
      heroImage="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why Network Infrastructure Matters"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
