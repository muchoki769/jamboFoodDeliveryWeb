// // components/sections/ContactSection.tsx
// 'use client'

// import { useState } from 'react'
// import { motion } from 'framer-motion'
// import { Mail, Phone, MapPin, Send, Clock, Loader2, CheckCircle } from 'lucide-react'
// import { supportAPI } from '@/app/lib/api'

// export default function ContactSection() {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     subject: '',
//     message: '',
//   })

//   const [isSubmitting, setIsSubmitting] = useState(false)
//   const [submitSuccess, setSubmitSuccess] = useState(false)
//   const [submitError, setSubmitError] = useState('')

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setIsSubmitting(true)
//     setSubmitError('')
//     // Handle contact form submission
//      try {
//       await supportAPI.contact(formData)
//       setSubmitSuccess(true)
//       setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
//       // Reset success message after 5 seconds
//       setTimeout(() => {
//         setSubmitSuccess(false)
//       }, 5000)
//     } catch (err: any) {
//       setSubmitError(err.response?.data?.message || 'Failed to send message. Please try again.')
//     } finally {
//       setIsSubmitting(false)
//     }
//   }
    
  

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     })
//   }

//   return (
//     <section id="contact" className="py-20 bg-white">
//       <div className="section-padding">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">
//             Get in <span className="gradient-text">Touch</span>
//           </h2>
//           <p className="text-gray-600 max-w-2xl mx-auto text-lg">
//             Have questions? We're here to help. Contact our support team for assistance.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
//           {/* Contact Form */}
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//           >
//             <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
//               <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h3>
              
//                {submitSuccess && (
//                 <div className="mb-6 bg-green-50 text-green-700 p-4 rounded-lg flex items-center space-x-3">
//                   <CheckCircle className="w-5 h-5 flex-shrink-0" />
//                   <div>
//                     <p className="font-medium">Message sent successfully!</p>
//                     <p className="text-sm">We'll get back to you within 24 hours.</p>
//                   </div>
//                 </div>
//               )}
              
//               {submitError && (
//                 <div className="mb-6 bg-red-50 text-red-700 p-4 rounded-lg">
//                   <p className="font-medium">Error: {submitError}</p>
//                 </div>
//               )}
              

//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Your Name
//                     </label>
//                     <input
//                       type="text"
//                       name="name"
//                       value={formData.name}
//                       onChange={handleChange}
//                       required
//                        disabled={isSubmitting}
        
//                       className="input-field  disabled:bg-gray-50"
//                       placeholder="Enter your name"
//                     />
//                   </div>
                  
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Email Address
//                     </label>
//                     <input
//                       type="email"
//                       name="email"
//                       value={formData.email}
//                       onChange={handleChange}
//                       required
//                        disabled={isSubmitting}
//                       className="input-field disabled:bg-gray-50"
//                       placeholder="you@example.com"
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Phone Number
//                     </label>
//                     <input
//                       type="tel"
//                       name="phone"
//                       value={formData.phone}
//                       onChange={handleChange}
//                        disabled={isSubmitting}
//                       className="input-field disabled:bg-gray-50"
//                       placeholder="07XX XXX XXX"
//                     />
//                   </div>
                  
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">
//                       Subject
//                     </label>
//                     <input
//                       type="text"
//                       name="subject"
//                       value={formData.subject}
//                       onChange={handleChange}
//                       required
//                        disabled={isSubmitting}
//                       className="input-field disabled:bg-gray-50"
//                       placeholder="What is this regarding?"
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-2">
//                     Message
//                   </label>
//                   <textarea
//                     name="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     required
//                      disabled={isSubmitting}
//                     rows={4}
//                     className="input-field disabled:bg-gray-50"
//                     placeholder="How can we help you?"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
//                 >

//                   {/* <span>Send Message</span>
//                   <Send className="w-5 h-5" /> */}
//                   {isSubmitting ? (
//                     <>
//                       <Loader2 className="w-5 h-5 animate-spin" />
//                       <span>Sending...</span>
//                     </>
//                   ) : (
//                     <>
//                       <span>Send Message</span>
//                       <Send className="w-5 h-5" />
//                     </>
//                   )}
//                 </button>
//               </form>
//             </div>
//           </motion.div>

//           {/* Contact Information */}
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6 }}
//             viewport={{ once: true }}
//             className="space-y-8"
//           >
//             {/* Contact Cards */}
//             <div className="space-y-6">
//               <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200">
//                 <div className="flex items-start space-x-4">
//                   <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
//                     <Mail className="w-6 h-6 text-primary-600" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-1">Email Support</h4>
//                     <p className="text-gray-600 mb-2">We'll respond within 24 hours</p>
//                     <a href="mailto:support@jambofood.com" className="text-primary-600 hover:underline">
//                       support@jambofood.com
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200">
//                 <div className="flex items-start space-x-4">
//                   <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
//                     <Phone className="w-6 h-6 text-primary-600" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-1">Phone Support</h4>
//                     <p className="text-gray-600 mb-2">Available Monday to Friday, 8AM-8PM</p>
//                     <a href="tel:+254700123456" className="text-primary-600 hover:underline">
//                       +254 700 123 456
//                     </a>
//                   </div>
//                 </div>
//               </div>

//               <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200">
//                 <div className="flex items-start space-x-4">
//                   <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
//                     <MapPin className="w-6 h-6 text-primary-600" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-1">Headquarters</h4>
//                     <p className="text-gray-600">Westlands, Nairobi, Kenya</p>
//                   </div>
//                 </div>
//               </div>

//               <div className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-2xl border border-gray-200">
//                 <div className="flex items-start space-x-4">
//                   <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
//                     <Clock className="w-6 h-6 text-primary-600" />
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-gray-900 mb-1">Support Hours</h4>
//                     <p className="text-gray-600">24/7 Customer Support via Chat</p>
//                     <p className="text-gray-600 text-sm">Phone: Mon-Fri, 8AM-8PM</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Support Note */}
//             <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-6">
//               <h4 className="font-bold text-gray-900 mb-2">Need immediate help?</h4>
//               <p className="text-gray-600 mb-4">
//                 For urgent inquiries, please call our support line. For restaurant partnership 
//                 inquiries, visit our restaurant onboarding page.
//               </p>
//               <a
//                 href="https://jambofooddeliverybackend-754053186113.europe-west1.run.app/restaurant/onboard"
//                 className="text-primary-600 hover:underline font-semibold"
//               >
//                 Restaurant Partnership →
//               </a>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   )
// }

'use client'

import { FormEvent, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react'
import axios from 'axios'
import { supportAPI } from '../../lib/api'

const COLORS = {
  surface: '#FFFFFF',
  ink: '#26251F',
  primary: '#1F4B3F',
  accent: '#C97A3D',
  muted: '#78766E',
  border: '#E6E4DC',
}

const ROLES = [
  { value: 'restaurant', label: 'Restaurant owner' },
  { value: 'rider', label: 'Rider' },
  { value: 'other', label: 'Other' },
]

export default function Contact() {
  const [role, setRole] = useState('restaurant')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [submitSuccess, setSubmitSuccess] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')
    setSubmitSuccess(false)

    const roleLabel = ROLES.find((item) => item.value === role)?.label ?? role

    try {
      await supportAPI.contact({
        name,
        email,
        phone,
        subject: `Contact form — ${roleLabel}`,
        message,
      })
      setSubmitSuccess(true)
      setName('')
      setEmail('')
      setPhone('')
      setMessage('')
    } catch (error) {
      const backendMessage = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message
        : undefined
      setSubmitError(backendMessage || 'Your message could not be sent. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 md:py-28" style={{ backgroundColor: COLORS.surface }}>
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-12 md:grid-cols-2"
        >
          <div>
            <h2
              className="text-[28px] font-semibold tracking-tight md:text-[34px]"
              style={{ color: COLORS.ink, fontFamily: 'var(--font-heading, sans-serif)' }}
            >
              Want to partner with us?
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed" style={{ color: COLORS.muted }}>
              Have a question, run a restaurant, or want to ride for Jambo?
              Send our team a message and we&apos;ll be in touch.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex gap-2">
              {ROLES.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRole(r.value)}
                  aria-pressed={role === r.value}
                  className="rounded-full border px-4 py-2 text-[13px] transition-colors"
                  style={{
                    borderColor: role === r.value ? COLORS.primary : COLORS.border,
                    backgroundColor: role === r.value ? COLORS.primary : 'transparent',
                    color: role === r.value ? '#FFFFFF' : COLORS.ink,
                  }}
                >
                  {r.label}
                </button>
              ))}
            </div>

            {submitSuccess && (
              <p role="status" className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-[14px] text-green-800">
                <CheckCircle2 size={18} />
                Message sent. Our team will be in touch soon.
              </p>
            )}
            {submitError && (
              <p role="alert" className="rounded-lg bg-red-50 p-3 text-[14px] text-red-800">
                {submitError}
              </p>
            )}

            <input
              required
              aria-label="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="rounded-lg border px-4 py-3 text-[14px] outline-none"
              style={{ borderColor: COLORS.border, color: COLORS.ink }}
              disabled={isSubmitting}
            />
            <input
              required
              type="email"
              aria-label="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="rounded-lg border px-4 py-3 text-[14px] outline-none"
              style={{ borderColor: COLORS.border, color: COLORS.ink }}
              disabled={isSubmitting}
            />
            <input
              type="tel"
              aria-label="Phone number (optional)"
              autoComplete="tel"
              maxLength={32}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number (optional)"
              className="rounded-lg border px-4 py-3 text-[14px] outline-none"
              style={{ borderColor: COLORS.border, color: COLORS.ink }}
              disabled={isSubmitting}
            />
            <textarea
              required
              aria-label="Your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                role === 'restaurant'
                  ? 'Tell us about your restaurant'
                  : role === 'rider'
                  ? 'Tell us about yourself and where you\u2019d ride'
                  : 'How can we help?'
              }
              rows={4}
              className="resize-none rounded-lg border px-4 py-3 text-[14px] outline-none"
              style={{ borderColor: COLORS.border, color: COLORS.ink }}
              disabled={isSubmitting}
            />
            <button
              type="submit"
              className="rounded-full px-6 py-3 text-[14px] font-medium text-white"
              style={{ backgroundColor: COLORS.primary }}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <LoaderCircle size={16} className="animate-spin" />
                  Sending...
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  Send message
                  <ArrowRight size={16} />
                </span>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}