'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Zap, 
  Cpu, 
  Shield, 
  Factory,
  Microscope,
  Beaker,
  Settings,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Download,
  ExternalLink,
  Gauge,
  Atom,
  FlaskConical,
  Wrench,
  BarChart3,
  Monitor,
  Database,
  Wifi,
  Cloud,
  Lock
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ParallaxSection from '@/components/ParallaxSection';

export default function Technologies() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const gasCarburizingFeatures = [
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "Real-time Process Monitoring",
      description: "Advanced sensors and IoT integration for continuous monitoring of temperature, carbon potential, and gas flow rates."
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "AI-Powered Optimization",
      description: "Machine learning algorithms that optimize process parameters for maximum efficiency and quality output."
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Comprehensive Data Analytics",
      description: "Advanced analytics dashboard with predictive maintenance and quality control insights."
    },
    {
      icon: <Wifi className="w-6 h-6" />,
      title: "Remote Access & Control",
      description: "Secure cloud-based platform for remote monitoring and control from anywhere in the world."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Quality Assurance Systems",
      description: "Automated quality control with statistical process control and defect prediction."
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Cybersecurity Integration",
      description: "Enterprise-grade security protocols to protect industrial control systems and data."
    }
  ];

  const siliconCarbideSpecs = [
    { parameter: "Purity Level", value: "99.5% - 99.9%", icon: <Atom className="w-5 h-5" /> },
    { parameter: "Production Capacity", value: "500-5000 kg/day", icon: <Factory className="w-5 h-5" /> },
    { parameter: "Energy Efficiency", value: "40% improvement", icon: <Zap className="w-5 h-5" /> },
    { parameter: "Environmental Impact", value: "60% reduction in emissions", icon: <Shield className="w-5 h-5" /> },
    { parameter: "Automation Level", value: "Fully automated", icon: <Settings className="w-5 h-5" /> },
    { parameter: "Quality Control", value: "Real-time monitoring", icon: <Gauge className="w-5 h-5" /> }
  ];

  const boronCarbideApplications = [
    {
      title: "Defense & Aerospace",
      description: "Ultra-hard ceramic materials for armor plating and aerospace components",
      icon: <Shield className="w-8 h-8" />,
      applications: ["Body armor", "Vehicle armor", "Aircraft components", "Ballistic protection"]
    },
    {
      title: "Nuclear Industry",
      description: "Neutron absorbing materials for nuclear reactor control systems",
      icon: <Atom className="w-8 h-8" />,
      applications: ["Control rods", "Neutron shielding", "Reactor components", "Safety systems"]
    },
    {
      title: "Industrial Applications",
      description: "Wear-resistant components for extreme industrial environments",
      icon: <Factory className="w-8 h-8" />,
      applications: ["Cutting tools", "Abrasives", "Wear plates", "Nozzles"]
    },
    {
      title: "Research & Development",
      description: "Advanced materials research and specialized applications",
      icon: <Microscope className="w-8 h-8" />,
      applications: ["Material testing", "Research samples", "Prototype development", "Custom solutions"]
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Raw Material Preparation",
      description: "High-purity raw materials are carefully selected and prepared using advanced purification techniques.",
      icon: <Beaker className="w-8 h-8" />
    },
    {
      step: "02",
      title: "Controlled Synthesis",
      description: "Precise temperature and atmosphere control during the synthesis process ensures optimal product quality.",
      icon: <Settings className="w-8 h-8" />
    },
    {
      step: "03",
      title: "Quality Testing",
      description: "Comprehensive testing including XRD, SEM, and chemical analysis to verify product specifications.",
      icon: <FlaskConical className="w-8 h-8" />
    },
    {
      step: "04",
      title: "Final Processing",
      description: "Final processing steps including sizing, packaging, and quality certification for delivery.",
      icon: <CheckCircle className="w-8 h-8" />
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      <Header />

      {/* Hero Section */}
      <section id="technologies-hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 industrial-grid opacity-30" />
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-gradient font-light tracking-wide">Our</span>
              <br />
              <span className="text-white font-semibold">Technologies</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Cutting-edge solutions in <span className="text-blue-400 font-semibold">Gas Carburizing</span>, 
              <span className="text-green-400 font-semibold"> Silicon Carbide</span>, and 
              <span className="text-purple-400 font-semibold"> Boron Carbide</span> production 
              technologies that set new industry standards.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2 font-orbitron">Advanced</div>
              <div className="text-gray-400">Gas Carburizing</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2 font-orbitron">High-Purity</div>
              <div className="text-gray-400">Silicon Carbide</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2 font-orbitron">Ultra-Hard</div>
              <div className="text-gray-400">Boron Carbide</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gas Carburizing Section */}
      <ParallaxSection offset={100}>
        <section id="gas-carburizing" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-cyan-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                <span className="text-gradient">Gas Carburizing</span> Technology
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Revolutionary software-controlled gas carburizing systems that deliver precise carbon control, 
                energy efficiency, and environmental sustainability for the steel and automotive industries.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="gradient-blur rounded-3xl p-8 md:p-12 mb-12"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mr-4">
                      <Zap className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white font-orbitron">Smart Control System</h3>
                      <p className="text-blue-400">Industry 4.0 Ready Solution</p>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-8 leading-relaxed">
                    Our Gas Carburizing Software represents a breakthrough in heat treatment technology, 
                    combining advanced process control with environmental sustainability. The system 
                    provides real-time monitoring, predictive analytics, and automated optimization 
                    for superior results.
                  </p>

                  <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                    >
                      <Download className="w-5 h-5 mr-2" />
                      Technical Specifications
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center px-6 py-3 border-2 border-gray-600 rounded-xl font-semibold hover:border-white hover:bg-white/10 transition-all duration-300"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      Request Demo
                    </motion.button>
                  </div>
                </div>

                <div className="relative">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-2xl"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20" />
                    <div className="absolute inset-4 border-2 border-gray-600 rounded-xl bg-gray-900/50 backdrop-blur-sm">
                      <div className="p-6 h-full flex flex-col justify-center items-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mb-4"
                        >
                          <Gauge className="w-12 h-12 text-white" />
                        </motion.div>
                        <p className="text-center text-gray-300">
                          Real-time Process Control
                          <br />
                          <span className="text-blue-400 font-semibold">Live Dashboard</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gasCarburizingFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-xl p-6 group cursor-pointer"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300">
                    <div className="text-white">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-sm group-hover:text-gray-200 transition-colors">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Silicon Carbide Production Section */}
      <ParallaxSection offset={75}>
        <section id="silicon-carbide-production" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/20 to-emerald-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                <span className="text-gradient">Silicon Carbide</span> Production
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Advanced manufacturing systems for high-purity silicon carbide production with 
                exceptional energy efficiency and environmental sustainability.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-3xl font-bold text-white mb-6 font-orbitron">
                  Technical Specifications
                </h3>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  Our silicon carbide production technology delivers industry-leading purity levels 
                  while maintaining cost-effectiveness and environmental responsibility. The system 
                  incorporates advanced process control and automation for consistent quality output.
                </p>

                <div className="space-y-4">
                  {siliconCarbideSpecs.map((spec, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 gradient-blur rounded-xl hover:bg-gray-800/30 transition-all duration-300"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                          <div className="text-white">
                            {spec.icon}
                          </div>
                        </div>
                        <span className="text-gray-300 font-medium">{spec.parameter}</span>
                      </div>
                      <span className="text-green-400 font-semibold">{spec.value}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="aspect-square bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-3xl overflow-hidden">
                  <div className="absolute inset-0 industrial-grid opacity-30" />
                  <div className="absolute inset-8 gradient-blur rounded-2xl flex items-center justify-center">
                    <div className="text-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="w-32 h-32 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        <Atom className="w-16 h-16 text-white" />
                      </motion.div>
                      <h3 className="text-2xl font-bold text-white mb-2 font-orbitron">SiC Production</h3>
                      <p className="text-gray-300">High-Purity Manufacturing</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Process Steps */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-16"
            >
              <h3 className="text-3xl font-bold text-center text-white mb-12 font-orbitron">
                Production Process
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {processSteps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="text-center group cursor-pointer"
                  >
                    <div className="relative mb-6">
                      <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-all duration-300">
                        <div className="text-white">
                          {step.icon}
                        </div>
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center border-2 border-green-500">
                        <span className="text-green-400 font-bold text-sm">{step.step}</span>
                      </div>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-3 group-hover:text-green-400 transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-gray-300 text-sm group-hover:text-gray-200 transition-colors">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </ParallaxSection>

      {/* Boron Carbide Production Section */}
      <ParallaxSection offset={50}>
        <section id="boron-carbide-production" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-pink-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                <span className="text-gradient">Boron Carbide</span> Production
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Specialized technology for producing ultra-hard boron carbide materials for defense, 
                nuclear, and high-performance industrial applications.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="gradient-blur rounded-3xl p-8 md:p-12 mb-16"
            >
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-white mb-4 font-orbitron">
                  Ultra-Hard Ceramic Material
                </h3>
                <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
                  Boron carbide (B₄C) is one of the hardest materials known, ranking third after diamond 
                  and cubic boron nitride. Our advanced production technology ensures consistent quality 
                  and purity for critical applications.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="space-y-6">
                  <h4 className="text-2xl font-semibold text-white mb-4">Key Properties</h4>
                  <div className="space-y-4">
                    {[
                      { property: "Hardness", value: "9.3 Mohs scale", icon: <Shield className="w-5 h-5" /> },
                      { property: "Density", value: "2.52 g/cm³", icon: <Atom className="w-5 h-5" /> },
                      { property: "Melting Point", value: "2,763°C", icon: <Zap className="w-5 h-5" /> },
                      { property: "Neutron Absorption", value: "High cross-section", icon: <Microscope className="w-5 h-5" /> }
                    ].map((prop, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                            <div className="text-white">
                              {prop.icon}
                            </div>
                          </div>
                          <span className="text-gray-300">{prop.property}</span>
                        </div>
                        <span className="text-purple-400 font-semibold">{prop.value}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="aspect-square bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                      className="w-32 h-32 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center"
                    >
                      <Atom className="w-16 h-16 text-white" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Applications */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-3xl font-bold text-center text-white mb-12 font-orbitron">
                Applications & Industries
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                {boronCarbideApplications.map((application, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="gradient-blur rounded-2xl p-8 group cursor-pointer"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300">
                      <div className="text-white">
                        {application.icon}
                      </div>
                    </div>
                    <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">
                      {application.title}
                    </h4>
                    <p className="text-gray-300 mb-6 group-hover:text-gray-200 transition-colors">
                      {application.description}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {application.applications.map((app, appIndex) => (
                        <div key={appIndex} className="flex items-center text-gray-400 text-sm">
                          <CheckCircle className="w-4 h-4 text-purple-400 mr-2" />
                          {app}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </ParallaxSection>

      <Footer />
    </div>
  );
}