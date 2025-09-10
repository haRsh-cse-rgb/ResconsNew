'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Microscope, 
  FlaskConical, 
  Beaker,
  Atom,
  TrendingUp,
  BookOpen,
  Users,
  Award,
  Lightbulb,
  Target,
  Zap,
  Factory,
  Shield,
  Database,
  BarChart3,
  Settings,
  Cpu,
  Globe,
  CheckCircle,
  ArrowRight,
  Calendar,
  User,
  ExternalLink,
  Download
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ParallaxSection from '@/components/ParallaxSection';

export default function Research() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const fundamentalResearch = [
    {
      title: "Materials Science & Engineering",
      description: "Advanced research in materials properties, phase transformations, and microstructural analysis",
      icon: <Atom className="w-8 h-8" />,
      areas: ["Crystal structure analysis", "Phase diagram studies", "Thermodynamic modeling", "Kinetic studies"],
      color: "from-blue-500 to-cyan-600"
    },
    {
      title: "Heat Treatment Fundamentals",
      description: "Deep understanding of heat treatment processes and their effects on material properties",
      icon: <Zap className="w-8 h-8" />,
      areas: ["Diffusion mechanisms", "Transformation kinetics", "Microstructure evolution", "Property optimization"],
      color: "from-orange-500 to-red-600"
    },
    {
      title: "Carbide Formation Mechanisms",
      description: "Fundamental studies on carbide nucleation, growth, and stability in various systems",
      icon: <Microscope className="w-8 h-8" />,
      areas: ["Nucleation theory", "Growth kinetics", "Thermodynamic stability", "Interface phenomena"],
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "Environmental Chemistry",
      description: "Research on sustainable processes and environmental impact reduction in industrial applications",
      icon: <Shield className="w-8 h-8" />,
      areas: ["Green chemistry", "Waste minimization", "Energy efficiency", "Life cycle analysis"],
      color: "from-purple-500 to-pink-600"
    }
  ];

  const appliedResearch = [
    {
      title: "Gas Carburizing Optimization",
      description: "Development of advanced control algorithms and process optimization techniques",
      icon: <Settings className="w-8 h-8" />,
      technologies: ["AI-based control", "Process modeling", "Real-time optimization", "Quality prediction"],
      impact: "40% reduction in processing time",
      color: "from-blue-500 to-purple-600"
    },
    {
      title: "Silicon Carbide Synthesis",
      description: "Novel approaches to high-purity silicon carbide production with improved efficiency",
      icon: <Factory className="w-8 h-8" />,
      technologies: ["Advanced synthesis", "Purity enhancement", "Energy optimization", "Waste reduction"],
      impact: "99.9% purity achievement",
      color: "from-green-500 to-blue-600"
    },
    {
      title: "Boron Carbide Applications",
      description: "Expanding applications of boron carbide in defense, nuclear, and industrial sectors",
      icon: <Target className="w-8 h-8" />,
      technologies: ["Application development", "Performance testing", "Custom formulations", "Quality assurance"],
      impact: "New market segments",
      color: "from-purple-500 to-indigo-600"
    },
    {
      title: "Process Automation",
      description: "Integration of Industry 4.0 technologies in materials processing and manufacturing",
      icon: <Cpu className="w-8 h-8" />,
      technologies: ["IoT integration", "Machine learning", "Predictive maintenance", "Digital twins"],
      impact: "60% efficiency improvement",
      color: "from-amber-500 to-orange-600"
    }
  ];

  const currentProjects = [
    {
      title: "Smart Gas Carburizing System",
      description: "Development of AI-powered gas carburizing control system with predictive capabilities",
      status: "In Progress",
      completion: 75,
      team: "Dr. Rajesh Kumar, 3 Research Associates",
      timeline: "Jan 2024 - Dec 2024",
      funding: "₹50 Lakhs",
      objectives: [
        "Develop machine learning algorithms for process optimization",
        "Implement real-time quality prediction system",
        "Create user-friendly interface for operators",
        "Validate system performance in industrial settings"
      ]
    },
    {
      title: "Sustainable Silicon Carbide Production",
      description: "Research on environmentally friendly silicon carbide manufacturing processes",
      status: "Planning",
      completion: 25,
      team: "Dr. Priya Sharma, 2 PhD Students",
      timeline: "Mar 2024 - Feb 2025",
      funding: "₹35 Lakhs",
      objectives: [
        "Reduce energy consumption by 30%",
        "Minimize waste generation",
        "Develop recycling processes for by-products",
        "Scale up to pilot plant level"
      ]
    },
    {
      title: "Advanced Boron Carbide Composites",
      description: "Development of boron carbide-based composite materials for specialized applications",
      status: "Research",
      completion: 40,
      team: "Prof. Govind S. Gupta, 4 Researchers",
      timeline: "Jun 2024 - May 2025",
      funding: "₹75 Lakhs",
      objectives: [
        "Develop new composite formulations",
        "Characterize mechanical properties",
        "Test performance in target applications",
        "Establish manufacturing protocols"
      ]
    }
  ];

  const researchMetrics = [
    { metric: "Active Projects", value: "12", icon: <FlaskConical className="w-6 h-6" /> },
    { metric: "Research Papers", value: "45+", icon: <BookOpen className="w-6 h-6" /> },
    { metric: "Patents Filed", value: "8", icon: <Award className="w-6 h-6" /> },
    { metric: "Collaborations", value: "15", icon: <Users className="w-6 h-6" /> }
  ];

  const publications = [
    {
      title: "Advanced Gas Carburizing: Process Optimization and Control",
      authors: "Govind S. Gupta, Rajesh Kumar, Priya Sharma",
      journal: "Materials Science and Engineering A",
      year: "2024",
      impact: "High Impact Factor",
      type: "Research Article"
    },
    {
      title: "Sustainable Silicon Carbide Production: A Green Chemistry Approach",
      authors: "Priya Sharma, Govind S. Gupta",
      journal: "Journal of Cleaner Production",
      year: "2024",
      impact: "Q1 Journal",
      type: "Research Article"
    },
    {
      title: "Boron Carbide Composites for Defense Applications",
      authors: "Govind S. Gupta, et al.",
      journal: "Defence Technology",
      year: "2023",
      impact: "Industry Focused",
      type: "Review Article"
    },
    {
      title: "Industry 4.0 in Materials Processing: Challenges and Opportunities",
      authors: "Rajesh Kumar, Govind S. Gupta",
      journal: "Computers & Industrial Engineering",
      year: "2023",
      impact: "High Citations",
      type: "Review Article"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      <Header />

      {/* Hero Section */}
      <section id="research-hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 industrial-grid opacity-30" />
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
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
              <span className="text-gradient font-light tracking-wide">Research &</span>
              <br />
              <span className="text-white font-semibold">Development</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Pioneering research in <span className="text-blue-400 font-semibold">materials science</span>, 
              <span className="text-green-400 font-semibold"> sustainable technologies</span>, and 
              <span className="text-purple-400 font-semibold"> industrial innovation</span> 
              supported by IISc Bangalore's world-class research infrastructure.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16"
          >
            {researchMetrics.map((metric, index) => (
              <motion.div
                key={metric.metric}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white">
                    {metric.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-2 font-orbitron">{metric.value}</div>
                <div className="text-gray-400">{metric.metric}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Fundamental Research Section */}
      <ParallaxSection offset={100}>
        <section id="fundamental-research" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                <span className="text-gradient">Fundamental</span> Research
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Our fundamental research focuses on understanding the basic principles and mechanisms 
                underlying materials science, heat treatment processes, and sustainable manufacturing technologies.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {fundamentalResearch.map((research, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-2xl p-8 group cursor-pointer"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${research.color} rounded-2xl mb-6 group-hover:scale-110 transition-all duration-300`}>
                    <div className="text-white">
                      {research.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                    {research.title}
                  </h3>
                  <p className="text-gray-300 mb-6 group-hover:text-gray-200 transition-colors">
                    {research.description}
                  </p>
                  <div className="space-y-2">
                    <h4 className="text-white font-semibold mb-3">Research Areas:</h4>
                    {research.areas.map((area, areaIndex) => (
                      <div key={areaIndex} className="flex items-center text-gray-400 text-sm">
                        <CheckCircle className="w-4 h-4 text-blue-400 mr-2" />
                        {area}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Applied Research Section */}
      <ParallaxSection offset={75}>
        <section id="applied-research" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/20 to-blue-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                <span className="text-gradient">Applied</span> Research
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Translating fundamental research into practical solutions for industry challenges, 
                focusing on process optimization, technology development, and commercial applications.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {appliedResearch.map((research, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-2xl p-8 group cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${research.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300`}>
                      <div className="text-white">
                        {research.icon}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-green-400 font-semibold text-sm">Impact</div>
                      <div className="text-white font-bold">{research.impact}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-green-400 transition-colors">
                    {research.title}
                  </h3>
                  <p className="text-gray-300 mb-6 group-hover:text-gray-200 transition-colors">
                    {research.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="text-white font-semibold mb-3">Key Technologies:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {research.technologies.map((tech, techIndex) => (
                        <div key={techIndex} className="flex items-center text-gray-400 text-sm">
                          <TrendingUp className="w-4 h-4 text-green-400 mr-2" />
                          {tech}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Current Research Section */}
      <ParallaxSection offset={50}>
        <section id="current-research" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-pink-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                <span className="text-gradient">Current</span> Research Projects
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Ongoing research initiatives that are shaping the future of sustainable industrial technologies 
                and advancing the state-of-the-art in materials processing.
              </p>
            </motion.div>

            <div className="space-y-12">
              {currentProjects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="gradient-blur rounded-2xl p-8 hover:bg-gray-800/30 transition-all duration-300"
                >
                  <div className="grid lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                          <p className="text-gray-300 mb-4">{project.description}</p>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          project.status === 'In Progress' ? 'bg-blue-500/20 text-blue-400' :
                          project.status === 'Planning' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-green-500/20 text-green-400'
                        }`}>
                          {project.status}
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <div className="flex items-center text-gray-400 mb-2">
                            <User className="w-4 h-4 mr-2" />
                            <span className="text-sm">Team</span>
                          </div>
                          <p className="text-white font-medium">{project.team}</p>
                        </div>
                        <div>
                          <div className="flex items-center text-gray-400 mb-2">
                            <Calendar className="w-4 h-4 mr-2" />
                            <span className="text-sm">Timeline</span>
                          </div>
                          <p className="text-white font-medium">{project.timeline}</p>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-white font-semibold mb-3">Project Objectives:</h4>
                        <div className="space-y-2">
                          {project.objectives.map((objective, objIndex) => (
                            <div key={objIndex} className="flex items-start text-gray-300 text-sm">
                              <Target className="w-4 h-4 text-purple-400 mr-2 mt-0.5 flex-shrink-0" />
                              {objective}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-400 text-sm">Progress</span>
                          <span className="text-white font-semibold">{project.completion}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${project.completion}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center text-gray-400 mb-2">
                          <Database className="w-4 h-4 mr-2" />
                          <span className="text-sm">Funding</span>
                        </div>
                        <p className="text-white font-bold text-lg">{project.funding}</p>
                      </div>

                      <div className="flex space-x-3">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                        >
                          View Details
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 border border-gray-600 rounded-lg font-semibold text-sm hover:border-white hover:bg-white/10 transition-all duration-300"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Publications Section */}
      <ParallaxSection offset={25}>
        <section id="publications" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                Recent <span className="text-gradient">Publications</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Our research contributions to the scientific community through peer-reviewed publications 
                in leading international journals.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {publications.map((publication, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-xl p-6 group cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-blue-400 font-semibold text-sm">{publication.year}</div>
                      <div className="text-gray-400 text-xs">{publication.type}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {publication.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-2">{publication.authors}</p>
                  <p className="text-gray-300 text-sm mb-4 italic">{publication.journal}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs font-semibold">
                      {publication.impact}
                    </span>
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-600 transition-all duration-300"
                      >
                        <Download className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-600 transition-all duration-300"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center mt-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
              >
                <span className="flex items-center">
                  View All Publications
                  <ArrowRight className="w-5 h-5 ml-2" />
                </span>
              </motion.button>
            </motion.div>
          </div>
        </section>
      </ParallaxSection>

      <Footer />
    </div>
  );
}