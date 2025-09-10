'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import dynamic from 'next/dynamic';
import { 
  ArrowRight, 
  Play, 
  Zap, 
  Cpu, 
  Shield, 
  Gauge, 
  Award, 
  Users,
  ChevronRight,
  Download,
  ExternalLink,
  Microscope,
  Factory,
  Beaker
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ParallaxSection from '@/components/ParallaxSection';

// Dynamically import Prism to avoid SSR issues
const Prism = dynamic(() => import('@/components/ui/Prism'), {
  ssr: false,
});

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Advanced Gas Carburizing",
      description: "Revolutionary software for precise gas carburizing control and monitoring",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Silicon Carbide Production",
      description: "Cutting-edge technology for high-quality silicon carbide manufacturing",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Gauge className="w-8 h-8" />,
      title: "Boron Carbide Solutions",
      description: "Specialized systems for boron carbide production and quality control",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: <Microscope className="w-8 h-8" />,
      title: "Research & Development",
      description: "Continuous innovation in materials science and industrial processes",
      color: "from-green-500 to-emerald-500"
    }
  ];

  const stats = [
    { value: "2024", label: "Established", icon: <Award className="w-6 h-6" /> },
    { value: "IISc", label: "Bangalore Support", icon: <Users className="w-6 h-6" /> },
    { value: "100%", label: "Sustainable Solutions", icon: <Shield className="w-6 h-6" /> },
    { value: "7+", label: "Specialized Technologies", icon: <Factory className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      <Header />

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 industrial-grid opacity-20" />
        
        {/* Prism Background */}
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <div style={{ width: '100%', height: '100vh', position: 'absolute', top: 0, left: 0 }}>
            <Prism
              animationType="rotate"
              timeScale={0.3}
              height={6.0}
              baseWidth={9.0}
              scale={3}
              hueShift={100}
              colorFrequency={0.9}
              noise={0.1}
              glow={0.7}
            />
          </div>
        </motion.div>
        
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gray-900/40 z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            {/* <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30 mb-6"
            >
              {/* <Zap className="w-4 h-4 mr-2 text-blue-400" />
              <span className="text-sm font-medium">Advanced Industrial Solutions</span> */}
            {/* </motion.div> */} 

            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold mt-16 font-montserrat tracking-tight">
              <span className="text-gradient font-extrabold">RESCONS</span>
              <br />
              <span className="text-white font-bold">Solutions</span>
            </h1>
            {/* <p className="text-lg md:text-xl text-gray-300 mb-2 font-poppins font-light tracking-wide">
              Private Limited
            </p> */}
            
            {/* <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-4xl mx-auto leading-relaxed font-poppins font-medium">
              A newly incubating company supported by the premier 
              <span className="text-green-400 font-semibold"> Indian Institute of Science (IISc), Bangalore</span>, 
              pioneering environmentally sustainable solutions for industrial excellence.
            </p> */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full font-semibold text-lg shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 font-poppins"
            >
              <span className="flex items-center">
                Explore Gas Carburizing Software
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 border-2 border-gray-600 rounded-full font-semibold text-lg hover:border-white hover:bg-white/10 transition-all duration-300 font-poppins backdrop-blur-sm"
            >
              <span className="flex items-center">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </span>
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-10"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-blue-400">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-2 font-montserrat">{stat.value}</div>
                <div className="text-sm font-poppins">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <motion.div
  animate={{ y: [0, 10, 0] }}
  transition={{ duration: 2, repeat: Infinity }}
  className="w-6 h-10 border-2 border-white rounded-full flex justify-center"
>
  <motion.div
    animate={{ y: [0, 16, 0] }}
    transition={{ duration: 2, repeat: Infinity }}
    className="w-1 h-3 bg-white rounded-full mt-2"
  />
</motion.div>

        </motion.div>
      </section>

      {/* Gas Carburizing Software Highlight */}
      <ParallaxSection offset={100}>
        <section className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                <span className="text-gradient font-montserrat">Gas Carburizing</span> Software
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Revolutionary software solution that transforms gas carburizing processes with 
                precision control, real-time monitoring, and intelligent optimization.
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
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4">
                      <Cpu className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white font-orbitron">Advanced Control System</h3>
                      <p className="text-blue-400 font-poppins">Industry 4.0 Ready</p>
                    </div>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {[
                      "Real-time process monitoring and control",
                      "AI-powered optimization algorithms",
                      "Comprehensive data analytics and reporting",
                      "Remote access and mobile compatibility",
                      "Integration with existing systems"
                    ].map((feature, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex items-center text-gray-300"
                      >
                        <ChevronRight className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 font-poppins"
                    >
                      <Download className="w-5 h-5 mr-2" />
                      Download Brochure
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center justify-center px-6 py-3 border-2 border-gray-600 rounded-xl font-semibold hover:border-white hover:bg-white/10 transition-all duration-300 font-poppins"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      Live Demo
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
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
                    <div className="absolute inset-4 border-2 border-gray-600 rounded-xl bg-gray-900/50 backdrop-blur-sm">
                      <div className="p-6 h-full flex flex-col justify-center items-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4"
                        >
                          <Gauge className="w-12 h-12 text-white" />
                        </motion.div>
                        <p className="text-center text-gray-300">
                          Interactive Software Demo
                          <br />
                          <span className="text-blue-400 font-semibold">Coming Soon</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </ParallaxSection>

      {/* Features Section */}
      <ParallaxSection offset={75}>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                Our <span className="text-gradient font-montserrat">Technologies</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Cutting-edge solutions across multiple industrial domains, 
                driving innovation and excellence in materials engineering.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-2xl p-8 group cursor-pointer"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl mb-6 group-hover:scale-110 transition-all duration-300`}>
                    <div className="text-white">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                    <span className="font-montserrat">{feature.title}</span>
                  </h3>
                  <p className="text-gray-300 group-hover:text-gray-200 transition-colors">
                    {feature.description}
                  </p>
                  <div className="flex items-center mt-6 text-blue-400 group-hover:text-blue-300 transition-colors">
                    <span className="font-semibold">Learn More</span>
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Video Section */}
      <ParallaxSection offset={50}>
        <section className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-blue-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                See Our <span className="text-gradient font-montserrat">Technology</span> in Action
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Discover how our innovative solutions are transforming industrial processes worldwide.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative max-w-4xl mx-auto"
            >
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-24 h-24 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/20 hover:bg-white/20 transition-all duration-300"
                  >
                    <Play className="w-10 h-10 text-white ml-1" />
                  </motion.button>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-semibold text-lg">Company Overview</h3>
                      <p className="text-gray-300 text-sm">3:45 minutes</p>
                    </div>
                    <div className="flex space-x-3">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <Play className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </ParallaxSection>

      {/* About Section */}
      <ParallaxSection offset={100}>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                  About <span className="text-gradient font-montserrat">Rescons</span>
                </h2>
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  For over 25 years, Rescons Solutions has been at the forefront of industrial innovation, 
                  developing cutting-edge technologies that revolutionize manufacturing processes across the globe.
                </p>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Our expertise spans advanced materials engineering, precision manufacturing systems, 
                  and intelligent software solutions. We specialize in gas carburizing technology, 
                  carbide production systems, and comprehensive industrial automation.
                </p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="text-center p-4 gradient-blur rounded-xl">
                    <Beaker className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white font-montserrat">50+</div>
                    <div className="text-gray-400 text-sm font-poppins">Research Projects</div>
                  </div>
                  <div className="text-center p-4 gradient-blur rounded-xl">
                    <Factory className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-white font-montserrat">100+</div>
                    <div className="text-gray-400 text-sm font-poppins">Industrial Solutions</div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 font-poppins"
                >
                  Learn More About Us
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="aspect-square bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-3xl overflow-hidden">
                  <div className="absolute inset-0 industrial-grid opacity-30" />
                  <div className="absolute inset-8 gradient-blur rounded-2xl flex items-center justify-center">
                    <div className="text-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        <Zap className="w-16 h-16 text-white" />
                      </motion.div>
                      <h3 className="text-2xl font-bold text-white mb-2 font-montserrat">Innovation Hub</h3>
                      <p className="text-gray-300">Where Technology Meets Excellence</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </ParallaxSection>

      <Footer />
    </div>
  );
}