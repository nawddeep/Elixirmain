import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaAtom, 
  FaGlobe, 
  FaArrowRight, 
  FaStar, 
  FaUsers, 
  FaTrophy,
  FaRocket,
  FaLeaf,
  FaGraduationCap,
  FaAward
} from 'react-icons/fa'

const Gateway = () => {
  const [hoveredSide, setHoveredSide] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef(null)

  useEffect(() => {
    document.title = 'Elixir Education Group - Where Precision Meets Elegance'
    setIsLoaded(true)

    // Mouse tracking for parallax effects
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  }

  const sideVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  }

  const iconVariants = {
    hidden: { opacity: 0, y: 20, rotate: -10 },
    visible: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: {
        duration: 1,
        ease: [0.34, 1.56, 0.64, 1]
      }
    }
  }

  const FloatingParticles = ({ type }) => {
    const particles = Array.from({ length: 6 }, (_, i) => i)
    
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle}
            className={`absolute w-2 h-2 rounded-full ${
              type === 'quantum' ? 'bg-institute-cyan/30' : 'bg-school-sage/30'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    )
  }

  const StatCounter = ({ value, label, delay = 0 }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
      if (!isLoaded) return
      
      const timer = setTimeout(() => {
        const increment = value / 50
        const counter = setInterval(() => {
          setCount(prev => {
            if (prev >= value) {
              clearInterval(counter)
              return value
            }
            return Math.min(prev + increment, value)
          })
        }, 30)
        
        return () => clearInterval(counter)
      }, delay)

      return () => clearTimeout(timer)
    }, [isLoaded, value, delay])

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay / 1000 + 0.5, duration: 0.6 }}
        className="text-center"
      >
        <div className="text-2xl md:text-3xl font-bold font-mono">
          {Math.floor(count)}{value >= 1000 ? '+' : ''}
        </div>
        <div className="text-sm opacity-80">{label}</div>
      </motion.div>
    )
  }

  return (
    <div 
      ref={containerRef}
      className="min-h-screen relative overflow-hidden bg-gray-900"
    >
      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Background with parallax effect */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
        style={{
          transform: `translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`,
        }}
      />

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 container-custom py-8"
      >
        <div className="text-center">
          <motion.h1 
            className="text-5xl md:text-6xl lg:text-8xl font-bold text-white mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <span className="text-gradient-quantum">Elixir</span>{' '}
            <span className="text-gradient-emerald">Education</span>
          </motion.h1>
          <motion.p 
            className="text-2xl md:text-3xl text-gray-300 max-w-3xl mx-auto font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Where <span className="text-institute-cyan font-medium">Precision</span> Meets{' '}
            <span className="text-school-sage font-medium">Elegance</span>
          </motion.p>
          <motion.div
            className="mt-8 text-gray-400 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Choose your educational journey
          </motion.div>
        </div>
      </motion.header>

      {/* Main Split Screen */}
      <motion.main
        id="main-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container-custom py-12"
      >
        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto min-h-[70vh]">
          
          {/* Institute Side - Quantum Blue */}
          <motion.div
            variants={sideVariants}
            onHoverStart={() => setHoveredSide('institute')}
            onHoverEnd={() => setHoveredSide(null)}
            className="relative group"
          >
            <Link to="/institute" className="block h-full">
              <motion.div
                className={`
                  relative h-full min-h-[500px] rounded-2xl overflow-hidden
                  transition-all duration-700 ease-out
                  ${hoveredSide === 'institute' 
                    ? 'scale-105 shadow-2xl shadow-institute-cyan/20' 
                    : hoveredSide === 'school' 
                      ? 'scale-95 opacity-75' 
                      : 'scale-100'
                  }
                `}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Background with pattern */}
                <div className="absolute inset-0 bg-quantum-gradient pattern-hexagon" />
                <div className="absolute inset-0 bg-gradient-to-br from-institute-cyan/10 via-transparent to-institute-navy/20" />
                
                {/* Floating particles */}
                <FloatingParticles type="quantum" />
                
                {/* Glassmorphism overlay */}
                <div className="absolute inset-0 glass-quantum" />
                
                {/* Content */}
                <div className="relative h-full flex flex-col justify-between p-8 lg:p-12">
                  {/* Header */}
                  <div className="text-center">
                    <motion.div
                      variants={iconVariants}
                      className="inline-flex items-center justify-center w-24 h-24 mb-6 floating-icon"
                    >
                      <FaAtom className="text-5xl text-institute-cyan" />
                    </motion.div>
                    
                    <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 font-heading">
                      <span className="text-gradient-quantum">ELIXIR INSTITUTE</span>
                    </h2>
                    
                    <p className="text-xl text-institute-gray mb-6 font-mono uppercase tracking-wider">
                      Competitive Excellence
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-4">
                    {[
                      { icon: FaRocket, text: 'JEE Main & Advanced' },
                      { icon: FaTrophy, text: 'NEET Medical Entrance' },
                      { icon: FaGraduationCap, text: 'Foundation Programs' },
                      { icon: FaAward, text: 'Expert Faculty Network' }
                    ].map((feature, index) => (
                      <motion.div
                        key={feature.text}
                        className="flex items-center text-white/90 group-hover:text-white transition-colors text-lg"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 + index * 0.1 }}
                      >
                        <feature.icon className="text-institute-cyan mr-4 text-xl" />
                        <span className="font-medium">{feature.text}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mt-8">
                    <StatCounter value={500} label="IIT Selections" delay={1200} />
                    <StatCounter value={300} label="NEET Qualifiers" delay={1400} />
                    <StatCounter value={15} label="Years Excellence" delay={1600} />
                  </div>

                  {/* CTA */}
                  <div className="text-center mt-8">
                    <motion.div
                      className="inline-flex items-center text-institute-cyan font-semibold text-lg group-hover:text-white transition-colors"
                      whileHover={{ x: 10 }}
                    >
                      <span className="mr-3 font-mono uppercase tracking-wider">EXPLORE PROGRAMS</span>
                      <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>

          {/* School Side - Emerald Garden */}
          <motion.div
            variants={sideVariants}
            onHoverStart={() => setHoveredSide('school')}
            onHoverEnd={() => setHoveredSide(null)}
            className="relative group"
          >
            <Link to="/school" className="block h-full">
              <motion.div
                className={`
                  relative h-full min-h-[500px] rounded-2xl overflow-hidden
                  transition-all duration-700 ease-out
                  ${hoveredSide === 'school' 
                    ? 'scale-105 shadow-2xl shadow-school-sage/20' 
                    : hoveredSide === 'institute' 
                      ? 'scale-95 opacity-75' 
                      : 'scale-100'
                  }
                `}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Background with pattern */}
                <div className="absolute inset-0 bg-emerald-gradient pattern-organic" />
                <div className="absolute inset-0 bg-gradient-to-br from-school-sage/10 via-transparent to-school-forest/20" />
                
                {/* Floating particles */}
                <FloatingParticles type="emerald" />
                
                {/* Glassmorphism overlay */}
                <div className="absolute inset-0 glass-emerald" />
                
                {/* Content */}
                <div className="relative h-full flex flex-col justify-between p-8 lg:p-12">
                  {/* Header */}
                  <div className="text-center">
                    <motion.div
                      variants={iconVariants}
                      className="inline-flex items-center justify-center w-24 h-24 mb-6 floating-icon"
                    >
                      <FaGlobe className="text-5xl text-school-sage" />
                    </motion.div>
                    
                    <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 font-serif">
                      <span className="text-gradient-emerald">Elixir School</span>
                    </h2>
                    
                    <p className="text-xl text-school-sage/80 mb-6 font-serif italic">
                      International Excellence
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-4">
                    {[
                      { icon: FaLeaf, text: 'CBSE Curriculum' },
                      { icon: FaGlobe, text: 'International Baccalaureate' },
                      { icon: FaStar, text: 'IGCSE Programs' },
                      { icon: FaUsers, text: 'Holistic Development' }
                    ].map((feature, index) => (
                      <motion.div
                        key={feature.text}
                        className="flex items-center text-white/90 group-hover:text-white transition-colors text-lg"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 + index * 0.1 }}
                      >
                        <feature.icon className="text-school-sage mr-4 text-xl" />
                        <span className="font-medium font-serif">{feature.text}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mt-8">
                    <StatCounter value={95} label="University Rate" delay={1200} />
                    <StatCounter value={8} label="Teacher Ratio" delay={1400} />
                    <StatCounter value={50} label="Countries" delay={1600} />
                  </div>

                  {/* CTA */}
                  <div className="text-center mt-8">
                    <motion.div
                      className="inline-flex items-center text-school-sage font-semibold text-lg group-hover:text-white transition-colors font-serif"
                      whileHover={{ x: 10 }}
                    >
                      <span className="mr-3">Discover Programs</span>
                      <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-center mt-20"
        >
          <h3 className="text-3xl lg:text-4xl font-bold text-white mb-8">
            Why Choose <span className="text-gradient-quantum">Elixir</span>{' '}
            <span className="text-gradient-emerald">Education</span>?
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: FaStar,
                title: 'Excellence',
                description: 'Proven track record of academic excellence and student success',
                color: 'text-yellow-400'
              },
              {
                icon: FaUsers,
                title: 'Community',
                description: 'Supportive learning environment with personalized attention',
                color: 'text-institute-cyan'
              },
              {
                icon: FaTrophy,
                title: 'Results',
                description: 'Consistent results and successful career placements',
                color: 'text-school-sage'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="text-center stagger-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 + index * 0.2 }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-4 ${item.color}`}>
                  <item.icon className="text-2xl" />
                </div>
                <h4 className="font-semibold text-white mb-3 text-xl">{item.title}</h4>
                <p className="text-gray-400 leading-relaxed text-lg">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="relative z-10 container-custom py-8 mt-16"
      >
        <div className="text-center text-gray-500">
          <p>&copy; 2024 Elixir Education Group. All rights reserved.</p>
          <p className="mt-2 text-sm">Where Precision Meets Elegance</p>
        </div>
      </motion.footer>
    </div>
  )
}

export default Gateway