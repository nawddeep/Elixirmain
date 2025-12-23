import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { FaUser, FaPhone, FaEnvelope, FaGraduationCap, FaCommentDots, FaClock, FaRocket } from 'react-icons/fa'
import Button from '../common/Button'
import { useSubmitInquiry } from '../../hooks/useInquiry'

const schema = yup.object({
  name: yup.string().required('Name is required').min(2, 'Name must be at least 2 characters'),
  phone: yup.string()
    .required('Phone number is required')
    .matches(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit phone number'),
  email: yup.string().email('Please enter a valid email'),
  course: yup.string().required('Please select a course'),
  message: yup.string().max(500, 'Message must be less than 500 characters'),
  requestCallback: yup.boolean(),
  callbackTime: yup.string().when('requestCallback', {
    is: true,
    then: (schema) => schema.required('Please select callback time'),
    otherwise: (schema) => schema.notRequired()
  })
})

const InquiryForm = ({ brand = 'institute', onSuccess }) => {
  const [showCallbackOptions, setShowCallbackOptions] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const submitInquiry = useSubmitInquiry()

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    trigger
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      brand,
      requestCallback: false
    }
  })

  const requestCallback = watch('requestCallback')
  const isQuantumTheme = brand === 'institute'

  const onSubmit = async (data) => {
    try {
      await submitInquiry.mutateAsync(data)
      reset()
      setShowCallbackOptions(false)
      setCurrentStep(1)
      onSuccess?.()
    } catch (error) {
      // Error handled by the hook
    }
  }

  const courseOptions = brand === 'institute' 
    ? [
        { value: 'jee', label: 'JEE (Main + Advanced)', icon: '🚀' },
        { value: 'neet', label: 'NEET Medical', icon: '🧬' },
        { value: 'foundation', label: 'Foundation (Class 8-10)', icon: '⚛️' }
      ]
    : [
        { value: 'cbse', label: 'CBSE Curriculum', icon: '📚' },
        { value: 'ib', label: 'International Baccalaureate (IB)', icon: '🌍' },
        { value: 'igcse', label: 'IGCSE Programs', icon: '🎓' }
      ]

  const nextStep = async () => {
    const fieldsToValidate = currentStep === 1 ? ['name', 'phone'] : ['email', 'course']
    const isValid = await trigger(fieldsToValidate)
    if (isValid) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  const StepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`
              w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-sm
              transition-all duration-300
              ${currentStep >= step
                ? isQuantumTheme 
                  ? 'bg-institute-cyan text-institute-navy shadow-glow-cyan' 
                  : 'bg-school-sage text-white shadow-glow-sage'
                : 'bg-gray-600 text-gray-400'
              }
            `}
          >
            {step}
          </div>
          {step < 3 && (
            <div
              className={`
                w-12 h-1 mx-2 transition-all duration-300
                ${currentStep > step
                  ? isQuantumTheme ? 'bg-institute-cyan' : 'bg-school-sage'
                  : 'bg-gray-600'
                }
              `}
            />
          )}
        </div>
      ))}
    </div>
  )

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <StepIndicator />

      {/* Step 1: Basic Info */}
      {currentStep === 1 && (
        <div className="space-y-6 animate-slide-up">
          <div className="text-center mb-8">
            <h4 className={`text-2xl font-bold mb-3 ${isQuantumTheme ? 'text-white font-mono uppercase tracking-wider' : 'text-school-forest font-serif'}`}>
              {isQuantumTheme ? 'BASIC INFORMATION' : 'Personal Details'}
            </h4>
            <p className={`text-lg ${isQuantumTheme ? 'text-institute-gray' : 'text-school-forest/70'}`}>
              Let's start with your basic details
            </p>
          </div>

          {/* Name */}
          <div>
            <label htmlFor="name" className={`block text-base font-medium mb-3 ${isQuantumTheme ? 'text-institute-gray font-mono uppercase tracking-wider' : 'text-school-forest font-serif'}`}>
              Full Name *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaUser className={isQuantumTheme ? 'text-institute-cyan' : 'text-school-sage'} />
              </div>
              <input
                type="text"
                id="name"
                {...register('name')}
                className={`${isQuantumTheme ? 'input-quantum' : 'input-emerald'} pl-12 text-lg`}
                placeholder="Enter your full name"
              />
            </div>
            {errors.name && (
              <p className="mt-2 text-base text-red-400">{errors.name.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className={`block text-sm font-medium mb-2 ${isQuantumTheme ? 'text-institute-gray font-mono uppercase tracking-wider' : 'text-school-forest font-serif'}`}>
              Phone Number *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaPhone className={isQuantumTheme ? 'text-institute-cyan' : 'text-school-sage'} />
              </div>
              <input
                type="tel"
                id="phone"
                {...register('phone')}
                className={`${isQuantumTheme ? 'input-quantum' : 'input-emerald'} pl-10`}
                placeholder="Enter 10-digit phone number"
              />
            </div>
            {errors.phone && (
              <p className="mt-1 text-sm text-red-400">{errors.phone.message}</p>
            )}
          </div>

          <button
            type="button"
            onClick={nextStep}
            className={`w-full ${isQuantumTheme ? 'btn-quantum' : 'btn-emerald'} btn-ripple`}
          >
            <span className={isQuantumTheme ? 'font-mono uppercase tracking-wider' : ''}>
              Continue
            </span>
            <FaRocket className="ml-2" />
          </button>
        </div>
      )}

      {/* Step 2: Course & Email */}
      {currentStep === 2 && (
        <div className="space-y-6 animate-slide-up">
          <div className="text-center mb-6">
            <h4 className={`text-lg font-bold mb-2 ${isQuantumTheme ? 'text-white font-mono uppercase tracking-wider' : 'text-school-forest font-serif'}`}>
              {isQuantumTheme ? 'COURSE SELECTION' : 'Academic Interests'}
            </h4>
            <p className={isQuantumTheme ? 'text-institute-gray' : 'text-school-forest/70'}>
              Choose your program and provide contact details
            </p>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={`block text-sm font-medium mb-2 ${isQuantumTheme ? 'text-institute-gray font-mono uppercase tracking-wider' : 'text-school-forest font-serif'}`}>
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaEnvelope className={isQuantumTheme ? 'text-institute-cyan' : 'text-school-sage'} />
              </div>
              <input
                type="email"
                id="email"
                {...register('email')}
                className={`${isQuantumTheme ? 'input-quantum' : 'input-emerald'} pl-10`}
                placeholder="Enter your email address"
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
            )}
          </div>

          {/* Course */}
          <div>
            <label htmlFor="course" className={`block text-sm font-medium mb-2 ${isQuantumTheme ? 'text-institute-gray font-mono uppercase tracking-wider' : 'text-school-forest font-serif'}`}>
              Course of Interest *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaGraduationCap className={isQuantumTheme ? 'text-institute-cyan' : 'text-school-sage'} />
              </div>
              <select
                id="course"
                {...register('course')}
                className={`${isQuantumTheme ? 'input-quantum' : 'input-emerald'} pl-10`}
              >
                <option value="">Select a course</option>
                {courseOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.icon} {option.label}
                  </option>
                ))}
              </select>
            </div>
            {errors.course && (
              <p className="mt-1 text-sm text-red-400">{errors.course.message}</p>
            )}
          </div>

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={prevStep}
              className={`flex-1 ${isQuantumTheme ? 'btn-outline-quantum' : 'btn-outline-emerald'}`}
            >
              Back
            </button>
            <button
              type="button"
              onClick={nextStep}
              className={`flex-1 ${isQuantumTheme ? 'btn-quantum' : 'btn-emerald'} btn-ripple`}
            >
              <span className={isQuantumTheme ? 'font-mono uppercase tracking-wider' : ''}>
                Continue
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Message & Callback */}
      {currentStep === 3 && (
        <div className="space-y-6 animate-slide-up">
          <div className="text-center mb-6">
            <h4 className={`text-lg font-bold mb-2 ${isQuantumTheme ? 'text-white font-mono uppercase tracking-wider' : 'text-school-forest font-serif'}`}>
              {isQuantumTheme ? 'ADDITIONAL DETAILS' : 'Final Details'}
            </h4>
            <p className={isQuantumTheme ? 'text-institute-gray' : 'text-school-forest/70'}>
              Any specific requirements or questions?
            </p>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className={`block text-sm font-medium mb-2 ${isQuantumTheme ? 'text-institute-gray font-mono uppercase tracking-wider' : 'text-school-forest font-serif'}`}>
              Message
            </label>
            <div className="relative">
              <div className="absolute top-3 left-3 pointer-events-none">
                <FaCommentDots className={isQuantumTheme ? 'text-institute-cyan' : 'text-school-sage'} />
              </div>
              <textarea
                id="message"
                rows={4}
                {...register('message')}
                className={`${isQuantumTheme ? 'input-quantum' : 'input-emerald'} pl-10 pt-3 resize-none`}
                placeholder="Any specific questions or requirements..."
              />
            </div>
            {errors.message && (
              <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>
            )}
          </div>

          {/* Callback Request */}
          <div className={`p-4 rounded-lg border ${isQuantumTheme ? 'bg-institute-cyan/5 border-institute-cyan/20' : 'bg-school-sage/5 border-school-sage/20'}`}>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="requestCallback"
                {...register('requestCallback')}
                onChange={(e) => setShowCallbackOptions(e.target.checked)}
                className={`h-4 w-4 rounded focus:ring-2 ${isQuantumTheme ? 'text-institute-cyan focus:ring-institute-cyan border-institute-cyan/30' : 'text-school-sage focus:ring-school-sage border-school-sage/30'}`}
              />
              <label htmlFor="requestCallback" className={`ml-3 block text-sm ${isQuantumTheme ? 'text-institute-gray' : 'text-school-forest'}`}>
                Request a callback
              </label>
            </div>
          </div>

          {/* Callback Time */}
          {(requestCallback || showCallbackOptions) && (
            <div className="animate-slide-down">
              <label htmlFor="callbackTime" className={`block text-sm font-medium mb-2 ${isQuantumTheme ? 'text-institute-gray font-mono uppercase tracking-wider' : 'text-school-forest font-serif'}`}>
                Preferred Callback Time *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaClock className={isQuantumTheme ? 'text-institute-cyan' : 'text-school-sage'} />
                </div>
                <select
                  id="callbackTime"
                  {...register('callbackTime')}
                  className={`${isQuantumTheme ? 'input-quantum' : 'input-emerald'} pl-10`}
                >
                  <option value="">Select preferred time</option>
                  <option value="morning">🌅 Morning (9 AM - 12 PM)</option>
                  <option value="afternoon">☀️ Afternoon (12 PM - 5 PM)</option>
                  <option value="evening">🌆 Evening (5 PM - 8 PM)</option>
                </select>
              </div>
              {errors.callbackTime && (
                <p className="mt-1 text-sm text-red-400">{errors.callbackTime.message}</p>
              )}
            </div>
          )}

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={prevStep}
              className={`flex-1 ${isQuantumTheme ? 'btn-outline-quantum' : 'btn-outline-emerald'}`}
            >
              Back
            </button>
            <button
              type="submit"
              disabled={submitInquiry.isPending}
              className={`flex-1 ${isQuantumTheme ? 'btn-quantum' : 'btn-emerald'} btn-ripple`}
            >
              {submitInquiry.isPending ? (
                <div className="flex items-center">
                  <div className="spinner mr-2"></div>
                  <span className={isQuantumTheme ? 'font-mono uppercase tracking-wider' : ''}>
                    Submitting...
                  </span>
                </div>
              ) : (
                <span className={isQuantumTheme ? 'font-mono uppercase tracking-wider' : ''}>
                  Submit Inquiry
                </span>
              )}
            </button>
          </div>
        </div>
      )}

      <p className={`text-xs text-center ${isQuantumTheme ? 'text-institute-gray' : 'text-school-forest/70'}`}>
        By submitting this form, you agree to our terms and conditions.
      </p>
    </form>
  )
}

export default InquiryForm