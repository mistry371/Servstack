'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaBell, FaRocket, FaShieldAlt, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaBuilding, FaHospital, FaUniversity, FaIndustry, FaStore, FaHotel } from 'react-icons/fa'

export default function FireAlarm() {
  const benefits = [
    {
      icon: FaRocket,
      title: 'Early Detection',
      description: 'Advanced smoke, heat, and flame detectors providing earliest possible warning of fire hazards.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Life Safety',
      description: 'Compliant with NFPA, NBC, and local fire codes ensuring maximum protection for occupants.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Intelligent Systems',
      description: 'Addressable fire alarm panels identifying exact location of fire for faster emergency response.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: '24/7 Monitoring',
      description: 'Central monitoring station with automatic alerts to fire department and building management.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'Mass Notification',
      description: 'Integrated voice evacuation systems providing clear instructions during emergencies.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaBell,
      title: 'Integration Ready',
      description: 'Integrates with building management, access control, and HVAC for coordinated emergency response.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'Life Safety',
      description: 'Fire kills 3,000+ people annually in India. Early detection saves lives. Fire alarm systems provide critical minutes needed for safe evacuation, reducing casualties by up to 80%.',
    },
    {
      icon: FaShieldAlt,
      title: 'Property Protection',
      description: 'Fire causes billions in property damage yearly. Early detection and automatic alerts to fire services minimize damage. Buildings with fire alarms have 50% less fire damage.',
    },
    {
      icon: FaChartLine,
      title: 'Legal Compliance',
      description: 'Fire alarm systems are mandatory for commercial buildings under NBC 2016. Non-compliance results in fines, closure orders, and liability in case of incidents.',
    },
    {
      icon: FaRocket,
      title: 'Insurance Benefits',
      description: 'Insurance companies offer 10-30% premium discounts for buildings with certified fire alarm systems. ROI is achieved through reduced premiums and prevented losses.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'Risk Assessment',
      description: 'Evaluate building layout, occupancy, fire hazards, and compliance requirements to design appropriate system.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'System Design',
      description: 'Design detector placement, panel locations, and notification devices per NFPA standards and local codes.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Installation',
      description: 'Professional installation of detectors, panels, sounders, and integration with building systems.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Testing & Maintenance',
      description: 'Regular testing, inspection, and maintenance ensuring system reliability and code compliance.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaBuilding,
      name: 'Commercial Buildings',
      description: 'Fire alarm systems for offices, malls, and commercial complexes with multi-zone coverage.',
    },
    {
      icon: FaHospital,
      name: 'Healthcare',
      description: 'Hospital-grade fire detection with special requirements for patient safety and evacuation.',
    },
    {
      icon: FaUniversity,
      name: 'Educational',
      description: 'School and university fire alarms with mass notification for safe student evacuation.',
    },
    {
      icon: FaIndustry,
      name: 'Industrial',
      description: 'Specialized fire detection for factories, warehouses, and hazardous material storage.',
    },
    {
      icon: FaStore,
      name: 'Retail',
      description: 'Fire alarm systems for shopping centers, stores, and public spaces with high occupancy.',
    },
    {
      icon: FaHotel,
      name: 'Hospitality',
      description: 'Hotel fire alarm systems with in-room detection and guest notification capabilities.',
    },
  ]

  return (
    <ServicePageLayout
      title="Fire Alarm Systems"
      subtitle="Life Safety Systems"
      description="Intelligent fire detection and alarm systems with 24/7 monitoring. Protect lives and property with early warning and automatic emergency response."
      heroIcon={FaBell}
      heroImage="https://images.unsplash.com/photo-1563906267088-b029e7101114?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why Fire Alarm Systems Matter"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
