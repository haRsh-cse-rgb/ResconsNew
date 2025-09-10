'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { 
  Target, 
  Eye, 
  Package, 
  Rocket, 
  Users, 
  Award,
  Building2,
  Lightbulb,
  Globe,
  Leaf,
  Factory,
  Shield,
  ChevronRight,
  Star,
  TrendingUp,
  Zap,
  User,
  Mail,
  Linkedin,
  GraduationCap
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ParallaxSection from '@/components/ParallaxSection';

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const missionValues = [
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Environmental Sustainability",
      description: "Creating solutions that benefit present and future generations through eco-friendly technologies.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: "Industrial Innovation",
      description: "Revolutionizing manufacturing processes with cutting-edge technology and research-backed solutions.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Quality Assurance",
      description: "Delivering reliable, affordable, and sustainable solutions to iron, steel, and allied industries.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Impact",
      description: "Collaborating with industries worldwide to create positive societal and environmental impact.",
      color: "from-amber-500 to-orange-500"
    }
  ];

  const visionPoints = [
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Industry Leadership",
      description: "To become the global leader in sustainable industrial solutions and environmental technologies."
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Innovation Excellence",
      description: "To continuously innovate and develop breakthrough technologies that transform manufacturing processes."
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "Environmental Stewardship",
      description: "To set new standards for environmentally responsible industrial practices and sustainable development."
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: "Strategic Partnerships",
      description: "To build lasting partnerships with industries, research institutions, and communities worldwide."
    }
  ];

  const products = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Gas Carburizing Software",
      description: "Revolutionary software for precise gas carburizing control and monitoring with AI-powered optimization.",
      features: ["Real-time monitoring", "AI optimization", "Data analytics", "Remote access"],
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: "Silicon Carbide Production",
      description: "Advanced systems for high-quality silicon carbide manufacturing with environmental sustainability.",
      features: ["High purity output", "Energy efficient", "Automated control", "Quality assurance"],
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Boron Carbide Solutions",
      description: "Specialized technology for boron carbide production with precision engineering and quality control.",
      features: ["Precision engineering", "Quality control", "Sustainable process", "Cost effective"],
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Industrial Coating Systems",
      description: "Comprehensive solutions for Zn coating on pipes and other industrial coating applications.",
      features: ["Corrosion protection", "Uniform coating", "Process automation", "Quality testing"],
      color: "from-amber-500 to-orange-600"
    }
  ];

  const futureHorizons = [
    {
      year: "2024-2025",
      title: "Foundation & Growth",
      description: "Establishing core operations, expanding team, and launching flagship Gas Carburizing Software.",
      milestones: ["Team expansion", "Product launch", "First clients", "IISc collaboration"]
    },
    {
      year: "2025-2027",
      title: "Market Expansion",
      description: "Scaling operations, entering international markets, and developing new product lines.",
      milestones: ["International expansion", "New products", "Strategic partnerships", "R&D investments"]
    },
    {
      year: "2027-2030",
      title: "Industry Leadership",
      description: "Becoming the leading provider of sustainable industrial solutions globally.",
      milestones: ["Market leadership", "Global presence", "Innovation awards", "Sustainability goals"]
    }
  ];

  const clients = [
    { name: "Tata Steel", sector: "Steel Manufacturing", partnership: "Technology Integration" },
    { name: "JSW Steel", sector: "Iron & Steel", partnership: "Process Optimization" },
    { name: "SAIL", sector: "Steel Authority", partnership: "Sustainability Solutions" },
    { name: "Jindal Steel", sector: "Steel Production", partnership: "Advanced Systems" },
    { name: "RINL", sector: "Steel Manufacturing", partnership: "Environmental Solutions" },
    { name: "NMDC", sector: "Mining & Steel", partnership: "Industrial Automation" }
  ];

  const teamMembers = [
    {
      name: "Prof. Govind S. Gupta",
      position: "Founder & Managing Director",
      department: "Materials Engineering, IISc Bangalore",
      image: "/api/placeholder/300/300",
      bio: "Internationally renowned faculty at IISc with extensive experience in materials engineering and industrial processes.",
      expertise: ["Materials Engineering", "Industrial Processes", "Research & Development", "Sustainable Technologies"],
      social: {
        linkedin: "#",
        email: "govind@rescons.com"
      }
    },
    {
      name: "Dr. Rajesh Kumar",
      position: "Chief Technology Officer",
      department: "Software Development & AI",
      image: "/api/placeholder/300/300",
      bio: "Leading expert in industrial software development with focus on AI-powered optimization systems.",
      expertise: ["Software Architecture", "AI & Machine Learning", "Industrial Automation", "System Integration"],
      social: {
        linkedin: "#",
        email: "rajesh@rescons.com"
      }
    },
    {
      name: "Dr. Priya Sharma",
      position: "Head of Research",
      department: "Materials Science & Engineering",
      image: "/api/placeholder/300/300",
      bio: "Specialist in advanced materials research with focus on carbide production and sustainable manufacturing.",
      expertise: ["Materials Science", "Carbide Production", "Sustainable Manufacturing", "Quality Control"],
      social: {
        linkedin: "#",
        email: "priya@rescons.com"
      }
    },
    {
      name: "Amit Patel",
      position: "Operations Director",
      department: "Business Operations & Strategy",
      image: "/api/placeholder/300/300",
      bio: "Experienced operations leader with expertise in scaling technology companies and industrial partnerships.",
      expertise: ["Business Strategy", "Operations Management", "Partnership Development", "Market Expansion"],
      social: {
        linkedin: "#",
        email: "amit@rescons.com"
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      <Header />

      {/* Hero Section */}
      <section id="about-hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 industrial-grid opacity-30" />
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute top-20 left-10 w-72 h-72 bg-green-500/20 rounded-full blur-3xl"
        />
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-gradient font-light tracking-wide">About</span>
              <br />
              <span className="text-white font-semibold">RESCONS</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              A newly incubating company supported by the premier 
              <span className="text-green-400 font-semibold"> Indian Institute of Science (IISc), Bangalore</span>, 
              pioneering environmentally sustainable solutions for industrial excellence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2 font-mono">Feb 2024</div>
              <div className="text-gray-400">Established</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2 font-mono">IISc</div>
              <div className="text-gray-400">Bangalore Support</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-400 mb-2 font-mono">100%</div>
              <div className="text-gray-400">Sustainable Focus</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <ParallaxSection offset={100}>
        <section id="mission" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/20 to-blue-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our <span className="text-gradient">Mission</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                At Rescons Solutions, we believe in environmentally sustainable solutions that benefit 
                the present and future generations. By collaborating with small and large industries, 
                we aim to create a positive impact on society through innovative, affordable, and 
                sustainable technologies.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {missionValues.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-2xl p-8 group cursor-pointer"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl mb-6 group-hover:scale-110 transition-all duration-300`}>
                    <div className="text-white">
                      {value.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-green-400 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 group-hover:text-gray-200 transition-colors">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Vision Section */}
      <ParallaxSection offset={75}>
        <section id="vision" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our <span className="text-gradient">Vision</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                To be the global leader in sustainable industrial solutions, setting new standards 
                for environmental responsibility and technological innovation.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {visionPoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="flex items-start space-x-4 p-6 gradient-blur rounded-xl hover:bg-gray-800/30 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center">
                    <div className="text-white">
                      {point.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{point.title}</h3>
                    <p className="text-gray-300">{point.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Products Section */}
      <ParallaxSection offset={50}>
        <section id="products" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our <span className="text-gradient">Products</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Comprehensive solutions for Gas Carburising, Nitriding, Blast Furnace, DRI, 
                Silicon Carbide, Boron Carbide productions, and Zn coating applications.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {products.map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-2xl p-8 group cursor-pointer"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${product.color} rounded-2xl mb-6 group-hover:scale-110 transition-all duration-300`}>
                    <div className="text-white">
                      {product.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-gray-300 mb-6 group-hover:text-gray-200 transition-colors">
                    {product.description}
                  </p>
                  <ul className="space-y-2">
                    {product.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-400">
                        <ChevronRight className="w-4 h-4 text-green-400 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Future Horizons Section */}
      <ParallaxSection offset={100}>
        <section id="future-horizons" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Future <span className="text-gradient">Horizons</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Our strategic roadmap for growth, innovation, and global impact in sustainable industrial solutions.
              </p>
            </motion.div>

            <div className="space-y-12">
              {futureHorizons.map((horizon, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className="lg:w-1/2">
                    <div className="gradient-blur rounded-2xl p-8">
                      <div className="text-2xl font-bold text-blue-400 mb-2 font-mono">{horizon.year}</div>
                      <h3 className="text-3xl font-bold text-white mb-4">{horizon.title}</h3>
                      <p className="text-gray-300 mb-6 leading-relaxed">{horizon.description}</p>
                      <div className="grid grid-cols-2 gap-4">
                        {horizon.milestones.map((milestone, milestoneIndex) => (
                          <div key={milestoneIndex} className="flex items-center text-gray-400">
                            <Star className="w-4 h-4 text-amber-400 mr-2" />
                            {milestone}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-1/2">
                    <div className="aspect-square bg-gradient-to-br from-blue-500/20 to-green-500/20 rounded-3xl flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="w-32 h-32 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center"
                      >
                        <Rocket className="w-16 h-16 text-white" />
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Notable Clients Section */}
      <ParallaxSection offset={75}>
        <section id="notable-clients" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-blue-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Notable <span className="text-gradient">Clients</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Trusted by leading companies in iron, steel, and allied industries across India and beyond.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {clients.map((client, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="gradient-blur rounded-xl p-6 text-center group cursor-pointer"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {client.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-2">{client.sector}</p>
                  <p className="text-green-400 text-sm font-semibold">{client.partnership}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* The Team Section */}
      <ParallaxSection offset={50}>
        <section id="the-team" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                The <span className="text-gradient">Team</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Led by internationally renowned experts and supported by a team of dedicated professionals 
                committed to sustainable industrial innovation.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-2xl p-8 group"
                >
                  <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-all duration-300">
                        <User className="w-16 h-16 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                        {member.name}
                      </h3>
                      <p className="text-blue-400 font-semibold mb-1">{member.position}</p>
                      <p className="text-gray-400 text-sm mb-4">{member.department}</p>
                      <p className="text-gray-300 mb-4 leading-relaxed">{member.bio}</p>
                      
                      <div className="mb-4">
                        <h4 className="text-white font-semibold mb-2">Expertise:</h4>
                        <div className="flex flex-wrap gap-2">
                          {member.expertise.map((skill, skillIndex) => (
                            <span key={skillIndex} className="px-3 py-1 bg-gray-800 rounded-full text-xs text-gray-300">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-center md:justify-start space-x-4">
                        <motion.a
                          href={member.social.linkedin}
                          whileHover={{ scale: 1.1, y: -2 }}
                          className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white hover:bg-blue-500 transition-colors"
                        >
                          <Linkedin className="w-5 h-5" />
                        </motion.a>
                        <motion.a
                          href={`mailto:${member.social.email}`}
                          whileHover={{ scale: 1.1, y: -2 }}
                          className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center text-white hover:bg-gray-500 transition-colors"
                        >
                          <Mail className="w-5 h-5" />
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      <Footer />
    </div>
  );
}