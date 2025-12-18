"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Twitter, Linkedin, Globe } from "lucide-react"

export function GuestsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const speakers = [
    {
      name: "Sarah Mitchell",
      role: "CEO, TechCommerce Inc.",
      image: "/professional-woman-portrait.png",
      topic: "The Future of AI in E-Commerce",
    },
    {
      name: "David Chen",
      role: "Founder, GlobalShop",
      image: "/professional-asian-man-portrait.png",
      topic: "Scaling to 100M Users",
    },
    {
      name: "Emma Rodriguez",
      role: "CMO, BrandBoost",
      image: "/latina-business-portrait.png",
      topic: "Marketing in the Digital Age",
    },
    {
      name: "Michael Johnson",
      role: "CTO, PayFlow",
      image: "/professional-black-man-business-portrait.jpg",
      topic: "Payment Innovation Trends",
    },
    {
      name: "Lisa Wang",
      role: "VP, Amazon Retail",
      image: "/professional-woman-executive.png",
      topic: "Omnichannel Strategy",
    },
    {
      name: "James Wilson",
      role: "Director, Shopify Plus",
      image: "/professional-man-tech-executive-portrait.jpg",
      topic: "Platform Ecosystem Growth",
    },
  ]

  return (
    <section id="speakers" ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Floating accent */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-accent uppercase tracking-[0.3em] text-sm font-semibold">Featured Speakers</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-foreground">Meet Our Guests</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Learn from industry leaders who are shaping the future of e-commerce
          </p>
        </motion.div>

        {/* Speakers grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {speakers.map((speaker, index) => (
            <motion.div
              key={speaker.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="group relative"
            >
              <div className="relative overflow-hidden rounded-lg bg-gradient-to-b from-primary/20 to-secondary/20 p-1">
                <div className="bg-card rounded-lg overflow-hidden">
                  {/* Image container */}
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={speaker.image || "/placeholder.svg"}
                      alt={speaker.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />

                    {/* Social links overlay */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-background/80 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <a href="#" className="p-3 bg-primary/20 rounded-full hover:bg-accent/30 transition-colors">
                        <Twitter size={20} className="text-foreground" />
                      </a>
                      <a href="#" className="p-3 bg-primary/20 rounded-full hover:bg-accent/30 transition-colors">
                        <Linkedin size={20} className="text-foreground" />
                      </a>
                      <a href="#" className="p-3 bg-primary/20 rounded-full hover:bg-accent/30 transition-colors">
                        <Globe size={20} className="text-foreground" />
                      </a>
                    </motion.div>
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground">{speaker.name}</h3>
                    <p className="text-primary text-sm mt-1">{speaker.role}</p>
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">Speaking on</p>
                      <p className="text-foreground font-medium mt-1">{speaker.topic}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accent line */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-accent group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
