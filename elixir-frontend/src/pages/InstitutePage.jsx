import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { 
  FaArrowLeft, 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaWhatsapp,
  FaAtom,
  FaRocket,
  FaDna,
  FaChartLine,
  FaStar,
  FaTrophy,
  FaUsers,
  FaGraduationCap,
  FaFlask,
  FaCalculator,
  FaMicroscope,
  FaAward,
  FaCertificate,
  FaBookOpen,
  FaLaptop,
  FaHeadset
} from 'react-icons/fa'
import InquiryForm from '../components/forms/InquiryForm'

const InstitutePage = () => {
  const [showInquiryForm, setShowInquiryForm] = useState(false)
  const [activeTab, setActiveTab] = useState('jee')
  const [visibleStats, setVisibleStats] = useState({})
  const heroRef = useRef(null)
  const statsRef = useRef(null)
  const isHeroInView = useInView(heroRef, { once: true })
  const isStatsInView = useInView(statsRef, { once: true })

  useEffect(() => {
    document.title = 'Elixir Institute - Precision in Competitive Excellence'
  }, [])

  const courses = [
    {
      id: 'jee',
      name: 'JEE Main + Advanced',
      duration: '2 Years',
      description: 'Comprehensive preparation for IIT-JEE with cutting-edge methodology and expert faculty',
      features: [
        'Live Interactive Classes',
        'AI-Powered Mock Tests',
        'Doubt Clearing Sessions',
        'Digital Study Material',
        'Performance Analytics',
        'IIT Alumni Mentorship'
      ],
      fee: '₹1,20,000',
      popular: true,
      icon: FaRocket,
      color: 'institute-cyan',
      stats: { selections: 450, toppers: 23, success: 89 }
    },
    {
      id: 'neet',
      name: 'NEET Medical Entrance',
      duration: '2 Years',
      description: 'Complete medical entrance preparation with specialized biology focus',
      features: [
        'Biology Specialized Faculty',
        'Medical Mock Tests',
        'NCERT Deep Dive',
        'Previous Year Analysis',
        'Counseling Support',
        'College Guidance'
      ],
      fee: '₹1,00,000',
      popular: false,
      icon: FaDna,
      color: 'emerald-500',
      stats: { selections: 320, toppers: 18, success: 85 }
    },
    {
      id: 'foundation',
      name: 'Foundation Course',
      duration: '1 Year',
      description: 'Strong foundation building for Class 8-10 students with future focus',
      features: [
        'Concept Building',
        'Regular Assessments',
        'Parent Meetings',
        'Career Guidance',
        'Olympiad Preparation',
        'Skill Development'
      ],
      fee: '₹60,000',
      popular: false,
      icon: FaAtom,
      color: 'yellow-400',
      stats: { selections: 180, toppers: 12, success: 92 }
    }
  ]

  const toppers = [
    { 
      name: 'Arjun Sharma', 
      rank: 'AIR 12', 
      exam: 'JEE Advanced 2024', 
      image: '/api/placeholder/120/120',
      college: 'IIT Bombay',
      branch: 'Computer Science'
    },
    { 
      name: 'Priya Patel', 
      rank: 'AIR 8', 
      exam: 'NEET 2024', 
      image: '/api/placeholder/120/120',
      college: 'AIIMS Delhi',
      branch: 'MBBS'
    },
    { 
      name: 'Rohit Kumar', 
      rank: 'AIR 45', 
      exam: 'JEE Main 2024', 
      image: '/api/placeholder/120/120',
      college: 'NIT Trichy',
      branch: 'Mechanical'
    },
    { 
      name: 'Sneha Gupta', 
      rank: 'AIR 23', 
      exam: 'NEET 2024', 
      image: '/api/placeholder/120/120',
      college: 'JIPMER',
      branch: 'MBBS'
    }
  ]

  const faculty = [
    {
      name: 'Dr. Rajesh Verma',
      subject: 'Physics',
      experience: '15 Years',
      qualification: 'Ph.D IIT Delhi',
      rating: 4.9,
      image: '/api/placeholder/100/100'
    },
    {
      name: 'Prof. Meera Singh',
      subject: 'Chemistry',
      experience: '12 Years',
      qualification: 'M.Sc, B.Ed',
      rating: 4.8,
      image: '/api/placeholder/100/100'
    },
    {
      name: 'Dr. Amit Joshi',
      subject: 'Mathematics',
      experience: '18 Years',
      qualification: 'Ph.D IIT Kanpur',
      rating: 4.9,
      image: '/api/placeholder/100/100'
    },
    {
      name: 'Dr. Kavita Sharma',
      subject: 'Biology',
      experience: '10 Years',
      qualification: 'MBBS, M.Sc',
      rating: 4.7,
      image: '/api/placeholder/100/100'
    }
  ]

  const achievements = [
    { icon: FaTrophy, value: '500+', label: 'IIT Selections', color: 'text-yellow-400' },
    { icon: FaAward, value: '300+', label: 'NEET Qualifiers', color: 'text-institute-cyan' },
    { icon: FaCertificate, value: '15+', label: 'Years Excellence', color: 'text-emerald-400' },
    { icon: FaStar, value: '95%', label: 'Success Rate', color: 'text-purple-400' }
  ]

  const AnimatedCounter = ({ value, duration = 2000, inView }) => {
    const [count, setCount] = useState(0)
    const numericValue = parseInt(value.replace(/\D/g, ''))

    useEffect(() => {
      if (!inView) return

      let startTime = null
      const animate = (currentTime) => {
        if (startTime === null) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / duration, 1)
        
        setCount(Math.floor(progress * numericValue))
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      
      requestAnimationFrame(animate)
    }, [inView, numericValue, duration])

    return (
      <span className="font-mono">
        {count}{value.includes('%') ? '%' : '+'}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-institute-navy">
      {/* Skip to content */}
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Header */}
      <header className="bg-institute-navy/95 backdrop-blur-md border-b border-institute-cyan/20 sticky top-0 z-50">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                to="/" 
                className="flex items-center text-institute-gray hover:text-institute-cyan transition-colors group"
              >
                <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
                <span className="font-mono uppercase tracking-wider">Back to Gateway</span>
              </Link>
              <div className="h-6 w-px bg-institute-cyan/30"></div>
              <div className="flex items-center space-x-3">
                <FaAtom className="text-2xl text-institute-cyan animate-pulse-glow" />
                <h1 className="text-2xl font-bold text-gradient-quantum font-mono uppercase tracking-wider">
                  Elixir Institute
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a 
                href="tel:+919876543210" 
                className="hidden md:flex items-center text-institute-gray hover:text-institute-cyan transition-colors"
              >
                <FaPhone className="mr-2" />
                <span className="font-mono">+91 98765 43210</span>
              </a>
              <button
                onClick={() => setShowInquiryForm(true)}
                className="btn-quantum btn-ripple pulse-ring"
              >
                <span className="font-mono uppercase tracking-wider">Enquire Now</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative bg-quantum-gradient pattern-hexagon section-padding overflow-hidden"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-institute-cyan/30 rounded-full"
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

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center space-x-2 bg-institute-cyan/10 backdrop-blur-sm border border-institute-cyan/20 rounded-full px-4 py-2 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
              >
                <FaRocket className="text-institute-cyan" />
                <span className="text-institute-cyan font-mono text-sm uppercase tracking-wider">
                  Precision Engineering
                </span>
              </motion.div>

              <h1 className="text-5xl lg:text-8xl font-bold mb-8 leading-tight">
                <span className="text-white">Crack</span>{' '}
                <span className="text-gradient-quantum font-mono">JEE</span>{' '}
                <span className="text-white">&</span>{' '}
                <span className="text-gradient-quantum font-mono">NEET</span>
                <br />
                <span className="text-white">with</span>{' '}
                <span className="text-institute-cyan">Quantum</span>{' '}
                <span className="text-white">Precision</span>
              </h1>

              <p className="text-2xl mb-10 text-institute-gray leading-relaxed">
                Join the elite league of successful students who achieved their dreams through our 
                <span className="text-institute-cyan font-semibold"> scientifically proven methodology</span> and 
                <span className="text-institute-cyan font-semibold"> cutting-edge technology</span>.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setShowInquiryForm(true)}
                  className="btn-quantum btn-ripple"
                >
                  <FaRocket className="mr-2" />
                  <span className="font-mono uppercase tracking-wider">Start Journey</span>
                </button>
                <a 
                  href="#courses" 
                  className="btn-outline-quantum"
                >
                  <FaAtom className="mr-2" />
                  <span className="font-mono uppercase tracking-wider">View Programs</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="glass-quantum rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6 font-mono uppercase tracking-wider">
                  Quantum Achievements
                </h3>
                <div 
                  ref={statsRef}
                  className="grid grid-cols-2 gap-6"
                >
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement.label}
                      className="text-center"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isStatsInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 mb-3 ${achievement.color}`}>
                        <achievement.icon className="text-xl" />
                      </div>
                      <div className={`text-3xl font-bold ${achievement.color} mb-1`}>
                        <AnimatedCounter value={achievement.value} inView={isStatsInView} />
                      </div>
                      <div className="text-institute-gray text-sm font-mono uppercase tracking-wider">
                        {achievement.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="section-padding bg-institute-navy-light">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 font-mono uppercase tracking-wider">
              <span className="text-gradient-quantum">Quantum</span> Programs
            </h2>
            <p className="text-2xl text-institute-gray max-w-3xl mx-auto">
              Engineered for excellence, designed for success. Choose your path to academic supremacy.
            </p>
          </motion.div>

          {/* Course Tabs */}
          <div className="flex justify-center mb-12">
            <div className="glass-quantum rounded-full p-2">
              {courses.map((course) => (
                <button
                  key={course.id}
                  onClick={() => setActiveTab(course.id)}
                  className={`px-6 py-3 rounded-full font-mono uppercase tracking-wider text-sm transition-all duration-300 ${
                    activeTab === course.id
                      ? 'bg-institute-cyan text-institute-navy shadow-glow-cyan'
                      : 'text-institute-gray hover:text-institute-cyan'
                  }`}
                >
                  {course.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Active Course Details */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            {courses.filter(course => course.id === activeTab).map((course) => (
              <div key={course.id} className="card-quantum">
                {course.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-institute-cyan text-institute-navy px-4 py-1 rounded-full text-sm font-mono uppercase tracking-wider font-bold shadow-glow-cyan">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center mb-6">
                      <div className={`p-3 rounded-full bg-${course.color}/20 mr-4`}>
                        <course.icon className={`text-2xl text-${course.color}`} />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white font-mono uppercase tracking-wider">
                          {course.name}
                        </h3>
                        <p className="text-institute-gray text-lg">{course.duration}</p>
                      </div>
                    </div>

                    <p className="text-institute-gray mb-8 leading-relaxed text-lg">
                      {course.description}
                    </p>

                    <div className="text-center mb-6">
                      <div className="text-4xl font-bold text-institute-cyan mb-2 font-mono">
                        {course.fee}
                      </div>
                      <div className="text-institute-gray text-sm font-mono uppercase tracking-wider">
                        Complete Program Fee
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-white mb-4 font-mono uppercase tracking-wider">
                      Program Features
                    </h4>
                    <ul className="space-y-3 mb-8">
                      {course.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-institute-gray">
                          <div className="w-2 h-2 bg-institute-cyan rounded-full mr-3 animate-pulse-glow"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-institute-cyan font-mono">
                          {course.stats.selections}+
                        </div>
                        <div className="text-xs text-institute-gray font-mono uppercase">Selections</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-institute-cyan font-mono">
                          {course.stats.toppers}
                        </div>
                        <div className="text-xs text-institute-gray font-mono uppercase">Top 100</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-institute-cyan font-mono">
                          {course.stats.success}%
                        </div>
                        <div className="text-xs text-institute-gray font-mono uppercase">Success</div>
                      </div>
                    </div>

                    <button
                      onClick={() => setShowInquiryForm(true)}
                      className="btn-quantum w-full btn-ripple"
                    >
                      <span className="font-mono uppercase tracking-wider">Enroll Now</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Toppers Section */}
      <section className="section-padding bg-institute-navy">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 font-mono uppercase tracking-wider">
              <span className="text-gradient-quantum">Quantum</span> Achievers
            </h2>
            <p className="text-xl text-institute-gray">
              Celebrating the brilliance of our students who conquered the impossible
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {toppers.map((topper, index) => (
              <motion.div
                key={topper.name}
                className="card-quantum text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="relative mb-6">
                  <img
                    src={topper.image}
                    alt={topper.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-institute-cyan/30 group-hover:border-institute-cyan transition-colors"
                  />
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <span className="bg-institute-cyan text-institute-navy px-3 py-1 rounded-full text-xs font-mono font-bold shadow-glow-cyan">
                      {topper.rank}
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-white mb-1 font-mono">{topper.name}</h3>
                <p className="text-institute-gray text-sm mb-2">{topper.exam}</p>
                <p className="text-institute-cyan text-sm font-mono">{topper.college}</p>
                <p className="text-institute-gray text-xs">{topper.branch}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="section-padding bg-institute-navy-light">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 font-mono uppercase tracking-wider">
              <span className="text-gradient-quantum">Expert</span> Faculty
            </h2>
            <p className="text-xl text-institute-gray">
              Learn from the best minds in the field of competitive education
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {faculty.map((member, index) => (
              <motion.div
                key={member.name}
                className="card-quantum text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-20 h-20 rounded-full mx-auto object-cover mb-4 border-2 border-institute-cyan/30 group-hover:border-institute-cyan transition-colors"
                />
                <h3 className="font-bold text-white mb-1">{member.name}</h3>
                <p className="text-institute-cyan text-sm mb-2 font-mono">{member.subject}</p>
                <p className="text-institute-gray text-xs mb-2">{member.qualification}</p>
                <p className="text-institute-gray text-xs mb-3">{member.experience}</p>
                <div className="flex items-center justify-center">
                  <FaStar className="text-yellow-400 mr-1" />
                  <span className="text-white font-mono">{member.rating}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-institute-navy">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-white mb-6 font-mono uppercase tracking-wider">
                <span className="text-gradient-quantum">Connect</span> with Us
              </h2>
              <p className="text-xl text-institute-gray mb-8 leading-relaxed">
                Ready to embark on your journey to excellence? Our quantum-powered education system 
                is waiting to transform your potential into success.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center group">
                  <div className="p-3 rounded-full bg-institute-cyan/20 mr-4 group-hover:bg-institute-cyan/30 transition-colors">
                    <FaPhone className="text-institute-cyan" />
                  </div>
                  <div>
                    <p className="text-white font-mono">+91 98765 43210</p>
                    <p className="text-institute-gray text-sm">24/7 Support Available</p>
                  </div>
                </div>
                <div className="flex items-center group">
                  <div className="p-3 rounded-full bg-institute-cyan/20 mr-4 group-hover:bg-institute-cyan/30 transition-colors">
                    <FaEnvelope className="text-institute-cyan" />
                  </div>
                  <div>
                    <p className="text-white font-mono">info@elixirinstitute.com</p>
                    <p className="text-institute-gray text-sm">Quick Response Guaranteed</p>
                  </div>
                </div>
                <div className="flex items-center group">
                  <div className="p-3 rounded-full bg-institute-cyan/20 mr-4 group-hover:bg-institute-cyan/30 transition-colors">
                    <FaMapMarkerAlt className="text-institute-cyan" />
                  </div>
                  <div>
                    <p className="text-white">123 Quantum Street, Tech City</p>
                    <p className="text-institute-gray text-sm">State 123456, India</p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <a
                  href="https://wa.me/919876543210"
                  className="btn-emerald"
                >
                  <FaWhatsapp className="mr-2" />
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={() => setShowInquiryForm(true)}
                  className="btn-quantum"
                >
                  <FaRocket className="mr-2" />
                  <span className="font-mono uppercase tracking-wider">Quick Inquiry</span>
                </button>
              </div>
            </motion.div>

            <motion.div
              className="glass-quantum rounded-2xl p-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-6 font-mono uppercase tracking-wider">
                Send Message
              </h3>
              <InquiryForm
                brand="institute"
                onSuccess={() => setShowInquiryForm(false)}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Inquiry Modal */}
      {showInquiryForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <motion.div
            className="glass-quantum rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-white font-mono uppercase tracking-wider">
                Quick Inquiry
              </h3>
              <button
                onClick={() => setShowInquiryForm(false)}
                className="text-institute-gray hover:text-institute-cyan transition-colors text-2xl"
              >
                ✕
              </button>
            </div>
            <InquiryForm
              brand="institute"
              onSuccess={() => setShowInquiryForm(false)}
            />
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default InstitutePage