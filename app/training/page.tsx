'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  GraduationCap, 
  BookOpen, 
  Users,
  Award,
  Clock,
  Target,
  CheckCircle,
  ArrowRight,
  Calendar,
  MapPin,
  User,
  Star,
  Download,
  ExternalLink,
  Lightbulb,
  Wrench,
  BarChart3,
  Settings,
  Shield,
  Factory,
  Microscope,
  FlaskConical,
  Cpu,
  Globe,
  TrendingUp,
  FileText,
  Video,
  Headphones
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ParallaxSection from '@/components/ParallaxSection';

export default function Training() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const specializedTraining = [
    {
      title: "Advanced Gas Carburizing Technology",
      description: "Comprehensive training on gas carburizing processes, control systems, and optimization techniques",
      duration: "5 Days",
      level: "Advanced",
      participants: "15-20",
      icon: <Settings className="w-8 h-8" />,
      modules: [
        "Fundamentals of gas carburizing",
        "Process control and monitoring",
        "Software operation and maintenance",
        "Troubleshooting and optimization",
        "Safety protocols and best practices"
      ],
      color: "from-blue-500 to-cyan-600",
      price: "₹75,000",
      certification: "IISc Bangalore Certified"
    },
    {
      title: "Silicon Carbide Production Mastery",
      description: "In-depth training on silicon carbide manufacturing processes and quality control",
      duration: "4 Days",
      level: "Intermediate",
      participants: "12-18",
      icon: <Factory className="w-8 h-8" />,
      modules: [
        "SiC production fundamentals",
        "Raw material preparation",
        "Process optimization techniques",
        "Quality testing and analysis",
        "Environmental considerations"
      ],
      color: "from-green-500 to-emerald-600",
      price: "₹60,000",
      certification: "Industry Recognized"
    },
    {
      title: "Boron Carbide Applications & Processing",
      description: "Specialized training on boron carbide production and applications in various industries",
      duration: "3 Days",
      level: "Expert",
      participants: "10-15",
      icon: <Shield className="w-8 h-8" />,
      modules: [
        "B4C properties and applications",
        "Production methodologies",
        "Defense and nuclear applications",
        "Quality assurance protocols",
        "Market trends and opportunities"
      ],
      color: "from-purple-500 to-pink-600",
      price: "₹85,000",
      certification: "Expert Level Certificate"
    },
    {
      title: "Industrial Process Automation",
      description: "Training on Industry 4.0 technologies and automation in materials processing",
      duration: "6 Days",
      level: "Advanced",
      participants: "20-25",
      icon: <Cpu className="w-8 h-8" />,
      modules: [
        "IoT in industrial processes",
        "Machine learning applications",
        "Predictive maintenance",
        "Digital twin technology",
        "Cybersecurity in industrial systems"
      ],
      color: "from-amber-500 to-orange-600",
      price: "₹90,000",
      certification: "Industry 4.0 Certified"
    }
  ];

  const shortTermCourses = [
    {
      title: "Materials Science Fundamentals",
      description: "Essential concepts in materials science for industrial applications",
      duration: "2 Days",
      format: "Workshop",
      icon: <Microscope className="w-6 h-6" />,
      topics: ["Crystal structures", "Phase diagrams", "Material properties", "Testing methods"],
      price: "₹25,000",
      nextDate: "March 15-16, 2024"
    },
    {
      title: "Heat Treatment Processes",
      description: "Comprehensive overview of various heat treatment techniques",
      duration: "3 Days",
      format: "Intensive Course",
      icon: <FlaskConical className="w-6 h-6" />,
      topics: ["Annealing", "Hardening", "Tempering", "Surface treatments"],
      price: "₹35,000",
      nextDate: "April 8-10, 2024"
    },
    {
      title: "Quality Control in Manufacturing",
      description: "Statistical process control and quality assurance methods",
      duration: "2 Days",
      format: "Workshop",
      icon: <BarChart3 className="w-6 h-6" />,
      topics: ["SPC methods", "Quality metrics", "Testing protocols", "Certification processes"],
      price: "₹30,000",
      nextDate: "May 20-21, 2024"
    },
    {
      title: "Environmental Sustainability",
      description: "Green technologies and sustainable practices in industry",
      duration: "1 Day",
      format: "Seminar",
      icon: <Globe className="w-6 h-6" />,
      topics: ["Green chemistry", "Waste reduction", "Energy efficiency", "Life cycle assessment"],
      price: "₹15,000",
      nextDate: "June 5, 2024"
    },
    {
      title: "Process Optimization Techniques",
      description: "Advanced methods for optimizing industrial processes",
      duration: "3 Days",
      format: "Training Program",
      icon: <TrendingUp className="w-6 h-6" />,
      topics: ["DOE methods", "Statistical analysis", "Process modeling", "Optimization algorithms"],
      price: "₹40,000",
      nextDate: "July 12-14, 2024"
    },
    {
      title: "Safety in Industrial Operations",
      description: "Comprehensive safety protocols and risk management",
      duration: "2 Days",
      format: "Workshop",
      icon: <Shield className="w-6 h-6" />,
      topics: ["Risk assessment", "Safety protocols", "Emergency procedures", "Regulatory compliance"],
      price: "₹28,000",
      nextDate: "August 18-19, 2024"
    }
  ];

  const publications = [
    {
      title: "Gas Carburizing: Theory and Practice",
      authors: "Prof. Govind S. Gupta",
      type: "Technical Manual",
      pages: "450 pages",
      year: "2024",
      description: "Comprehensive guide covering all aspects of gas carburizing technology",
      price: "₹2,500",
      format: "Print + Digital"
    },
    {
      title: "Silicon Carbide Production Handbook",
      authors: "Dr. Priya Sharma, Prof. Govind S. Gupta",
      type: "Industry Guide",
      pages: "320 pages",
      year: "2023",
      description: "Practical handbook for silicon carbide manufacturing processes",
      price: "₹2,200",
      format: "Print + Digital"
    },
    {
      title: "Sustainable Materials Processing",
      authors: "Rescons Research Team",
      type: "Research Compilation",
      pages: "280 pages",
      year: "2024",
      description: "Collection of research papers on sustainable manufacturing",
      price: "₹1,800",
      format: "Digital Only"
    },
    {
      title: "Industry 4.0 in Materials Engineering",
      authors: "Dr. Rajesh Kumar, et al.",
      type: "Technical Guide",
      pages: "380 pages",
      year: "2023",
      description: "Implementation guide for Industry 4.0 technologies",
      price: "₹2,800",
      format: "Print + Digital"
    }
  ];

  const trainingStats = [
    { metric: "Professionals Trained", value: "500+", icon: <Users className="w-6 h-6" /> },
    { metric: "Training Programs", value: "25+", icon: <GraduationCap className="w-6 h-6" /> },
    { metric: "Industry Partners", value: "50+", icon: <Factory className="w-6 h-6" /> },
    { metric: "Success Rate", value: "98%", icon: <Award className="w-6 h-6" /> }
  ];

  const testimonials = [
    {
      name: "Rajesh Patel",
      position: "Production Manager",
      company: "Tata Steel",
      rating: 5,
      comment: "The gas carburizing training was exceptional. Our team gained valuable insights that directly improved our production efficiency by 25%.",
      image: "/api/placeholder/80/80"
    },
    {
      name: "Dr. Sunita Sharma",
      position: "R&D Head",
      company: "JSW Steel",
      rating: 5,
      comment: "Excellent training program with perfect balance of theory and practical applications. The instructors are world-class experts.",
      image: "/api/placeholder/80/80"
    },
    {
      name: "Amit Kumar",
      position: "Quality Manager",
      company: "SAIL",
      rating: 5,
      comment: "The silicon carbide production course exceeded our expectations. The hands-on experience was invaluable for our operations.",
      image: "/api/placeholder/80/80"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      <Header />

      {/* Hero Section */}
      <section id="training-hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 industrial-grid opacity-30" />
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute top-20 left-10 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl"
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
              <span className="text-gradient font-light tracking-wide">Training &</span>
              <br />
              <span className="text-white font-semibold">Courses</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Empowering professionals with <span className="text-blue-400 font-semibold">cutting-edge knowledge</span> 
              and <span className="text-amber-400 font-semibold">practical skills</span> in advanced materials 
              processing and sustainable industrial technologies.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16"
          >
            {trainingStats.map((stat, index) => (
              <motion.div
                key={stat.metric}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl font-bold text-white mb-2 font-orbitron">{stat.value}</div>
                <div className="text-gray-400">{stat.metric}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Specialized Training Section */}
      <ParallaxSection offset={100}>
        <section id="specialized-training" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-amber-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                <span className="text-gradient">Specialized</span> Training Programs
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Comprehensive training programs designed for industry professionals seeking advanced 
                expertise in materials processing, automation, and sustainable technologies.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {specializedTraining.map((training, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-2xl p-8 group cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${training.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300`}>
                      <div className="text-white">
                        {training.icon}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-amber-400 font-bold text-lg">{training.price}</div>
                      <div className="text-gray-400 text-sm">{training.duration}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                    {training.title}
                  </h3>
                  <p className="text-gray-300 mb-6 group-hover:text-gray-200 transition-colors">
                    {training.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-white font-semibold">{training.level}</div>
                      <div className="text-gray-400 text-sm">Level</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white font-semibold">{training.participants}</div>
                      <div className="text-gray-400 text-sm">Participants</div>
                    </div>
                    <div className="text-center">
                      <div className="text-green-400 font-semibold">✓</div>
                      <div className="text-gray-400 text-sm">Certified</div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Training Modules:</h4>
                    <div className="space-y-2">
                      {training.modules.map((module, moduleIndex) => (
                        <div key={moduleIndex} className="flex items-start text-gray-300 text-sm">
                          <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                          {module}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-amber-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                    >
                      Enroll Now
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 border border-gray-600 rounded-xl font-semibold hover:border-white hover:bg-white/10 transition-all duration-300"
                    >
                      <Download className="w-5 h-5" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Short-term Courses Section */}
      <ParallaxSection offset={75}>
        <section id="short-term-courses" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/20 to-blue-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                Short-term <span className="text-gradient">Courses</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Focused workshops and intensive courses designed to provide specific skills and knowledge 
                in key areas of materials science and industrial processes.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {shortTermCourses.map((course, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-xl p-6 group cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                      <div className="text-white">
                        {course.icon}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-green-400 font-bold">{course.price}</div>
                      <div className="text-gray-400 text-sm">{course.duration}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4 group-hover:text-gray-200 transition-colors">
                    {course.description}
                  </p>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-blue-400 font-semibold text-sm">{course.format}</span>
                      <span className="text-gray-400 text-xs">{course.nextDate}</span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-white font-semibold text-sm mb-2">Key Topics:</h4>
                    <div className="space-y-1">
                      {course.topics.map((topic, topicIndex) => (
                        <div key={topicIndex} className="flex items-center text-gray-400 text-xs">
                          <Target className="w-3 h-3 text-green-400 mr-2" />
                          {topic}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                    >
                      Register
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 border border-gray-600 rounded-lg font-semibold text-sm hover:border-white hover:bg-white/10 transition-all duration-300"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Publications Section */}
      <ParallaxSection offset={50}>
        <section id="publications" className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 to-pink-900/20" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                <span className="text-gradient">Publications</span> & Resources
              </h2>
              <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                Comprehensive technical publications and educational resources authored by our expert team 
                to support learning and professional development.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {publications.map((publication, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-xl p-6 group cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-purple-400 font-bold">{publication.price}</div>
                      <div className="text-gray-400 text-sm">{publication.format}</div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                    {publication.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-2">{publication.authors}</p>
                  <p className="text-gray-300 text-sm mb-4">{publication.description}</p>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-white font-semibold text-sm">{publication.type}</div>
                      <div className="text-gray-400 text-xs">Type</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white font-semibold text-sm">{publication.pages}</div>
                      <div className="text-gray-400 text-xs">Length</div>
                    </div>
                    <div className="text-center">
                      <div className="text-white font-semibold text-sm">{publication.year}</div>
                      <div className="text-gray-400 text-xs">Published</div>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                    >
                      Purchase
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 border border-gray-600 rounded-lg font-semibold text-sm hover:border-white hover:bg-white/10 transition-all duration-300"
                    >
                      Preview
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Testimonials Section */}
      <ParallaxSection offset={25}>
        <section id="testimonials" className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 font-orbitron">
                What Our <span className="text-gradient">Participants</span> Say
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Hear from industry professionals who have benefited from our training programs 
                and advanced their careers with new skills and knowledge.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="gradient-blur rounded-xl p-6 group"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">{testimonial.position}</p>
                      <p className="text-blue-400 text-sm">{testimonial.company}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-gray-300 italic group-hover:text-gray-200 transition-colors">
                    "{testimonial.comment}"
                  </p>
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