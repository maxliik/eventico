"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { MapPin, Calendar, Users, ChevronLeft, ChevronRight } from "lucide-react"

export function VenueSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [currentSlide, setCurrentSlide] = useState(0)

  const images = [
    { src: "/modern-conference-venue-interior-with-elegant-ligh.jpg", alt: "Main Hall" },
    { src: "/luxury-event-space-with-stage-and-seating.jpg", alt: "Conference Stage" },
    { src: "/networking-lounge-area-modern-design.jpg", alt: "Networking Area" },
    { src: "/exhibition-hall-with-booths-modern.jpg", alt: "Exhibition Hall" },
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
      <div className="absolute inset-0 bg-gradient-to-b from-background via-[#213a45]/30 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#325760]/10 via-transparent to-[#294a51]/10" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-accent uppercase tracking-[0.3em] text-sm font-semibold">The Location</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-foreground">Where Innovation Meets</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Experience three days of e-commerce excellence at the prestigious Grand Convention Center
          </p>
        </motion.div>

        {/* Venue info cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
        >
          {[
            { icon: MapPin, title: "Location", value: "Grand Convention Center, New York" },
            { icon: Calendar, title: "Date", value: "March 15-17, 2025" },
            { icon: Users, title: "Capacity", value: "5,000+ Attendees" },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group p-6 bg-[#0d1a1e]/80 backdrop-blur-sm border border-[#325760]/30 rounded-lg hover:border-accent/50 transition-all duration-300"
            >
              <item.icon className="w-8 h-8 text-[#325760] mb-4 group-hover:text-accent transition-colors" />
              <p className="text-muted-foreground text-sm uppercase tracking-wider">{item.title}</p>
              <p className="text-foreground font-semibold mt-1">{item.value}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Stacked cards effect */}
          <div className="relative h-[500px] md:h-[600px]">
            {images.map((image, index) => {
              const isActive = index === currentSlide
              const isPrev = index === (currentSlide - 1 + images.length) % images.length
              const isNext = index === (currentSlide + 1) % images.length

              let zIndex = 0
              let scale = 0.85
              let translateY = 60
              let opacity = 0

              if (isActive) {
                zIndex = 30
                scale = 1
                translateY = 0
                opacity = 1
              } else if (isPrev) {
                zIndex = 20
                scale = 0.92
                translateY = -30
                opacity = 0.6
              } else if (isNext) {
                zIndex = 10
                scale = 0.85
                translateY = -50
                opacity = 0.3
              }

              return (
                <motion.div
                  key={image.alt}
                  animate={{
                    scale,
                    y: translateY,
                    opacity,
                    zIndex,
                  }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-xl overflow-hidden"
                  style={{ zIndex }}
                >
                  <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-lg md:text-xl uppercase tracking-wider text-white font-semibold">
                      {image.alt}
                    </span>
                  </div>
                  <div className="absolute inset-0 border-2 border-[#325760]/30 rounded-xl" />
                </motion.div>
              )
            })}
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-40 p-3 bg-black/50 backdrop-blur-sm border border-[#325760]/50 rounded-full hover:bg-accent/80 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-40 p-3 bg-black/50 backdrop-blur-sm border border-[#325760]/50 rounded-full hover:bg-accent/80 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Slide indicators */}
          <div className="flex justify-center gap-3 mt-8">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "w-8 bg-accent" : "w-2 bg-[#325760]/50 hover:bg-[#325760]"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
