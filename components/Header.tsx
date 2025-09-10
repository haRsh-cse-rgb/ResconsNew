'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, Cpu, FlaskConical, GraduationCap, Mail, Briefcase } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // scroll to hash on mount and on hashchange (helps when navigating between pages with hashes)
  useEffect(() => {
    const scrollToHash = () => {
      const { hash } = window.location;
      if (hash) {
        // small delay to allow page content to render
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    };

    // run once on mount (in case page was loaded with a hash)
    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, []);

  // Close mobile menu when clicking outside or on scroll
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isMobileMenuOpen && !target.closest('.mobile-menu-container')) {
        setIsMobileMenuOpen(false);
      }
    };

    const handleScroll = () => {
      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMobileMenuOpen]);

  // Map hashes to pages (extend this as your site grows)
  const getTargetPage = (hash: string): string => {
    const aboutSections = [
      '#mission',
      '#vision',
      '#products',
      '#future-horizons',
      '#notable-clients',
      '#the-team',
    ];

    const homeSections = ['#home', '#contact', '#careers']; // example: change as needed

    const techSections = [
      '#gas-carburizing',
      '#silicon-carbide',
      '#boron-carbide',
    ];
  
    const rndSections = [
      '#fundamental',
      '#applied',
      '#current',
    ];
  
    const trainingSections = [
      '#specialized',
      '#courses',
      '#workshops',
      '#publications',
    ];
  
    if (aboutSections.includes(hash)) return '/about';
    if (techSections.includes(hash)) return '/technologies';
    if (rndSections.includes(hash)) return '/research';
    if (trainingSections.includes(hash)) return '/training';
    if (homeSections.includes(hash)) return '/';

    return '/';
  };

  const menuItems = [
    { name: 'Home', href: '#home' },
    {
      name: 'About',
      icon: <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />,
      dropdown: [
        { name: 'Mission', href: '#mission' },
        { name: 'Vision', href: '#vision' },
        { name: 'Products', href: '#products' },
        { name: 'Future Horizons', href: '#future-horizons' },
        { name: 'Notable Clients', href: '#notable-clients' },
        { name: 'The Team', href: '#the-team' },
      ]
    },
    {
      name: 'Technologies',
      icon: <Cpu className="w-4 h-4" />,
      dropdown: [
        { name: 'Gas Carburizing', href: '#gas-carburizing' },
        { name: 'Silicon Carbide Production', href: '#silicon-carbide' },
        { name: 'Boron Carbide Production', href: '#boron-carbide' },
      ]
    },
    {
      name: 'R&D',
      icon: <FlaskConical className="w-4 h-4" />,
      dropdown: [
        { name: 'Fundamental Research', href: '#fundamental' },
        { name: 'Applied Research', href: '#applied' },
        { name: 'Current Research', href: '#current' },
      ]
    },
    {
      name: 'Training & Courses',
      icon: <GraduationCap className="w-4 h-4" />,
      dropdown: [
        { name: 'Specialized Training', href: '#specialized' },
        { name: 'Short-term Courses', href: '#courses' },
        { name: 'Workshops & Trainings', href: '#workshops' },
        { name: 'Publications', href: '#publications' },
      ]
    },
    { name: 'Contact', href: '#contact', icon: <Mail className="w-4 h-4" /> },
    { name: 'Careers', href: '#careers', icon: <Briefcase className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Normal Header (visible when not scrolled) */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ 
          y: 0,
          opacity: isScrolled ? 0 : 1,
          pointerEvents: isScrolled ? 'none' : 'auto'
        }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 right-0 z-50 bg-transparent"
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center space-x-2">
              <img src="/rescons_logo-removebg-preview.png" alt="Rescons Solutions Logo" className="w-10 h-10 object-contain" />
              <div className="font-orbitron font-bold text-xl bg-gradient-to-r from-blue-400 to-amber-400 bg-clip-text text-transparent">
                RESCONS
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {menuItems.map((item) => {
                const computedHref = item.href?.startsWith('#') ? `${getTargetPage(item.href)}${item.href}` : (item.href ?? '#');

                return (
                  <div
                    key={item.name}
                    className="relative group"
                    onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <motion.a
                      href={computedHref}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center space-x-1 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/50 transition-all duration-200 group"
                      onClick={(e) => {
                        if (item.href?.startsWith('#')) {
                          e.preventDefault();
                          const currentPath = window.location.pathname;
                          const targetPage = getTargetPage(item.href);

                          if (currentPath === targetPage) {
                            const el = document.querySelector(item.href);
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          } else {
                            window.location.href = `${targetPage}${item.href}`;
                          }
                        }
                      }}
                    >
                      <span>{item.name}</span>
                      {item.icon}
                    </motion.a>

                    {/* Dropdown Menu */}
                    <AnimatePresence>
                      {item.dropdown && activeDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute top-full left-0 mt-2 w-64 bg-gray-900/95 backdrop-blur-xl border border-gray-700 rounded-xl shadow-2xl overflow-hidden"
                        >
                          {item.dropdown.map((subItem, index) => {
                            const subHref = `${getTargetPage(subItem.href)}${subItem.href}`;
                            return (
                              <motion.a
                                key={subItem.name}
                                href={subHref}
                                onClick={(e) => {
                                  if (subItem.href.startsWith('#')) {
                                    e.preventDefault();
                                    const currentPath = window.location.pathname;
                                    const targetPage = getTargetPage(subItem.href);

                                    if (currentPath === targetPage) {
                                      const element = document.querySelector(subItem.href);
                                      if (element) element.scrollIntoView({ behavior: 'smooth' });
                                    } else {
                                      window.location.href = `${targetPage}${subItem.href}`;
                                    }
                                  }
                                }}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="block px-6 py-3 text-gray-300 hover:text-white hover:bg-gray-800/30 transition-all duration-200"
                              >
                                {subItem.name}
                              </motion.a>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/50"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </nav>
      </motion.header>

      {/* Capsule Header (visible when scrolled) */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: isScrolled ? 0 : -100,
          opacity: isScrolled ? 1 : 0,
          pointerEvents: isScrolled ? 'auto' : 'none'
        }}
        transition={{ duration: 0.3 }}
        className="fixed top-5 left-0 right-0 z-50 flex justify-center"
      >
        <nav className="bg-gray-900/90 backdrop-blur-xl border border-gray-700 rounded-full px-6 py-2 shadow-2xl">
          {/* Desktop Capsule Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => {
              const computedHref = item.href?.startsWith('#') ? `${getTargetPage(item.href)}${item.href}` : (item.href ?? '#');

              return (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => item.dropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <motion.a
                    href={computedHref}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center space-x-1 px-3 py-2 rounded-full text-sm text-gray-300 hover:text-white hover:bg-gray-800/50 transition-all duration-200 group"
                    onClick={(e) => {
                      if (item.href?.startsWith('#')) {
                        e.preventDefault();
                        const currentPath = window.location.pathname;
                        const targetPage = getTargetPage(item.href);

                        if (currentPath === targetPage) {
                          const el = document.querySelector(item.href);
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        } else {
                          window.location.href = `${targetPage}${item.href}`;
                        }
                      }
                    }}
                  >
                    <span>{item.name}</span>
                    {item.icon}
                  </motion.a>

                  {/* Dropdown Menu for Capsule */}
                  <AnimatePresence>
                    {item.dropdown && activeDropdown === item.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full left-0 mt-2 w-64 bg-gray-900/95 backdrop-blur-xl border border-gray-700 rounded-xl shadow-2xl overflow-hidden"
                      >
                        {item.dropdown.map((subItem, index) => {
                          const subHref = `${getTargetPage(subItem.href)}${subItem.href}`;
                          return (
                            <motion.a
                              key={subItem.name}
                              href={subHref}
                              onClick={(e) => {
                                if (subItem.href.startsWith('#')) {
                                  e.preventDefault();
                                  const currentPath = window.location.pathname;
                                  const targetPage = getTargetPage(subItem.href);

                                  if (currentPath === targetPage) {
                                    const element = document.querySelector(subItem.href);
                                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                                  } else {
                                    window.location.href = `${targetPage}${subItem.href}`;
                                  }
                                }
                              }}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="block px-6 py-3 text-gray-300 hover:text-white hover:bg-gray-800/30 transition-all duration-200"
                            >
                              {subItem.name}
                            </motion.a>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Mobile Capsule Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-full text-gray-300 hover:text-white hover:bg-gray-800/50"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </nav>
      </motion.header>

      {/* Mobile Navigation Menu (Fixed position, scrollable) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            {/* Mobile Menu */}
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="mobile-menu-container fixed top-0 right-0 h-full w-80 max-w-[90vw] bg-gray-900/95 backdrop-blur-xl border-l border-gray-700 z-50 overflow-hidden"
            >
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-700">
                <div className="flex items-center space-x-2">
                  <img src="/rescons_logo-removebg-preview.png" alt="Rescons Solutions Logo" className="w-8 h-8 object-contain" />
                  <div className="font-orbitron font-bold text-lg bg-gradient-to-r from-blue-400 to-amber-400 bg-clip-text text-transparent">
                    RESCONS
                  </div>
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/50"
                >
                  <X className="w-6 h-6" />
                </motion.button>
              </div>

              {/* Mobile Menu Content (Scrollable) */}
              <div className="h-full pb-20 overflow-y-auto">
                <div className="p-2">
                  {menuItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="mb-2"
                    >
                      <a
                        href={item.href?.startsWith('#') ? `${getTargetPage(item.href)}${item.href}` : (item.href ?? '#')}
                        className="flex items-center justify-between px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800/30 rounded-lg transition-all duration-200"
                        onClick={(e) => {
                          setIsMobileMenuOpen(false);
                          if (item.href?.startsWith('#')) {
                            e.preventDefault();
                            const currentPath = window.location.pathname;
                            const targetPage = getTargetPage(item.href);

                            if (currentPath === targetPage) {
                              const element = document.querySelector(item.href);
                              if (element) element.scrollIntoView({ behavior: 'smooth' });
                            } else {
                              window.location.href = `${targetPage}${item.href}`;
                            }
                          }
                        }}
                      >
                        <span className="font-medium">{item.name}</span>
                        {item.icon}
                      </a>

                      {item.dropdown && (
                        <div className="mt-2 ml-4 space-y-1">
                          {item.dropdown.map((subItem) => (
                            <a
                              key={subItem.name}
                              href={`${getTargetPage(subItem.href)}${subItem.href}`}
                              className="block px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800/20 rounded-lg transition-all duration-200"
                              onClick={(e) => {
                                setIsMobileMenuOpen(false);
                                if (subItem.href.startsWith('#')) {
                                  e.preventDefault();
                                  const currentPath = window.location.pathname;
                                  const targetPage = getTargetPage(subItem.href);

                                  if (currentPath === targetPage) {
                                    const element = document.querySelector(subItem.href);
                                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                                  } else {
                                    window.location.href = `${targetPage}${subItem.href}`;
                                  }
                                }
                              }}
                            >
                              {subItem.name}
                            </a>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;