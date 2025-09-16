import React, { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Users, 
  Globe, 
  TrendingUp,
  Shield,
  Zap,
  CheckCircle,
  Quote,
  ExternalLink,
  Rocket,
  DollarSign,
  User
} from 'lucide-react';

const Spline = React.lazy(() => import('@splinetool/react-spline'));

const HomePage: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-['Satoshi',system-ui,sans-serif] antialiased">
      {/* Centered Glass Navigation */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center">
        <motion.nav 
          className="bg-white/30 backdrop-blur-2xl border border-white/40 rounded-full px-8 py-4 shadow-xl shadow-black/10"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="flex items-center space-x-8">
            {/* Logo */}
            <motion.div 
              className="flex items-center"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-8 h-8 bg-gray-900 rounded-full mr-3 flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
              <h1 className="text-xl font-medium text-gray-900">SpectreX</h1>
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['About', 'Services', 'Enterprise', 'Team'].map((item, index) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-normal relative group"
                  whileHover={{ y: -1 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                >
                  {item}
                  <div className="absolute -bottom-1 left-0 w-0 h-px bg-gray-900 group-hover:w-full transition-all duration-300" />
                </motion.button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600 hover:text-gray-900"
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <motion.div 
              className="md:hidden absolute top-full left-1/2 transform -translate-x-1/2 mt-4 bg-white/40 backdrop-blur-2xl border border-white/50 rounded-2xl p-6 shadow-xl"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
            >
              <div className="space-y-4">
                {['About', 'Services', 'Enterprise', 'Team'].map((item) => (
                  <motion.button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block text-gray-700 hover:text-gray-900 font-normal w-full text-left"
                    whileHover={{ x: 5 }}
                  >
                    {item}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </motion.nav>
      </div>

      {/* Hero Section with Spline Animation */}
      <section id="hero" className="h-screen overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <Suspense fallback={
          <div className="h-screen flex items-center justify-center bg-gray-50">
            <motion.div 
              className="flex flex-col items-center space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div 
                className="w-8 h-8 border-2 border-gray-300 border-t-gray-900 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <p className="text-gray-600 text-sm font-light">Loading experience...</p>
            </motion.div>
          </div>
        }>
          <Spline
            scene="https://prod.spline.design/AKQIX1YDwlSmCaIl/scene.splinecode"
            style={{
              width: '100%',
              height: '100%',
              background: 'transparent'
            }}
          />
        </Suspense>
      </section>

      {/* Main Content Introduction */}
      <section className="py-40 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-50 to-pink-50 rounded-full blur-3xl opacity-30" />
        </div>
        
        <div className="max-w-7xl mx-auto px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h1 
              className="text-7xl md:text-9xl font-light mb-12 leading-[0.9] text-gray-900 tracking-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Reinventing the{' '}
              <span className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 bg-clip-text text-transparent font-normal">
                Software Experience
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-2xl text-gray-600 mb-20 max-w-4xl mx-auto font-light leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              We don't just build software. We architect the future of digital innovation.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.button 
                className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-medium text-lg hover:bg-gray-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.open('https://tally.so/r/w7pZN6', '_blank')}
              >
                Start Your Project
              </motion.button>
              <motion.button 
                className="border-2 border-gray-300 text-gray-700 px-10 py-4 rounded-2xl font-medium text-lg hover:border-gray-900 hover:text-gray-900 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('about')}
              >
                Learn More
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section - Main Content */}
      <section id="about" className="py-40 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.h2 
                className="text-6xl md:text-7xl font-light mb-10 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Elevate your business with{' '}
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent font-normal">
                  SpectreX AI
                </span>
              </motion.h2>
              
              <motion.p 
                className="text-xl text-gray-300 leading-relaxed mb-12 font-light"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                SpectreXweb builds next-generation software and AI systems for founders, enterprises, 
                and institutions, combining elegant design with cutting-edge technology to shape the future of innovation.
              </motion.p>
              
              <motion.div 
                className="space-y-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex -space-x-2">
                    {[1,2,3,4,5].map((i) => (
                      <div key={i} className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-2 border-gray-800" />
                    ))}
                  </div>
                  <div>
                    <div className="text-sm text-gray-300 font-normal">Trusted by Industry Icons</div>
                    <div className="text-xs text-gray-400">Empowering leaders in entertainment, finance, and education</div>
                  </div>
                </div>
                <div className="text-sm text-gray-400 border-l-2 border-purple-500 pl-6">
                  Through eMazzanti Technologies Partnership
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {[
                { 
                  icon: Globe, 
                  title: "Global Reach", 
                  desc: "Serving clients across 50+ countries with enterprise-grade solutions",
                  gradient: "from-blue-500 to-cyan-500"
                },
                { 
                  icon: Zap, 
                  title: "Lightning Fast", 
                  desc: "Deploy solutions in record time with our streamlined development process",
                  gradient: "from-purple-500 to-pink-500"
                },
                { 
                  icon: Shield, 
                  title: "Enterprise Grade", 
                  desc: "Bank-level security and reliability for mission-critical applications",
                  gradient: "from-green-500 to-emerald-500"
                }
              ].map((feature, index) => (
                <motion.div 
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-start space-x-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-medium text-xl mb-3 text-white">{feature.title}</h3>
                      <p className="text-gray-300 leading-relaxed font-light">{feature.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-40 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-full blur-3xl opacity-40" />
        </div>

        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <motion.div 
            className="text-center mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-7xl font-light mb-8 text-gray-900 leading-tight">
              Transformative{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-normal">
                Impact
              </span>
            </h2>
            <p className="text-2xl text-gray-600 font-light max-w-3xl mx-auto">
              Measurable results that reshape businesses and empower global innovation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12 mb-20">
            {[
              { 
                number: "900k+", 
                label: "US Dollars added to global families", 
                icon: DollarSign,
                gradient: "from-green-500 to-emerald-600",
                bgGradient: "from-green-50 to-emerald-50"
              },
              { 
                number: "78%", 
                label: "Increase in global employment satisfaction", 
                icon: TrendingUp,
                gradient: "from-blue-500 to-cyan-600",
                bgGradient: "from-blue-50 to-cyan-50"
              },
              { 
                number: "2000+", 
                label: "Trusted customers worldwide", 
                icon: Users,
                gradient: "from-purple-500 to-pink-600",
                bgGradient: "from-purple-50 to-pink-50"
              }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                className={`relative group bg-gradient-to-br ${stat.bgGradient} border border-white/60 rounded-3xl p-10 text-center hover:scale-105 transition-all duration-500 shadow-xl hover:shadow-2xl`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-white/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className={`relative w-20 h-20 bg-gradient-to-r ${stat.gradient} rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg`}>
                  <stat.icon className="w-10 h-10 text-white" />
                </div>
                <motion.div 
                  className="text-5xl md:text-6xl font-light text-gray-900 mb-6"
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                  viewport={{ once: true }}
                >
                  {stat.number}
                </motion.div>
                <p className="text-gray-700 font-light leading-relaxed text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-12 text-white">
              <h3 className="text-3xl md:text-4xl font-light mb-6">
                Built by visionaries.{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  For visionaries.
                </span>
              </h3>
              <p className="text-xl text-gray-300 font-light">Unbelievably fast. Incredibly powerful. Infinitely scalable.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-40 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <motion.div 
            className="text-center mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-7xl font-light mb-8 leading-tight">
              SpectreX for{' '}
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent font-normal">
                visionaries
              </span>
            </h2>
            <p className="text-2xl text-gray-300 font-light max-w-3xl mx-auto">
              Pathways that transform complexity into competitive advantage
            </p>
          </motion.div>

          <motion.div 
            className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-16 mb-20 text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 rounded-3xl" />
            <Quote className="w-16 h-16 text-blue-400 mx-auto mb-10 relative z-10" />
            <blockquote className="text-3xl md:text-4xl font-light mb-10 leading-relaxed relative z-10">
              "Every morning, I wake up asking myself: How can I make a{' '}
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                meaningful difference
              </span>{' '}
              in someone's life today?"
            </blockquote>
            <p className="text-gray-300 font-light text-lg relative z-10">— Richard Titan, CEO of SpectreXweb</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Innovate +",
                desc: "End-to-end product development for companies ready to scale with intelligence, elegance, and unprecedented speed.",
                icon: Rocket,
                gradient: "from-blue-500 to-cyan-500",
                bgGradient: "from-blue-500/10 to-cyan-500/10"
              },
              {
                title: "Talent +",
                desc: "Elite embedded dev squads. Available to select ventures quarterly. Fully aligned, battle-tested, and discreet.",
                icon: Users,
                gradient: "from-purple-500 to-pink-500",
                bgGradient: "from-purple-500/10 to-pink-500/10"
              },
              {
                title: "Vanguard™",
                desc: "Confidential R&D for category-defining ideas. Where tomorrow's breakthroughs begin. Invitation only.",
                icon: Shield,
                gradient: "from-emerald-500 to-teal-500",
                bgGradient: "from-emerald-500/10 to-teal-500/10"
              }
            ].map((service, index) => (
              <motion.div 
                key={index}
                className={`group relative bg-gradient-to-br ${service.bgGradient} backdrop-blur-sm border border-white/10 rounded-3xl p-10 hover:scale-105 transition-all duration-500 hover:shadow-2xl`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className={`relative w-20 h-20 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center mb-8 shadow-lg`}>
                  <service.icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-2xl font-medium mb-6 text-white relative">{service.title}</h3>
                <p className="text-gray-300 mb-8 leading-relaxed font-light text-lg relative">{service.desc}</p>
                
                <motion.div 
                  className="flex items-center text-white font-normal group-hover:text-blue-400 transition-colors duration-300 relative"
                  whileHover={{ x: 5 }}
                >
                  <span className="text-sm">Discover more</span>
                  <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <button 
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-2xl font-medium text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              onClick={() => window.open('https://tally.so/r/w7pZN6', '_blank')}
            >
              Start Your Transformation
            </button>
          </motion.div>
        </div>
      </section>

      {/* Enterprise Plans */}
      <section id="enterprise" className="py-40 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-50 to-pink-50 rounded-full blur-3xl opacity-40" />
        </div>

        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <motion.div 
            className="text-center mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-7xl font-light mb-8 text-gray-900 leading-tight">
              SpectreX{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-normal">
                Enterprise
              </span>
            </h2>
            <p className="text-2xl text-gray-600 font-light max-w-4xl mx-auto leading-relaxed">
              Three plans. Unlimited potential. Built for agencies, creators, and companies shaping the world.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                name: "Partner Innovate +",
                desc: "Ideal for agencies, freelancers, or companies with clients requiring regular websites or digital solutions.",
                features: [
                  "Development of up to 5 institutional websites per month",
                  "Modern and responsive design",
                  "Basic SEO optimization",
                  "Social media integration",
                  "Priority technical support",
                  "Free resale possibility"
                ],
                popular: false,
                gradient: "from-blue-500 to-cyan-500",
                bgGradient: "from-blue-50 to-cyan-50"
              },
              {
                name: "Partner Talent +",
                desc: "For companies managing multiple digital projects or providing services to medium-sized clients.",
                features: [
                  "Up to 12 websites or e-commerce sites per month",
                  "Simple applications or SaaS platforms",
                  "Creative team for design",
                  "Project management with roadmaps",
                  "Basic AI Agents included",
                  "White-label permission",
                  "Annual magazine exposure"
                ],
                popular: true,
                gradient: "from-purple-500 to-pink-500",
                bgGradient: "from-purple-50 to-pink-50"
              },
              {
                name: "Partner Vanguard™",
                desc: "For large agencies, consultancies, or tech companies needing complex project delivery.",
                features: [
                  "Unlimited websites (up to 25/month)",
                  "Custom software development",
                  "Advanced AI Agents 24/7",
                  "Complete team included",
                  "24/7 support",
                  "Forbes & CNBC exposure",
                  "Virtual office included"
                ],
                popular: false,
                gradient: "from-emerald-500 to-teal-500",
                bgGradient: "from-emerald-50 to-teal-50"
              }
            ].map((plan, index) => (
              <motion.div 
                key={index}
                className={`relative rounded-3xl p-10 border-2 transition-all duration-500 hover:scale-105 ${
                  plan.popular 
                    ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white border-gray-700 shadow-2xl' 
                    : `bg-gradient-to-br ${plan.bgGradient} border-gray-200 shadow-xl hover:shadow-2xl`
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-medium shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}

                {!plan.popular && (
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-white/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                )}
                
                <div className={`relative w-16 h-16 bg-gradient-to-r ${plan.gradient} rounded-2xl flex items-center justify-center mb-8 shadow-lg`}>
                  <div className="w-8 h-8 bg-white rounded-lg" />
                </div>
                
                <h3 className={`text-2xl font-medium mb-6 relative ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`mb-8 font-light leading-relaxed text-lg relative ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                  {plan.desc}
                </p>
                
                <div className="mb-10 relative">
                  <h4 className={`font-medium mb-6 text-lg ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                    Everything included:
                  </h4>
                  <div className="space-y-4">
                    {plan.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start space-x-4">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          plan.popular ? 'bg-green-500' : 'bg-green-100'
                        }`}>
                          <CheckCircle className={`w-4 h-4 ${plan.popular ? 'text-white' : 'text-green-600'}`} />
                        </div>
                        <span className={`font-light leading-relaxed ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <motion.button 
                  className={`relative w-full py-4 rounded-2xl font-medium transition-all duration-300 text-lg ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl' 
                      : 'bg-gray-900 text-white hover:bg-gray-800 shadow-lg hover:shadow-xl'
                  }`}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => window.open('https://tally.so/r/w7pZN6', '_blank')}
                >
                  Get Started Today
                </motion.button>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-r from-gray-100 to-gray-50 border border-gray-200 rounded-3xl p-12">
              <h3 className="text-2xl font-light mb-4 text-gray-900">
                Need a custom solution?
              </h3>
              <p className="text-gray-600 mb-8 font-light text-lg max-w-2xl mx-auto">
                Let's discuss how SpectreX can create a tailored enterprise solution for your unique needs.
              </p>
              <motion.button 
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-2xl font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('https://tally.so/r/w7pZN6', '_blank')}
              >
                Schedule Consultation
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-40 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <motion.div 
            className="text-center mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-7xl font-light mb-8 leading-tight">
              Reviews &{' '}
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent font-normal">
                testimonials
              </span>
            </h2>
            <p className="text-xl text-gray-300 font-light max-w-5xl mx-auto leading-relaxed">
              We don't chase attention. But results speak. Trusted by global brands, startup pioneers, 
              and government-level innovators. Most of our work is protected by NDAs. The rest is building empires.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: "They didn't just build our platform. They gave us momentum.",
                author: "Confidential Founder",
                company: "Fintech Sector",
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                quote: "I've worked with dev teams before. This isn't that. This is different.",
                author: "Head of Product",
                company: "SaaS Startup",
                gradient: "from-purple-500 to-pink-500"
              },
              {
                quote: "It now runs smoother than anything we've seen in our global portfolio.",
                author: "Senior Systems Architect",
                company: "Confidential Logistics Conglomerate",
                gradient: "from-emerald-500 to-teal-500"
              },
              {
                quote: "They rebuilt our product's core without fanfare or failure. Investors thought we'd raised Series B.",
                author: "Head of Product",
                company: "Stealth-Mode Fintech",
                gradient: "from-orange-500 to-red-500"
              },
              {
                quote: "Most dev teams execute tickets. SpectreXweb executed a vision.",
                author: "Technical Director",
                company: "Government-Adaptive Software Division",
                gradient: "from-indigo-500 to-purple-500"
              },
              {
                quote: "The systems SpectreXweb deployed for us have become foundational. Reliable. Untraceable.",
                author: "Confidential Office",
                company: "Secretary of State",
                gradient: "from-pink-500 to-rose-500"
              }
            ].map((testimonial, index) => (
              <motion.div 
                key={index}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 hover:scale-105 relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className={`w-12 h-12 bg-gradient-to-r ${testimonial.gradient} rounded-xl flex items-center justify-center mb-8 relative`}>
                  <Quote className="w-6 h-6 text-white" />
                </div>
                
                <p className="text-gray-200 mb-8 font-light leading-relaxed text-lg relative">
                  "{testimonial.quote}"
                </p>
                
                <div className="relative">
                  <div className="font-medium text-white mb-2">{testimonial.author}</div>
                  <div className="text-gray-400 text-sm font-light">{testimonial.company}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center mt-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
              <h3 className="text-3xl md:text-4xl font-light mb-6">
                Join the{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  elite network
                </span>
              </h3>
              <p className="text-gray-300 mb-8 text-lg font-light max-w-2xl mx-auto">
                Become part of an exclusive community of industry leaders who trust SpectreX to deliver impossible results.
              </p>
              <motion.button 
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-2xl font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open('https://tally.so/r/w7pZN6', '_blank')}
              >
                Share Your Vision
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-40 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-gradient-to-r from-purple-50 to-pink-50 rounded-full blur-3xl opacity-40" />
        </div>

        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <motion.div 
            className="text-center mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-7xl font-light mb-8 text-gray-900 leading-tight">
              Our{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-normal">
                executive team
              </span>
            </h2>
            <p className="text-2xl text-gray-600 font-light mb-4">The visionaries powering SpectreX</p>
            <p className="text-gray-500 font-light text-lg">Shaping technology, strategy, and global transformation</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {[
              { 
                name: "Richard Titan", 
                role: "Founder & Chief Executive Officer",
                linkedin: "https://www.linkedin.com/in/richardtitan/",
                gradient: "from-blue-500 to-cyan-500"
              },
              { 
                name: "Mike Aronow", 
                role: "Co-Founder & Chief Operations Officer",
                linkedin: "https://www.linkedin.com/in/mikearonow/",
                gradient: "from-purple-500 to-pink-500"
              },
              { 
                name: "Carlo Mazzanti", 
                role: "Chief Technology Partner",
                linkedin: "https://www.linkedin.com/in/cmazzanti/",
                gradient: "from-emerald-500 to-teal-500"
              },
              { 
                name: "Debbie Wentz", 
                role: "Chief Marketing Officer",
                linkedin: "https://www.linkedin.com/in/debbie-wentz-99804244/",
                gradient: "from-orange-500 to-red-500"
              },
              { 
                name: "Joel Bastos", 
                role: "Angel Investor",
                linkedin: "#",
                gradient: "from-indigo-500 to-purple-500"
              }
            ].map((member, index) => (
              <motion.div 
                key={index}
                className="group bg-white border border-gray-200 rounded-3xl p-8 text-center hover:shadow-2xl transition-all duration-500 hover:scale-105 relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className={`relative w-24 h-24 bg-gradient-to-r ${member.gradient} rounded-full mx-auto mb-8 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                  <User className="w-12 h-12 text-white" />
                </div>
                
                <h3 className="text-xl font-medium mb-3 text-gray-900 relative">{member.name}</h3>
                <p className="text-gray-600 mb-6 font-light leading-relaxed relative">{member.role}</p>
                
                {member.linkedin !== "#" && (
                  <motion.button
                    className="relative bg-gray-100 hover:bg-blue-500 text-gray-600 hover:text-white p-3 rounded-xl transition-all duration-300 group-hover:scale-110"
                    onClick={() => window.open(member.linkedin, '_blank')}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink className="w-5 h-5" />
                  </motion.button>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-3xl p-16 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-3xl" />
              
              <h3 className="text-3xl md:text-4xl font-medium mb-6 relative">
                USD 1,500,000{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  funding round
                </span>
              </h3>
              <p className="text-gray-300 mb-10 font-light text-xl relative">Join the SpectreX revolution</p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center relative">
                <motion.button 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-2xl font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.open('https://tally.so/r/w7pZN6', '_blank')}
                >
                  Become an investor
                </motion.button>
                <motion.button 
                  className="border-2 border-white/30 text-white px-10 py-4 rounded-2xl font-medium hover:bg-white/10 transition-all duration-300"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.open('https://tally.so/r/w7pZN6', '_blank')}
                >
                  Become a finance partner
                </motion.button>
              </div>
            </div>
            
            <p className="text-2xl text-gray-600 font-light mt-12">
              Built for{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                business visionaries
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white py-24 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-600/5 to-purple-600/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-600/5 to-pink-600/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <motion.div 
                className="flex items-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-4 flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full" />
                </div>
                <h3 className="text-2xl font-medium">SpectreX</h3>
              </motion.div>
              
              <motion.p 
                className="text-gray-300 mb-8 font-light leading-relaxed text-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                SpectreXweb builds next-generation software and AI systems for founders, enterprises, 
                and institutions, combining elegant design with cutting-edge technology.
              </motion.p>
              
              <motion.p 
                className="text-sm text-gray-500 font-light mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                Engineered in Europe. Designed for the world.
              </motion.p>

              {/* Social Media Links */}
              <motion.div 
                className="flex space-x-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                {[
                  { name: 'Facebook', url: 'https://www.facebook.com/spectrexw/', icon: '📘' },
                  { name: 'Instagram', url: 'https://www.instagram.com/spectrex_w/', icon: '📷' },
                  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/spectrex-web/', icon: '💼' },
                  { name: 'YouTube', url: 'https://www.youtube.com/@spectrexweb1720', icon: '📺' }
                ].map((social) => (
                  <motion.button
                    key={social.name}
                    className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center hover:bg-white/20 transition-all duration-300 text-xl"
                    onClick={() => window.open(social.url, '_blank')}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    title={social.name}
                  >
                    {social.icon}
                  </motion.button>
                ))}
              </motion.div>
            </div>
            
            {[
              {
                title: "Company",
                links: [
                  { name: "Home", action: () => scrollToSection('hero') },
                  { name: "The Spectre Ethos", action: () => scrollToSection('about') },
                  { name: "Case Studies", action: () => scrollToSection('services') },
                  { name: "Careers", action: () => window.open('https://tally.so/r/w7pZN6', '_blank') },
                  { name: "Contact Us", action: () => window.open('https://tally.so/r/w7pZN6', '_blank') }
                ]
              },
              {
                title: "Solutions",
                links: [
                  { name: "Talent+", action: () => scrollToSection('services') },
                  { name: "Innovate+", action: () => scrollToSection('services') },
                  { name: "Vanguard™", action: () => scrollToSection('services') },
                  { name: "Enterprise Plans", action: () => scrollToSection('enterprise') }
                ]
              },
              {
                title: "SpectreX",
                links: [
                  { name: "Get Started", action: () => window.open('https://tally.so/r/w7pZN6', '_blank') },
                  { name: "SpectreVault", action: () => window.open('https://tally.so/r/w7pZN6', '_blank') },
                  { name: "SpectreX Store", action: () => window.open('https://tally.so/r/w7pZN6', '_blank') },
                  { name: "Investor Relations", action: () => scrollToSection('team') }
                ]
              }
            ].map((section, sectionIndex) => (
              <motion.div 
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 + sectionIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <h4 className="font-medium mb-6 text-xl">{section.title}</h4>
                <ul className="space-y-4 text-gray-300 font-light">
                  {section.links.map((link) => (
                    <motion.li 
                      key={link.name}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <button 
                        onClick={link.action}
                        className="hover:text-white transition-colors duration-300 text-left"
                      >
                        {link.name}
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          
          <motion.div 
            className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-gray-800"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col sm:flex-row sm:space-x-8 mb-6 md:mb-0 text-gray-400 font-light space-y-2 sm:space-y-0">
              <button className="hover:text-white transition-colors text-left">Terms & Conditions</button>
              <button className="hover:text-white transition-colors text-left">Privacy Policy</button>
              <button 
                className="hover:text-white transition-colors text-left"
                onClick={() => window.open('https://tally.so/r/w7pZN6', '_blank')}
              >
                Contact Form
              </button>
            </div>
            <p className="text-gray-400 font-light">© 2025 SpectreXweb. All Rights Reserved.</p>
          </motion.div>

          {/* Call to Action */}
          <motion.div 
            className="text-center mt-16 pt-16 border-t border-gray-800"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl md:text-4xl font-light mb-6">
              Ready to{' '}
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                transform
              </span>{' '}
              your vision?
            </h3>
            <p className="text-gray-300 mb-8 text-lg font-light max-w-2xl mx-auto">
              Join the elite network of visionaries building tomorrow's technology today.
            </p>
            <motion.button 
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-2xl font-medium text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://tally.so/r/w7pZN6', '_blank')}
            >
              Begin Your Journey
            </motion.button>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;