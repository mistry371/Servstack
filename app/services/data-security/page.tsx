'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaLock, FaRocket, FaShieldAlt, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaBuilding, FaHospital, FaUniversity, FaLandmark, FaMoneyBill, FaGavel } from 'react-icons/fa'

export default function DataSecurity() {
  const benefits = [
    {
      icon: FaRocket,
      title: 'Advanced Encryption',
      description: 'AES-256 encryption for data at rest and in transit, protecting sensitive information from unauthorized access.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'DLP Systems',
      description: 'Data Loss Prevention monitoring and blocking unauthorized data transfers, preventing data breaches.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Access Control',
      description: 'Role-based access control and multi-factor authentication ensuring only authorized users access data.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: '24/7 Monitoring',
      description: 'Continuous security monitoring with real-time alerts for suspicious activities and potential threats.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'Compliance Management',
      description: 'Automated compliance reporting for GDPR, HIPAA, PCI-DSS, and industry-specific regulations.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaLock,
      title: 'Backup & Recovery',
      description: 'Encrypted backups with rapid recovery capabilities ensuring data availability even after incidents.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'Cyber Threats',
      description: 'Cyberattacks increased 600% since 2020. Average data breach costs $4.35 million. Without proper security, businesses face financial losses, reputation damage, and legal consequences.',
    },
    {
      icon: FaShieldAlt,
      title: 'Regulatory Compliance',
      description: 'GDPR fines reach €20 million or 4% of revenue. HIPAA violations cost up to $1.5 million per incident. Data security is mandatory for compliance, not optional.',
    },
    {
      icon: FaChartLine,
      title: 'Business Continuity',
      description: '60% of companies that lose data shut down within 6 months. Data security with proper backup ensures business continuity even during ransomware attacks or disasters.',
    },
    {
      icon: FaRocket,
      title: 'Customer Trust',
      description: '87% of customers won\'t do business with companies that had data breaches. Strong data security builds customer trust and competitive advantage.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'Security Assessment',
      description: 'Comprehensive audit of current security posture, identifying vulnerabilities and compliance gaps.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'Strategy Development',
      description: 'Design security architecture with encryption, access controls, DLP, and monitoring systems.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Implementation',
      description: 'Deploy security solutions, configure policies, and integrate with existing infrastructure.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Ongoing Management',
      description: 'Continuous monitoring, regular audits, security updates, and incident response.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaMoneyBill,
      name: 'Financial Services',
      description: 'PCI-DSS compliant security for banking, insurance, and financial institutions.',
    },
    {
      icon: FaHospital,
      name: 'Healthcare',
      description: 'HIPAA-compliant data security protecting patient health information and medical records.',
    },
    {
      icon: FaGavel,
      name: 'Legal',
      description: 'Attorney-client privilege protection with encryption and access controls for law firms.',
    },
    {
      icon: FaLandmark,
      name: 'Government',
      description: 'High-security data protection meeting government standards and classified information requirements.',
    },
    {
      icon: FaBuilding,
      name: 'Enterprise',
      description: 'Corporate data security protecting intellectual property, trade secrets, and business data.',
    },
    {
      icon: FaUniversity,
      name: 'Education',
      description: 'FERPA-compliant security protecting student records and research data.',
    },
  ]

  return (
    <ServicePageLayout
      title="Data Security Solutions"
      subtitle="Cybersecurity"
      description="Advanced data protection with encryption, DLP systems, and comprehensive security policies. Protect your sensitive data from breaches and ensure compliance."
      heroIcon={FaLock}
      heroImage="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why Data Security Matters"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
