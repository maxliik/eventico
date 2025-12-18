"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const letters = "EVENTICO".split("")
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  function calculateTimeLeft() {
    const targetDate = new Date("December 27, 2024 00:00:00").getTime()
    const now = new Date().getTime()
    const difference = targetDate - now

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
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 100, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  }

  const handleScrollToNext = () => {
    const nextSection = document.getElementById("next-section")
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#325760]/50 via-[#294a51]/40 to-[#213a45]/50" />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#213a45]/40 via-transparent to-[#325760]/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#294a51]/20 to-[#325760]/40" />

      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-[#325760]/40 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#294a51]/30 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "-3s" }}
      />
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#213a45]/40 rounded-full blur-2xl animate-glow" />
      <div
        className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-[#325760]/25 rounded-full blur-3xl animate-glow"
        style={{ animationDelay: "-2s" }}
      />

      {/* Grid lines overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(50,87,96,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(50,87,96,0.15)_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="relative z-10 text-center px-4">
        {/* Main title animation */}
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
              style={{
                textShadow: "0 0 60px rgba(154,28,58,0.6), 0 0 120px rgba(154,28,58,0.3)",
              }}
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
          className="text-lg md:text-xl tracking-[0.3em] uppercase text-muted-foreground mb-8"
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
          <span className="bg-gradient-to-r from-[#325760] via-[#9a1c3a] to-[#294a51] bg-clip-text text-transparent">
            E-Commerce Event 2025
          </span>
        </motion.h2>

        {/* Countdown Timer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mb-12"
        >
          <p className="text-muted-foreground uppercase tracking-widest text-sm mb-6">
            Event starts in
          </p>
          <div className="flex justify-center gap-4 md:gap-6">
            {/* Days */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#325760]/30 blur-md rounded-lg" />
                <div className="relative bg-gradient-to-br from-[#325760] to-[#294a51] text-white w-20 h-20 md:w-24 md:h-24 rounded-lg flex items-center justify-center">
                  <span className="text-3xl md:text-4xl font-bold">{String(timeLeft.days).padStart(2, '0')}</span>
                </div>
              </div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground mt-2">Days</span>
            </div>

            {/* Hours */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#9a1c3a]/30 blur-md rounded-lg" />
                <div className="relative bg-gradient-to-br from-[#9a1c3a] to-[#7a1630] text-white w-20 h-20 md:w-24 md:h-24 rounded-lg flex items-center justify-center">
                  <span className="text-3xl md:text-4xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</span>
                </div>
              </div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground mt-2">Hours</span>
            </div>

            {/* Minutes */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#294a51]/30 blur-md rounded-lg" />
                <div className="relative bg-gradient-to-br from-[#294a51] to-[#213a45] text-white w-20 h-20 md:w-24 md:h-24 rounded-lg flex items-center justify-center">
                  <span className="text-3xl md:text-4xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</span>
                </div>
              </div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground mt-2">Minutes</span>
            </div>

            {/* Seconds */}
            <div className="flex flex-col items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#325760]/30 blur-md rounded-lg" />
                <div className="relative bg-gradient-to-br from-[#325760] to-[#9a1c3a] text-white w-20 h-20 md:w-24 md:h-24 rounded-lg flex items-center justify-center">
                  <span className="text-3xl md:text-4xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</span>
                </div>
              </div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground mt-2">Seconds</span>
            </div>
          </div>
        </motion.div>

        {/* Date and location */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1, duration: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-muted-foreground mb-12"
        >
          <span className="uppercase tracking-widest text-sm">December 27, 2024</span>
          <span className="hidden md:block">•</span>
          <span className="uppercase tracking-widest text-sm">Grand Convention Center</span>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8 }}
        >
          <button
            onClick={handleScrollToNext}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground font-semibold uppercase tracking-widest text-sm overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(154,28,58,0.5)]"
          >
            <span className="relative z-10">View Details</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent via-primary to-accent"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.5 }}
            />
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.7, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  )
}
