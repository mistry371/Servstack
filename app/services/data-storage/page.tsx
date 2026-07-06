'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaDatabase, FaRocket, FaShieldAlt, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaBuilding, FaHospital, FaUniversity, FaIndustry, FaCloud, FaFilm } from 'react-icons/fa'

export default function DataStorage() {
  const benefits = [
    {
      icon: FaRocket,
      title: 'High Performance',
      description: 'NVMe and SSD-based storage delivering up to 1 million IOPS for demanding applications and databases.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Data Protection',
      description: 'RAID configurations, snapshots, and replication protecting against hardware failures and data loss.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Scalable Capacity',
      description: 'Start with terabytes, scale to petabytes. Add storage capacity without disrupting operations.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: 'Automated Tiering',
      description: 'Intelligent data placement moving frequently accessed data to fast storage, archival to cost-effective tiers.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'Multi-Protocol',
      description: 'Support for NFS, SMB, iSCSI, and FC protocols serving diverse client environments simultaneously.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaDatabase,
      title: 'Cloud Integration',
      description: 'Hybrid cloud storage with seamless integration to AWS, Azure, and Google Cloud for backup and archival.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'Data Growth',
      description: 'Enterprise data grows 40% annually. Without proper storage infrastructure, businesses face capacity crises, performance degradation, and inability to leverage data for insights.',
    },
    {
      icon: FaShieldAlt,
      title: 'Business Continuity',
      description: 'Data loss costs businesses $1.7 million on average. Proper storage with backup and replication ensures business continuity even during hardware failures or disasters.',
    },
    {
      icon: FaChartLine,
      title: 'Performance',
      description: 'Slow storage impacts every application. Modern NVMe storage delivers 100x faster performance than traditional disks, directly improving user productivity and application response times.',
    },
    {
      icon: FaRocket,
      title: 'Compliance',
      description: 'Regulations require data retention for 7+ years. Proper storage infrastructure with archival capabilities ensures compliance with GDPR, HIPAA, and industry-specific regulations.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'Capacity Planning',
      description: 'Analyze current usage, growth trends, and future requirements to design appropriate storage capacity.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'Architecture Design',
      description: 'Design storage architecture with appropriate RAID levels, tiering, and backup strategies.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Implementation',
      description: 'Install storage systems, configure RAID, set up replication, and migrate data from existing systems.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Management',
      description: 'Ongoing monitoring, capacity management, performance tuning, and regular backup verification.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaBuilding,
      name: 'Enterprise',
      description: 'Centralized storage for file servers, databases, and business applications with high availability.',
    },
    {
      icon: FaHospital,
      name: 'Healthcare',
      description: 'Medical imaging storage (PACS) with high capacity and fast access for diagnostic images.',
    },
    {
      icon: FaUniversity,
      name: 'Education',
      description: 'Storage for learning management systems, research data, and student information systems.',
    },
    {
      icon: FaIndustry,
      name: 'Manufacturing',
      description: 'Storage for CAD/CAM files, production data, and quality control systems.',
    },
    {
      icon: FaCloud,
      name: 'Service Providers',
      description: 'High-capacity storage for cloud services, hosting providers, and managed service providers.',
    },
    {
      icon: FaFilm,
      name: 'Media & Entertainment',
      description: 'High-performance storage for video editing, rendering, and media asset management.',
    },
  ]

  return (
    <ServicePageLayout
      title="Data Storage Solutions"
      subtitle="Enterprise Storage"
      description="Scalable storage infrastructure including SAN, NAS, and cloud-integrated systems. Protect and manage your growing data with enterprise-grade solutions."
      heroIcon={FaDatabase}
      heroImage="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why Data Storage Matters"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
