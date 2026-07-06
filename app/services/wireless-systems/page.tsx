'use client'

import ServicePageLayout from '@/components/services/ServicePageLayout'
import { FaBroadcastTower, FaRocket, FaShieldAlt, FaClock, FaChartLine, FaUsers, FaClipboardList, FaLightbulb, FaCogs, FaCheckCircle, FaBuilding, FaIndustry, FaUniversity, FaLandmark, FaWarehouse, FaMountain } from 'react-icons/fa'

export default function WirelessSystems() {
  const benefits = [
    {
      icon: FaRocket,
      title: 'Long-Range Connectivity',
      description: 'Point-to-point wireless links spanning up to 50km with high-speed data transmission for remote locations.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Secure Transmission',
      description: 'Military-grade encryption and licensed frequency bands ensuring secure and interference-free communication.',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: FaChartLine,
      title: 'Cost-Effective',
      description: 'Eliminate expensive fiber optic installations. Wireless bridges provide connectivity at fraction of the cost.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: FaClock,
      title: 'Quick Deployment',
      description: 'Install and configure wireless links in days instead of months required for traditional wired connections.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaUsers,
      title: 'Mesh Networks',
      description: 'Self-healing mesh topology ensuring connectivity even if individual nodes fail, perfect for large areas.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaBroadcastTower,
      title: 'Weather Resistant',
      description: 'Industrial-grade equipment designed to operate in extreme temperatures, rain, and harsh environments.',
      color: 'from-indigo-500 to-indigo-600',
    },
  ]

  const whyMattersPoints = [
    {
      icon: FaLightbulb,
      title: 'Remote Connectivity',
      description: 'Many locations lack fiber infrastructure. Wireless systems provide high-speed connectivity to remote offices, warehouses, and facilities where cable installation is impossible or prohibitively expensive.',
    },
    {
      icon: FaShieldAlt,
      title: 'Disaster Recovery',
      description: 'Wireless links serve as backup connections when primary links fail. In disasters, wireless systems can be rapidly deployed to restore communications when infrastructure is damaged.',
    },
    {
      icon: FaChartLine,
      title: 'Temporary Installations',
      description: 'Construction sites, events, and temporary facilities need connectivity without permanent infrastructure. Wireless systems provide enterprise-grade connectivity that can be relocated as needed.',
    },
    {
      icon: FaRocket,
      title: 'Campus Connectivity',
      description: 'Connect multiple buildings across campuses without trenching. Wireless bridges link buildings up to 50km apart, perfect for universities, industrial parks, and corporate campuses.',
    },
  ]

  const processSteps = [
    {
      icon: FaClipboardList,
      title: 'Site Survey',
      description: 'Line-of-sight analysis, frequency planning, and interference assessment to ensure optimal wireless link performance.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: FaLightbulb,
      title: 'System Design',
      description: 'Select appropriate equipment, antenna types, and frequencies based on distance, bandwidth, and environmental conditions.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: FaCogs,
      title: 'Installation',
      description: 'Professional mounting of antennas, alignment for optimal signal, and configuration of radio equipment.',
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: FaCheckCircle,
      title: 'Monitoring',
      description: 'Continuous monitoring of link quality, signal strength, and automatic alerts for performance degradation.',
      color: 'from-green-500 to-green-600',
    },
  ]

  const industries = [
    {
      icon: FaBuilding,
      name: 'Corporate Campuses',
      description: 'Connect multiple buildings across large campuses without expensive fiber trenching.',
    },
    {
      icon: FaIndustry,
      name: 'Manufacturing',
      description: 'Link production facilities, warehouses, and offices across industrial parks.',
    },
    {
      icon: FaUniversity,
      name: 'Educational Institutions',
      description: 'Connect campus buildings, dormitories, and remote facilities with high-speed wireless.',
    },
    {
      icon: FaLandmark,
      name: 'Government',
      description: 'Secure wireless links for government facilities, emergency services, and public safety networks.',
    },
    {
      icon: FaWarehouse,
      name: 'Logistics',
      description: 'Connect warehouses, distribution centers, and logistics facilities for real-time tracking.',
    },
    {
      icon: FaMountain,
      name: 'Remote Locations',
      description: 'Provide connectivity to mining sites, oil fields, and remote facilities without infrastructure.',
    },
  ]

  return (
    <ServicePageLayout
      title="Wireless Communication Systems"
      subtitle="Long-Range Wireless"
      description="Advanced wireless infrastructure for point-to-point links, mesh networks, and long-range connectivity. Connect remote locations without cables."
      heroIcon={FaBroadcastTower}
      heroImage="https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=800&h=600&fit=crop"
      benefits={benefits}
      processSteps={processSteps}
      industries={industries}
      whyMattersTitle="Why Wireless Systems Matter"
      whyMattersPoints={whyMattersPoints}
    />
  )
}
