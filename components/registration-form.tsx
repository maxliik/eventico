"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Check, Send } from "lucide-react"

export function RegistrationForm() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    jobTitle: "",
    attendeeType: "",
    interests: [] as string[],
    experience: "",
    howHeard: "",
    dietaryRestrictions: "",
    specialRequests: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleInterestChange = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const interests = [
    "E-commerce Strategy",
    "Digital Marketing",
    "Payment Solutions",
    "AI & Automation",
    "Customer Experience",
    "Supply Chain",
  ]

  if (submitted) {
    return (
      <section id="register" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-[#325760]/10 to-background" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <Check size={48} className="text-accent-foreground" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-4"
          >
            Registration Complete!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-muted-foreground text-lg"
          >
            Thank you for registering. We&apos;ll send you confirmation details shortly.
          </motion.p>
        </div>
      </section>
    )
  }

  return (
    <section id="register" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#325760]/10 to-background" />
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-accent uppercase tracking-[0.3em] text-sm font-semibold">Join Us</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-foreground">Register Now</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Secure your spot at the most anticipated e-commerce event of 2025
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 md:p-12"
        >
          {/* Personal Information */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-sm text-primary-foreground">
                1
              </span>
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">Last Name *</label>
                <input
                  type="text"
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="Doe"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="john@company.com"
                />
              </div>
            </div>
          </div>

          {/* Professional Information */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-sm text-primary-foreground">
                2
              </span>
              Professional Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="Acme Inc."
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">Job Title *</label>
                <input
                  type="text"
                  required
                  value={formData.jobTitle}
                  onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="Marketing Director"
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  Attendee Type *
                </label>
                <select
                  required
                  value={formData.attendeeType}
                  onChange={(e) => setFormData({ ...formData, attendeeType: e.target.value })}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="">Select an option</option>
                  <option value="executive">Executive / C-Level</option>
                  <option value="manager">Manager / Director</option>
                  <option value="professional">Professional</option>
                  <option value="entrepreneur">Entrepreneur / Founder</option>
                  <option value="student">Student</option>
                </select>
              </div>
              <div>
                <label className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  E-Commerce Experience *
                </label>
                <select
                  required
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="">Select your experience</option>
                  <option value="beginner">Less than 1 year</option>
                  <option value="intermediate">1-3 years</option>
                  <option value="experienced">3-5 years</option>
                  <option value="expert">5+ years</option>
                </select>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-sm text-primary-foreground">
                3
              </span>
              Areas of Interest
            </h3>
            <p className="text-muted-foreground text-sm mb-4">Select all topics you&apos;re interested in</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {interests.map((interest) => (
                <label
                  key={interest}
                  className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-all ${
                    formData.interests.includes(interest)
                      ? "border-accent bg-accent/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.interests.includes(interest)}
                    onChange={() => handleInterestChange(interest)}
                    className="sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      formData.interests.includes(interest) ? "bg-accent border-accent" : "border-muted-foreground"
                    }`}
                  >
                    {formData.interests.includes(interest) && <Check size={14} className="text-accent-foreground" />}
                  </div>
                  <span className="text-sm text-foreground">{interest}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Additional Information */}
          <div className="mb-10">
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-sm text-primary-foreground">
                4
              </span>
              Additional Information
            </h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  How did you hear about us?
                </label>
                <select
                  value={formData.howHeard}
                  onChange={(e) => setFormData({ ...formData, howHeard: e.target.value })}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="">Select an option</option>
                  <option value="social">Social Media</option>
                  <option value="email">Email Newsletter</option>
                  <option value="colleague">Colleague / Word of Mouth</option>
                  <option value="search">Search Engine</option>
                  <option value="previous">Previous Event Attendee</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  Dietary Restrictions
                </label>
                <input
                  type="text"
                  value={formData.dietaryRestrictions}
                  onChange={(e) => setFormData({ ...formData, dietaryRestrictions: e.target.value })}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="Vegetarian, vegan, gluten-free, allergies, etc."
                />
              </div>
              <div>
                <label className="block text-sm uppercase tracking-wider text-muted-foreground mb-2">
                  Special Requests or Questions
                </label>
                <textarea
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  rows={4}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Any accessibility requirements, questions, or special requests..."
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-accent text-accent-foreground font-semibold uppercase tracking-widest py-4 rounded-lg flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(154,28,58,0.4)] transition-all duration-300"
          >
            <span>Complete Registration</span>
            <Send size={18} />
          </motion.button>

          <p className="text-center text-muted-foreground text-sm mt-6">
            By registering, you agree to our Terms of Service and Privacy Policy
          </p>
        </motion.form>
      </div>
    </section>
  )
}
