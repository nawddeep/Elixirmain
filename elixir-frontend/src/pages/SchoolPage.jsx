import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { 
  FaArrowLeft, 
  FaPhone, 
  FaGlobe, 
  FaUsers, 
  FaAward,
  FaLeaf,
  FaStar,
  FaGraduationCap,
  FaBookOpen,
  FaHeart,
  FaTree,
  FaSun,
  FaCompass,
  FaPalette,
  FaMusic,
  FaFlask,
  FaRunning,
  FaUtensils
} from 'react-icons/fa'
import InquiryForm from '../components/forms/InquiryForm'

const SchoolPage = () => {
  const [showInquiryForm, setShowInquiryForm] = useState(false)
  const [activeProgram, setActiveProgram] = useState('cbse')
  const heroRef = useRef(null)
  const statsRef = useRef(null)
  const isHeroInView = useInView(heroRef, { once: true })
  const isStatsInView = useInView(statsRef, { once: true })

  useEffect(() => {
    document.title = 'Elixir School - Nurturing Excellence with Elegance'
  }, [])

  const programs = [
    {
      id: 'cbse',
      name: 'CBSE Curriculum',
      grades: 'K-12',
      description: 'Comprehensive CBSE education with modern pedagogical approaches and holistic development',
      features: [
        'NCERT-Based Learning',
        'Board Exam Excellence',
        'Co-curricular Activities',
        'Career Counseling',
        'Digital Learning Tools',
        'Parent Partnership'
      ],
      icon: FaBookOpen,
      color: 'school-sage',
      stats: { acceptance: 98, ratio: '1:12', programs: 25 }
    },
    {
      id: 'ib',
      name: 'International Baccalaureate',
      grades: '11-12',
      description: 'Globally recognized program fostering critical thinking and international mindedness',
      features: [
        'Global Recognition',
        'Critical Thinking',
        'Extended Essay',
        'Theory of Knowledge',
        'Creativity, Activity, Service',
        'University Preparation'
      ],
      icon: FaGlobe,
      color: 'blue-500',
      stats: { acceptance: 95, ratio: '1:8', programs: 15 }
    },
    {
      id: 'igcse',
      name: 'IGCSE Programs',
      grades: '9-10',
      description: 'Cambridge International curriculum with flexible subject combinations and global standards',
      features: [
        'Cambridge Standards',
        'Flexible Subjects',
        'International Recognition',
        'University Pathways',
        'Practical Learning',
        'Global Assessment'
      ],
      icon: FaCompass,
      color: 'purple-500',
      stats: { acceptance: 92, ratio: '1:10', programs: 20 }
    }
  ]

  const facilities = [
    { name: 'Smart Classrooms', icon: FaBookOpen, description: 'Technology-enhanced learning spaces with interactive boards' },
    { name: 'Science Laboratories', icon: FaFlask, description: 'State-of-the-art labs for physics, chemistry, and biology' },
    { name: 'Sports Complex', icon: FaRunning, description: 'Multi-sport facilities including swimming pool and courts' },
    { name: 'Arts Studio', icon: FaPalette, description: 'Creative spaces for visual arts, music, and performing arts' },
    { name: 'Music Room', icon: FaMusic, description: 'Professional music studio with instruments and recording equipment' },
    { name: 'Cafeteria', icon: FaUtensils, description: 'Nutritious meals with organic and locally sourced ingredients' }
  ]

  const achievements = [
    { icon: FaGraduationCap, value: '95%', label: 'University Acceptance', color: 'text-school-sage' },
    { icon: FaUsers, value: '1:8', label: 'Teacher Ratio', color: 'text-school-gold' },
    { icon: FaGlobe, value: '50+', label: 'Countries', color: 'text-emerald-400' },
    { icon: FaAward, value: '20+', label: 'Years Excellence', color: 'text-blue-400' }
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
      <span className="font-serif">
        {value.includes(':') ? `1:${count}` : count}{value.includes('%') ? '%' : value.includes('+') ? '+' : ''}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-school-forest">
      {/* Skip to content */}
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Header */}
      <header className="bg-school-forest/95 backdrop-blur-md border-b border-school-sage/20 sticky top-0 z-50">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                to="/" 
                className="flex items-center text-school-sage/80 hover:text-school-sage transition-colors group"
              >
                <FaArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
                <span className="font-serif">Back to Gateway</span>
              </Link>
              <div className="h-6 w-px bg-school-sage/30"></div>
              <div className="flex items-center space-x-3">
                <FaLeaf className="text-2xl text-school-sage animate-float" />
                <h1 className="text-2xl font-bold text-gradient-emerald font-serif">
                  Elixir School
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <a 
                href="tel:+919876543211" 
                className="hidden md:flex items-center text-school-sage/80 hover:text-school-sage transition-colors"
              >
                <FaPhone className="mr-2" />
                <span>+91 98765 43211</span>
              </a>
              <button
                onClick={() => setShowInquiryForm(true)}
                className="btn-emerald btn-ripple"
              >
                <span>Enquire Now</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative bg-emerald-gradient pattern-organic section-padding overflow-hidden"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-school-sage/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -15, 0],
                opacity: [0.2, 0.6, 0.2],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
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
                className="inline-flex items-center space-x-2 bg-school-sage/10 backdrop-blur-sm border border-school-sage/20 rounded-full px-4 py-2 mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 }}
              >
                <FaSun className="text-school-gold" />
                <span className="text-school-sage font-serif text-sm">
                  Nurturing Excellence
                </span>
              </motion.div>

              <h1 className="text-5xl lg:text-8xl font-bold mb-8 leading-tight font-serif">
                <span className="text-white">Nurturing</span>{' '}
                <span className="text-gradient-emerald">Global</span>
                <br />
                <span className="text-gradient-emerald">Citizens</span>{' '}
                <span className="text-white">with</span>
                <br />
                <span className="text-school-sage">Elegance</span>
              </h1>

              <p className="text-2xl mb-10 text-school-sage/80 leading-relaxed">
                Experience world-class international education where 
                <span className="text-school-sage font-semibold"> academic excellence</span> meets 
                <span className="text-school-sage font-semibold"> holistic development</span> in a nurturing environment.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setShowInquiryForm(true)}
                  className="btn-emerald btn-ripple"
                >
                  <FaHeart className="mr-2" />
                  <span>Schedule Visit</span>
                </button>
                <a 
                  href="#programs" 
                  className="btn-outline-emerald"
                >
                  <FaLeaf className="mr-2" />
                  <span>Explore Programs</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="glass-emerald rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6 font-serif">
                  Our Achievements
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
                      <div className="text-school-sage/80 text-sm font-serif">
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

      {/* Programs Section */}
      <section id="programs" className="section-padding bg-school-forest-light">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 font-serif">
              Academic <span className="text-gradient-emerald">Programs</span>
            </h2>
            <p className="text-2xl text-school-sage/80 max-w-3xl mx-auto">
              Internationally recognized curricula designed to nurture young minds and prepare them for global success.
            </p>
          </motion.div>

          {/* Program Tabs */}
          <div className="flex justify-center mb-12">
            <div className="glass-emerald rounded-full p-2">
              {programs.map((program) => (
                <button
                  key={program.id}
                  onClick={() => setActiveProgram(program.id)}
                  className={`px-6 py-3 rounded-full font-serif text-sm transition-all duration-300 ${
                    activeProgram === program.id
                      ? 'bg-school-sage text-white shadow-glow-sage'
                      : 'text-school-sage/80 hover:text-school-sage'
                  }`}
                >
                  {program.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Active Program Details */}
          <motion.div
            key={activeProgram}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            {programs.filter(program => program.id === activeProgram).map((program) => (
              <div key={program.id} className="card-emerald">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center mb-6">
                      <div className={`p-3 rounded-full bg-${program.color}/20 mr-4`}>
                        <program.icon className={`text-2xl text-${program.color}`} />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white font-serif">
                          {program.name}
                        </h3>
                        <p className="text-school-sage/80 text-lg">Grades: {program.grades}</p>
                      </div>
                    </div>

                    <p className="text-school-sage/80 mb-8 leading-relaxed text-lg">
                      {program.description}
                    </p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-school-sage font-serif">
                          {program.stats.acceptance}%
                        </div>
                        <div className="text-xs text-school-sage/60 font-serif">Acceptance</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-school-sage font-serif">
                          {program.stats.ratio}
                        </div>
                        <div className="text-xs text-school-sage/60 font-serif">Teacher Ratio</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-school-sage font-serif">
                          {program.stats.programs}+
                        </div>
                        <div className="text-xs text-school-sage/60 font-serif">Programs</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-white mb-4 font-serif">
                      Program Features
                    </h4>
                    <ul className="space-y-3 mb-8">
                      {program.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-school-sage/80">
                          <div className="w-2 h-2 bg-school-sage rounded-full mr-3 animate-pulse"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => setShowInquiryForm(true)}
                      className="btn-emerald w-full btn-ripple"
                    >
                      <span>Learn More</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="section-padding bg-school-forest">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 font-serif">
              World-Class <span className="text-gradient-emerald">Facilities</span>
            </h2>
            <p className="text-xl text-school-sage/80">
              State-of-the-art infrastructure designed to inspire learning and creativity
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <motion.div
                key={facility.name}
                className="card-emerald text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-school-sage/20 mb-4 group-hover:bg-school-sage/30 transition-colors">
                  <facility.icon className="text-2xl text-school-sage" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 font-serif">{facility.name}</h3>
                <p className="text-school-sage/80 leading-relaxed">{facility.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-school-forest-light">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-white mb-6 font-serif">
                Visit Our <span className="text-gradient-emerald">Campus</span>
              </h2>
              <p className="text-xl text-school-sage/80 mb-8 leading-relaxed">
                Experience our nurturing environment firsthand. Schedule a campus tour and discover 
                how we cultivate excellence with elegance in every aspect of education.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center group">
                  <div className="p-3 rounded-full bg-school-sage/20 mr-4 group-hover:bg-school-sage/30 transition-colors">
                    <FaPhone className="text-school-sage" />
                  </div>
                  <div>
                    <p className="text-white font-serif">+91 98765 43211</p>
                    <p className="text-school-sage/80 text-sm">Admissions Office</p>
                  </div>
                </div>
                <div className="flex items-center group">
                  <div className="p-3 rounded-full bg-school-sage/20 mr-4 group-hover:bg-school-sage/30 transition-colors">
                    <FaGlobe className="text-school-sage" />
                  </div>
                  <div>
                    <p className="text-white">admissions@elixirschool.com</p>
                    <p className="text-school-sage/80 text-sm">Quick Response Guaranteed</p>
                  </div>
                </div>
                <div className="flex items-center group">
                  <div className="p-3 rounded-full bg-school-sage/20 mr-4 group-hover:bg-school-sage/30 transition-colors">
                    <FaTree className="text-school-sage" />
                  </div>
                  <div>
                    <p className="text-white">456 Garden Avenue, Green City</p>
                    <p className="text-school-sage/80 text-sm">State 654321, India</p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <button
                  onClick={() => setShowInquiryForm(true)}
                  className="btn-emerald"
                >
                  <FaHeart className="mr-2" />
                  <span>Schedule Tour</span>
                </button>
                <a
                  href="/brochure.pdf"
                  className="btn-outline-emerald"
                >
                  <FaBookOpen className="mr-2" />
                  <span>Download Brochure</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              className="glass-emerald rounded-2xl p-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-white mb-6 font-serif">
                Admission Inquiry
              </h3>
              <InquiryForm
                brand="school"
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
            className="glass-emerald rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-white font-serif">
                Admission Inquiry
              </h3>
              <button
                onClick={() => setShowInquiryForm(false)}
                className="text-school-sage/80 hover:text-school-sage transition-colors text-2xl"
              >
                ✕
              </button>
            </div>
            <InquiryForm
              brand="school"
              onSuccess={() => setShowInquiryForm(false)}
            />
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default SchoolPage