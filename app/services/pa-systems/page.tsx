'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaBullhorn, FaRocket, FaShieldAlt, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaUniversity, FaStore, FaPlane, FaHospital, FaBuilding, FaIndustry } from 'react-icons/fa'

export default function PASystems() {
  const benefits = [
    {
      icon: FaRocket,
      title: 'Crystal Clear Audio',
      description: 'Professional-grade speakers and amplifiers delivering clear announcements even in noisy environments.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Emergency Override',
      description: 'Priority paging for emergency announcements automatically overriding background music and other audio.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Zone Control',
      description: 'Multi-zone architecture allowing targeted announcements to specific areas or building-wide broadcasts.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: 'Automated Scheduling',
      description: 'Pre-programmed announcements, bell schedules, and background music with time-based automation.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'Multiple Inputs',
      description: 'Support for microphones, music players, emergency systems, and IP-based audio sources.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaBullhorn,
      title: 'IP Integration',
      description: 'Network-based PA systems allowing announcements from anywhere via IP phones or software.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'Emergency Communications',
      description: 'During emergencies, PA systems are critical for evacuation instructions. Clear, immediate communication can save lives by directing people to safety and preventing panic.',
    },
    {
      icon: FaShieldAlt,
      title: 'Operational Efficiency',
      description: 'PA systems improve operations in schools (class bells), factories (shift changes), and retail (customer announcements). Reduces need for manual notifications and improves coordination.',
    },
    {
      icon: FaChartLine,
      title: 'Customer Experience',
      description: 'In retail and hospitality, PA systems enhance customer experience with announcements, promotions, and background music. 73% of customers prefer stores with pleasant audio environments.',
    },
    {
      icon: FaRocket,
      title: 'Compliance',
      description: 'Many facilities require PA systems for safety compliance. Airports, hospitals, and schools must have emergency communication systems per regulatory requirements.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'Acoustic Analysis',
      description: 'Assess room acoustics, ambient noise levels, and coverage requirements for optimal speaker placement.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'System Design',
      description: 'Design zone layout, select appropriate speakers and amplifiers, and plan control interfaces.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Installation',
      description: 'Professional installation of speakers, amplifiers, control panels, and integration with other systems.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Testing & Training',
      description: 'Audio testing, emergency drills, and staff training on system operation and maintenance.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaUniversity,
      name: 'Educational Institutions',
      description: 'School bell systems, classroom announcements, and emergency notifications for campuses.',
    },
    {
      icon: FaStore,
      name: 'Retail & Malls',
      description: 'Customer announcements, promotional messages, and background music for shopping centers.',
    },
    {
      icon: FaPlane,
      name: 'Transportation',
      description: 'Flight announcements, platform information, and emergency communications for airports and stations.',
    },
    {
      icon: FaHospital,
      name: 'Healthcare',
      description: 'Hospital paging systems, code announcements, and patient communication systems.',
    },
    {
      icon: FaBuilding,
      name: 'Corporate Offices',
      description: 'Office announcements, meeting notifications, and emergency evacuation instructions.',
    },
    {
      icon: FaIndustry,
      name: 'Manufacturing',
      description: 'Shift change bells, safety announcements, and emergency alerts for industrial facilities.',
    },
  ]

  return (
    <ServicePageLayout
      title="Public Address (PA) Systems"
      subtitle="Audio Communication"
      description="Professional PA systems for announcements, emergency communications, and background music. Clear audio coverage for any facility size."
      heroIcon={FaBullhorn}
      heroImage="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why PA Systems Matter"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
