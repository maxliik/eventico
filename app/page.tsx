"use client"

import type React from "react"
import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import {
  Menu,
  X,
  Linkedin,
  Instagram,
  Facebook,
  MapPin,
  Calendar,
  Users,
  ChevronLeft,
  ChevronRight,
  Check,
  Send,
  Mail,
} from "lucide-react"

// ==================== NAVBAR ====================
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Home", id: "home" },
    { name: "Schedule", id: "schedule" },
    { name: "Workshops", id: "workshops" },
    { name: "Speakers", id: "speakers" },
    { name: "Location", id: "location" },
    { name: "Register", id: "register" },
  ]

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setMobileMenuOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-md border-b border-[#325760]/30" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={() => scrollToSection("home")}
          className="text-xl font-bold tracking-wider text-[#325760] hover:text-[#9a1c3a] transition-colors"
        >
          EVENTICO
        </motion.button>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className="text-sm uppercase tracking-widest text-gray-400 hover:text-[#325760] transition-colors"
            >
              {item.name}
            </motion.button>
          ))}
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-black/95 backdrop-blur-md border-b border-[#325760]/30"
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm uppercase tracking-widest text-gray-400 hover:text-[#325760] transition-colors text-left"
              >
                {item.name}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}

// ==================== HERO SECTION ====================
function HeroSection() {
  const letters = "EVENTICO".split("")
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    expired: false,
  })

  const calculateTimeLeft = () => {
    const eventDate = new Date("2025-12-27T09:00:00").getTime()
    const now = new Date().getTime()
    const difference = eventDate - now

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000),
      expired: false,
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 100, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] },
    },
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16"
    >
      {/* ===== VIMEO VIDEO BACKGROUND ===== */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Vimeo iframe with background autoplay settings */}
        <div className="relative w-full h-full">
          <iframe
            src="https://player.vimeo.com/video/1148033418?autoplay=1&loop=1&muted=1&background=1&controls=0&quality=720p&title=0&byline=0&portrait=0"
            className="absolute top-0 left-0 w-full h-full"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
            title="EVENTICO Background Video"
          />
        </div>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50 z-1"></div>
      </div>

      {/* ===== EXISTING VISUAL EFFECTS (KEPT FOR DEPTH) ===== */}
      {/* Floating orbs - opacity reduced to blend with video */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#325760]/20 rounded-full blur-3xl animate-pulse z-2" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#294a51]/15 rounded-full blur-3xl animate-pulse z-2"
        style={{ animationDelay: "-3s" }}
      />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#213a45]/20 rounded-full blur-2xl animate-pulse z-2" />
      <div
        className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-[#325760]/15 rounded-full blur-3xl animate-pulse z-2"
        style={{ animationDelay: "-2s" }}
      />

      {/* ===== EXISTING CONTENT (UNCHANGED) ===== */}
      <div className="relative z-30 text-center px-4 mt-8">
        {/* Main title */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-4"
        >
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              variants={letterVariants}
              className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-[#9a1c3a]"
              style={{ textShadow: "0 0 60px rgba(154,28,58,0.6), 0 0 120px rgba(154,28,58,0.3)" }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>

        {/* Presents text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-lg md:text-xl tracking-[0.3em] uppercase text-gray-400 mb-8"
        >
          presents
        </motion.p>

        {/* Event name */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.8, ease: "easeOut" }}
          className="text-3xl md:text-5xl lg:text-6xl font-bold mb-8"
        >
          <span className="text-[#FFFFFF]">Commercial & Communication Event</span>
        </motion.h2>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mb-12"
        >
          <p className="text-gray-400 uppercase tracking-widest text-sm mb-6">Event starts in</p>
          <div className="flex justify-center gap-4 md:gap-6">
            {[
              { value: timeLeft.days, label: "Days" },
              { value: timeLeft.hours, label: "Hours" },
              { value: timeLeft.minutes, label: "Minutes" },
              { value: timeLeft.seconds, label: "Seconds" },
            ].map((item, idx) => (
              <div key={item.label} className="flex flex-col items-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#325760]/30 blur-md rounded-lg" />
                  <div
                    className={`relative text-white w-20 h-20 md:w-24 md:h-24 rounded-lg flex items-center justify-center ${
                      idx === 0
                        ? "bg-[#325760]"
                        : idx === 1
                          ? "bg-[#9a1c3a]"
                          : idx === 2
                            ? "bg-[#294a51]"
                            : "bg-[#213a45]"
                    }`}
                  >
                    <span className="text-3xl md:text-4xl font-bold">{String(item.value).padStart(2, "0")}</span>
                  </div>
                </div>
                <span className="text-xs uppercase tracking-widest text-gray-400 mt-2">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Date and location */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1, duration: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-gray-400 mb-12"
        >
          <span className="uppercase tracking-widest text-sm">December 27, 2025</span>
          <span className="hidden md:block">•</span>
          <span className="uppercase tracking-widest text-sm leading-7">Grand Convention Center</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8 }}
          className="relative z-20 leading-[5.65rem]"
        >
          <button
            onClick={() => {
              const registerSection = document.getElementById("register")
              if (registerSection) {
                registerSection.scrollIntoView({ behavior: "smooth" })
              }
            }}
            className="px-8 py-4 bg-[#9a1c3a] hover:bg-[#7a1530] text-white font-semibold uppercase tracking-widest text-sm rounded-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-[#9a1c3a]/30"
          >
            Register Now
          </button>
        </motion.div>
      </div>
    </section>
  )
}

// ==================== SCHEDULE SECTION ====================
function ScheduleSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const schedule = [
    { time: "09:00 – 09:30", title: "Reception of Attendees", description: "Welcome and check-in" },
    { time: "09:30 – 10:05", title: "Opening Ceremony", description: "Official event kickoff" },
    { time: "10:05 – 11:20", title: "Speaker 1", description: "Keynote presentation" },
    { time: "11:20 – 13:00", title: "Panel Discussion", description: "Speakers 2 & 3" },
    { time: "13:00 – 13:45", title: "Networking Zone", description: "Connect with professionals" },
    { time: "13:50 – 14:50", title: "Workshop", description: "Interactive session" },
    { time: "14:50 – 15:20", title: "Closing Ceremony", description: "Final remarks and awards" },
    { time: "15:20 – 15:30", title: "Check-out", description: "Event conclusion" },
  ]

  return (
    <section id="schedule" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#325760]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#325760]/50 to-transparent" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#9a1c3a]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#9a1c3a] uppercase tracking-[0.3em] text-sm font-semibold">Event Agenda</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-[#325760]">Conference Schedule</h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            One day of intensive learning, networking, and innovation
          </p>
          <div className="mt-6 inline-block bg-[#325760]/20 border border-[#325760]/30 rounded-lg px-6 py-3">
            <p className="text-[#325760] font-semibold">December 27, 2025</p>
          </div>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#325760] via-[#9a1c3a] to-[#325760]" />

          <div className="space-y-8">
            {schedule.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className={`relative flex items-center gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-[#9a1c3a] border-4 border-black z-10" />

                {/* Content card */}
                <div
                  className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"}`}
                >
                  <div className="bg-black/60 backdrop-blur-sm border border-[#325760]/30 rounded-lg p-6 hover:border-[#9a1c3a]/50 transition-all duration-300">
                    <div className="inline-block bg-[#325760]/20 rounded-lg px-3 py-1 mb-3">
                      <p className="text-sm text-[#325760] font-semibold">{event.time}</p>
                    </div>
                    <h4 className="text-[#325760] font-bold text-lg">{event.title}</h4>
                    <p className="text-gray-400 text-sm mt-1">{event.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ==================== SPEAKERS SECTION ====================
function SpeakersSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const speakers = [
    {
      name: "Amin Dib",
      image: "https://i.imgur.com/H2OB59l.jpeg",
    },
    {
      name: "Serine Zemrani",
      image: "https://i.imgur.com/U8Ajxf6.jpeg",
    },
    {
      name: "Amin Dib",
      image: "https://i.imgur.com/H2OB59l.jpeg",
    },
  ]

  return (
    <section id="speakers" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#325760]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#325760]/50 to-transparent" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#9a1c3a]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#9a1c3a] uppercase tracking-[0.3em] text-sm font-semibold">Featured Speakers</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-[#325760]">Meet Our Guests</h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Learn from industry leaders who are shaping the future of events and hospitality
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {speakers.map((speaker, index) => (
            <motion.div
              key={speaker.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-lg bg-gradient-to-b from-[#325760]/20 to-[#294a51]/20 p-1">
                <div className="bg-black rounded-lg overflow-hidden">
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={speaker.image || "/placeholder.svg"}
                      alt={speaker.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-60" />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-white">{speaker.name}</h3>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#9a1c3a] group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ==================== LOCATION SECTION ====================
function LocationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentSlide, setCurrentSlide] = useState(0)

  const images = [
    {
      src: "https://media.licdn.com/dms/image/v2/D4E10AQHzUaiV3AlIOw/image-shrink_800/image-shrink_800/0/1693317038321/TIF-University-0-0jpg?e=2147483647&v=beta&t=TLa7G0tZ-6e2O6IYyPc60o4opKwOQNoI3qlUxt84SyA",
    },
    { src: "https://i.imgur.com/redCfTe.jpeg" },
    { src: "https://i.imgur.com/CJhrs7O.jpeg" },
    { src: "https://i.imgur.com/F7PGNoM.jpeg" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [images.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % images.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)

  return (
    <section id="location" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#213a45]/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#325760]/10 via-transparent to-[#294a51]/10" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#9a1c3a] uppercase tracking-[0.3em] text-sm font-semibold">The Location</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-[#325760]">Where Innovation Meets</h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Experience e-commerce excellence at the prestigious HIS University, Algiers
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {[
            { icon: MapPin, title: "Location", value: "HIS University, Algiers" },
            { icon: Calendar, title: "Date", value: "December 27, 2025" },
            { icon: Users, title: "Capacity", value: "More than 120 Attendees" },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group p-6 bg-black/60 backdrop-blur-sm border border-[#325760]/30 rounded-lg hover:border-[#9a1c3a]/50 transition-all duration-300"
            >
              <item.icon className="w-8 h-8 text-[#325760] mb-4 group-hover:text-[#9a1c3a] transition-colors" />
              <p className="text-gray-500 text-sm uppercase tracking-wider">{item.title}</p>
              <p className="text-white font-semibold mt-1">{item.value}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative max-w-4xl mx-auto"
        >
          <div className="relative h-[400px] md:h-[500px]">
            {images.map((image, index) => {
              const offset = (index - currentSlide + images.length) % images.length
              let zIndex = images.length - offset
              const translateY = offset * 20
              const scale = 1 - offset * 0.05
              let opacity = 1 - offset * 0.3

              if (offset > 2) {
                opacity = 0
                zIndex = 0
              }

              return (
                <motion.div
                  key={index}
                  animate={{ y: translateY, scale, opacity, zIndex }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  onClick={() => offset !== 0 && setCurrentSlide(index)}
                  className={`absolute inset-x-0 top-0 h-full rounded-xl overflow-hidden ${offset !== 0 ? "cursor-pointer" : ""}`}
                  style={{ zIndex }}
                >
                  <img
                    src={image.src || "/placeholder.svg"}
                    alt={`HIS University ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 border-2 border-[#325760]/30 rounded-xl" />
                </motion.div>
              )
            })}
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-3 bg-black/50 backdrop-blur-sm border border-[#325760]/50 rounded-full hover:bg-[#9a1c3a]/80 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-3 bg-black/50 backdrop-blur-sm border border-[#325760]/50 rounded-full hover:bg-[#9a1c3a]/80 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center gap-3 mt-8">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? "w-8 bg-[#9a1c3a]" : "w-2 bg-[#325760]/50 hover:bg-[#325760]"}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ==================== REGISTRATION FORM ====================
function RegistrationForm() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    currentStatus: "",
    currentStatusOther: "",
    hasHostExperience: "",
    yearsOfExperience: "",
    mainObjective: "",
    mainObjectiveOther: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
      }
    } catch (error) {
      console.error("Registration error:", error)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <section id="register" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#325760]/10 to-transparent" />
        <div className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="w-24 h-24 bg-[#9a1c3a] rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <Check size={48} className="text-white" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold text-[#325760] mb-4"
          >
            Registration Complete!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 text-lg"
          >
            Thank you for registering! Check your email for confirmation details.
          </motion.p>
        </div>
      </section>
    )
  }

  return (
    <section id="register" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#325760]/10 to-transparent" />
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-[#9a1c3a]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#325760]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-[#9a1c3a] uppercase tracking-[0.3em] text-sm font-semibold">Join Us</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-[#325760]">Register Now</h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Secure your spot at the most anticipated e-commerce event of 2025
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-black/50 backdrop-blur-sm border border-[#325760]/30 rounded-2xl p-8 md:p-12 space-y-6"
        >
          {/* Full Name */}
          <div>
            <label className="block text-sm uppercase tracking-wider text-white mb-2">Full Name *</label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full bg-black/50 border border-[#325760]/30 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#325760] transition-colors"
              placeholder="John Doe"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm uppercase tracking-wider text-white mb-2">Phone Number *</label>
            <input
              type="tel"
              required
              value={formData.phoneNumber}
              onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              className="w-full bg-black/50 border border-[#325760]/30 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#325760] transition-colors"
              placeholder="+213 555 000 000"
            />
          </div>

          {/* Professional Email */}
          <div>
            <label className="block text-sm uppercase tracking-wider text-white mb-2">
              Professional Email Address *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-black/50 border border-[#325760]/30 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#325760] transition-colors"
              placeholder="john@company.com"
            />
          </div>

          {/* Current Status */}
          <div>
            <label className="block text-sm uppercase tracking-wider text-white mb-3">Current Status *</label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "student", label: "Student" },
                { value: "employee", label: "Employee" },
                { value: "business_owner", label: "Business Owner" },
                { value: "other", label: "Other" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                    formData.currentStatus === option.value
                      ? "border-[#9a1c3a] bg-[#9a1c3a]/10"
                      : "border-[#325760]/30 hover:border-[#325760]"
                  }`}
                >
                  <input
                    type="radio"
                    name="currentStatus"
                    value={option.value}
                    checked={formData.currentStatus === option.value}
                    onChange={(e) => setFormData({ ...formData, currentStatus: e.target.value })}
                    className="sr-only"
                    required
                  />
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      formData.currentStatus === option.value ? "border-[#9a1c3a]" : "border-gray-500"
                    }`}
                  >
                    {formData.currentStatus === option.value && <div className="w-2 h-2 rounded-full bg-[#9a1c3a]" />}
                  </div>
                  <span className="text-white text-sm">{option.label}</span>
                </label>
              ))}
            </div>
            {formData.currentStatus === "other" && (
              <input
                type="text"
                value={formData.currentStatusOther}
                onChange={(e) => setFormData({ ...formData, currentStatusOther: e.target.value })}
                className="w-full mt-3 bg-black/50 border border-[#325760]/30 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#325760] transition-colors"
                placeholder="Please specify..."
              />
            )}
          </div>

          {/* Host Experience */}
          <div>
            <label className="block text-sm uppercase tracking-wider text-white mb-3">
              Have you ever worked as a Host/Hostess or Commercial Representative? *
            </label>
            <div className="flex gap-4">
              {[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center gap-3 px-6 py-3 rounded-lg border cursor-pointer transition-all ${
                    formData.hasHostExperience === option.value
                      ? "border-[#9a1c3a] bg-[#9a1c3a]/10"
                      : "border-[#325760]/30 hover:border-[#325760]"
                  }`}
                >
                  <input
                    type="radio"
                    name="hasHostExperience"
                    value={option.value}
                    checked={formData.hasHostExperience === option.value}
                    onChange={(e) => setFormData({ ...formData, hasHostExperience: e.target.value })}
                    className="sr-only"
                    required
                  />
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      formData.hasHostExperience === option.value ? "border-[#9a1c3a]" : "border-gray-500"
                    }`}
                  >
                    {formData.hasHostExperience === option.value && (
                      <div className="w-2 h-2 rounded-full bg-[#9a1c3a]" />
                    )}
                  </div>
                  <span className="text-white">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Years of Experience */}
          <div>
            <label className="block text-sm uppercase tracking-wider text-white mb-3">
              Years of Experience (if any) *
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "none", label: "No experience" },
                { value: "less_than_1", label: "Less than 1 year" },
                { value: "1_to_2", label: "1 to 2 years" },
                { value: "more_than_2", label: "More than 2 years" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                    formData.yearsOfExperience === option.value
                      ? "border-[#9a1c3a] bg-[#9a1c3a]/10"
                      : "border-[#325760]/30 hover:border-[#325760]"
                  }`}
                >
                  <input
                    type="radio"
                    name="yearsOfExperience"
                    value={option.value}
                    checked={formData.yearsOfExperience === option.value}
                    onChange={(e) => setFormData({ ...formData, yearsOfExperience: e.target.value })}
                    className="sr-only"
                    required
                  />
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      formData.yearsOfExperience === option.value ? "border-[#9a1c3a]" : "border-gray-500"
                    }`}
                  >
                    {formData.yearsOfExperience === option.value && (
                      <div className="w-2 h-2 rounded-full bg-[#9a1c3a]" />
                    )}
                  </div>
                  <span className="text-white text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Main Objective */}
          <div>
            <label className="block text-sm uppercase tracking-wider text-white mb-3">
              Main Objective of Participation *
            </label>
            <div className="grid grid-cols-1 gap-3">
              {[
                { value: "develop_skills", label: "Develop professional skills" },
                { value: "gain_knowledge", label: "Gain practical knowledge" },
                { value: "expand_network", label: "Expand professional network" },
                { value: "other", label: "Other" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                    formData.mainObjective === option.value
                      ? "border-[#9a1c3a] bg-[#9a1c3a]/10"
                      : "border-[#325760]/30 hover:border-[#325760]"
                  }`}
                >
                  <input
                    type="radio"
                    name="mainObjective"
                    value={option.value}
                    checked={formData.mainObjective === option.value}
                    onChange={(e) => setFormData({ ...formData, mainObjective: e.target.value })}
                    className="sr-only"
                    required
                  />
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      formData.mainObjective === option.value ? "border-[#9a1c3a]" : "border-gray-500"
                    }`}
                  >
                    {formData.mainObjective === option.value && <div className="w-2 h-2 rounded-full bg-[#9a1c3a]" />}
                  </div>
                  <span className="text-white">{option.label}</span>
                </label>
              ))}
            </div>
            {formData.mainObjective === "other" && (
              <input
                type="text"
                value={formData.mainObjectiveOther}
                onChange={(e) => setFormData({ ...formData, mainObjectiveOther: e.target.value })}
                className="w-full mt-3 bg-black/50 border border-[#325760]/30 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#325760] transition-colors"
                placeholder="Please specify..."
              />
            )}
          </div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#9a1c3a] text-white font-semibold uppercase tracking-widest py-4 rounded-lg flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(154,28,58,0.4)] transition-all duration-300 disabled:opacity-50"
          >
            <span>{loading ? "Registering..." : "Complete Registration"}</span>
            <Send size={18} />
          </motion.button>

          <p className="text-center text-gray-500 text-sm mt-6">
            By registering, you agree to our Terms of Service and Privacy Policy
          </p>
        </motion.form>
      </div>
    </section>
  )
}

// ==================== WORKSHOPS SECTION ====================
function WorkshopsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const workshops = [
    {
      title: "Event Management",
      description:
        "This workshop focuses on the fundamentals of event management, covering planning, organization, coordination, and execution. Participants will gain practical insights into managing events efficiently and professionally.",
      image: "/workshop-event-management.jpg",
      topics: ["Event Planning", "Budget Management", "Vendor Coordination", "Timeline Management"],
    },
    {
      title: "Hospitality",
      description:
        "This workshop introduces participants to the field of hospitality, highlighting service standards, customer experience, and career opportunities within the hospitality industry.",
      image: "/workshop-hospitality.jpg",
      topics: ["Customer Service Excellence", "Guest Relations", "Communication Skills", "Industry Standards"],
    },
  ]

  return (
    <section id="workshops" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#325760]/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#325760]/50 to-transparent" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#325760]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-72 h-72 bg-[#9a1c3a]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#9a1c3a] uppercase tracking-[0.3em] text-sm font-semibold">Interactive Sessions</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-[#325760]">Our Workshops</h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Gain practical knowledge and real-world insights through our interactive workshops
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {workshops.map((workshop, index) => (
            <motion.div
              key={workshop.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
              className="group"
            >
              <div className="bg-black/60 backdrop-blur-sm border border-[#325760]/30 rounded-xl overflow-hidden hover:border-[#9a1c3a]/50 transition-all duration-300">
                {/* Workshop Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={workshop.image || "/placeholder.svg"}
                    alt={workshop.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block bg-[#9a1c3a] text-white text-xs uppercase tracking-wider px-3 py-1 rounded-full">
                      Workshop {index + 1}
                    </span>
                  </div>
                </div>

                {/* Workshop Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#325760] mb-3">{workshop.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{workshop.description}</p>

                  {/* Topics */}
                  <div className="border-t border-[#325760]/20 pt-4">
                    <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">What you'll learn</p>
                    <div className="flex flex-wrap gap-2">
                      {workshop.topics.map((topic) => (
                        <span
                          key={topic}
                          className="bg-[#325760]/10 border border-[#325760]/20 text-[#325760] text-xs px-3 py-1 rounded-full"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ==================== FOOTER ====================
function Footer() {
  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/eventico.algeria/" },
    { icon: Facebook, href: "https://www.facebook.com/people/Eventico-Algeria/61574597670866/" },
    { icon: Linkedin, href: "https://www.linkedin.com/company/eventico-algeria/" },
  ]

  return (
    <footer className="relative py-16 border-t border-[#325760]/30">
      <div className="absolute inset-0 bg-gradient-to-t from-[#213a45]/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-[#325760] mb-4"
            >
              EVENTICO
            </motion.h2>
            <p className="text-gray-400 max-w-md mb-6">
              Creating unforgettable experiences that connect industry leaders and drive innovation in the e-commerce
              space.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 bg-black/50 border border-[#325760]/30 rounded-lg hover:border-[#9a1c3a] hover:text-[#9a1c3a] transition-colors text-gray-400"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[#325760] font-semibold uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {["Schedule", "Workshops", "Speakers", "Location", "Register"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-[#325760] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-[#325760] font-semibold uppercase tracking-wider mb-4">Contact</h3>
            <ul className="space-y-3 text-gray-400 text-center md:text-left">
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Mail size={16} className="flex-shrink-0" />
                <span className="break-all">eventicooalgeria@gmail.com</span>
              </li>
              <li>HIS University</li>
              <li>Algiers</li>
              <li>Algeria</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#325760]/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2025 EVENTICO. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-[#325760] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#325760] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ==================== MAIN PAGE ====================
// CHANGE: Updated main page to include WorkshopsSection after Schedule
export default function EventLandingPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* Global green gradient background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#325760]/30 via-[#294a51]/20 to-[#213a45]/30" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#213a45]/20 via-transparent to-[#325760]/20" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_rgba(50,87,96,0.3)_0%,_transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_right,_rgba(33,58,69,0.3)_0%,_transparent_50%)]" />
      </div>

      <Navbar />
      <HeroSection />
      <ScheduleSection />
      <WorkshopsSection />
      <SpeakersSection />
      <LocationSection />
      <RegistrationForm />
      <Footer />
    </main>
  )
}
