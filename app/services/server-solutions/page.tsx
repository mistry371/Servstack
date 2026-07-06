'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaServer, FaRocket, FaShieldAlt, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaBuilding, FaHospital, FaUniversity, FaIndustry, FaDatabase, FaCloud } from 'react-icons/fa'

export default function ServerSolutions() {
  const benefits = [
    {
      icon: FaRocket,
      title: 'High Performance',
      description: 'Enterprise servers with multi-core processors, high-speed RAM, and NVMe storage delivering exceptional performance.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Redundancy & Reliability',
      description: 'Dual power supplies, RAID configurations, and hot-swappable components ensuring 99.99% uptime.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Scalable Architecture',
      description: 'Modular server design allowing easy upgrades of CPU, RAM, and storage as your business grows.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: '24/7 Monitoring',
      description: 'Proactive monitoring of server health, performance metrics, and automatic alerts for potential issues.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'Virtualization Ready',
      description: 'VMware, Hyper-V, and KVM support for running multiple virtual machines on single hardware.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaServer,
      title: 'Disaster Recovery',
      description: 'Automated backup solutions, replication, and rapid recovery procedures protecting your critical data.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'Business Continuity',
      description: 'Servers are the heart of IT infrastructure. Server downtime costs businesses $5,600 per minute on average. Reliable servers with proper support ensure your operations never stop.',
    },
    {
      icon: FaShieldAlt,
      title: 'Data Security',
      description: 'Centralized servers provide better security than distributed systems. Enterprise servers include hardware-level encryption, secure boot, and TPM modules protecting sensitive business data.',
    },
    {
      icon: FaChartLine,
      title: 'Performance & Efficiency',
      description: 'Modern servers consolidate workloads through virtualization, reducing hardware costs by 70% while improving resource utilization and energy efficiency.',
    },
    {
      icon: FaRocket,
      title: 'Scalability',
      description: 'As businesses grow, server infrastructure must scale. Our solutions grow with you, from single servers to clustered environments supporting thousands of users.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'Requirements Analysis',
      description: 'Assess workload requirements, user count, application needs, and growth projections to design optimal server configuration.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'Server Configuration',
      description: 'Select appropriate hardware, configure RAID, install operating systems, and set up virtualization platforms.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Deployment & Migration',
      description: 'Professional installation, data migration from old systems, and thorough testing before production deployment.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Ongoing Support',
      description: '24/7 monitoring, performance tuning, security updates, and proactive maintenance ensuring optimal operation.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaBuilding,
      name: 'Enterprise Businesses',
      description: 'High-performance servers for ERP, CRM, email, and business applications supporting hundreds of users.',
    },
    {
      icon: FaHospital,
      name: 'Healthcare',
      description: 'HIPAA-compliant servers for electronic health records, medical imaging, and patient management systems.',
    },
    {
      icon: FaUniversity,
      name: 'Education',
      description: 'Servers for learning management systems, student information systems, and research computing.',
    },
    {
      icon: FaIndustry,
      name: 'Manufacturing',
      description: 'Industrial servers for MES, SCADA systems, and production management with 24/7 reliability.',
    },
    {
      icon: FaDatabase,
      name: 'Data Centers',
      description: 'Rack-mounted servers with high-density configurations for cloud services and hosting providers.',
    },
    {
      icon: FaCloud,
      name: 'IT Service Providers',
      description: 'Multi-tenant server infrastructure for managed service providers and cloud hosting companies.',
    },
  ]

  return (
    <ServicePageLayout
      title="Server Support Services"
      subtitle="Enterprise Servers"
      description="Robust server infrastructure with virtualization, clustering, and high-availability configurations. Professional support ensuring 99.99% uptime."
      heroIcon={FaServer}
      heroImage="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why Server Solutions Matter"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
