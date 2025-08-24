"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, Award, ChevronDown } from "lucide-react"
import { useRef } from "react"

export default function EnhancedHeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])

  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Background with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-background/95 z-10" />
        <img
          src="/vermont-emergency-response-police-cars-and-ambulan.png"
          alt="Vermont Emergency Response Scene"
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 z-10">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            delay: 5,
          }}
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"
        />
      </div>

      {/* Main Content with Enhanced Animations */}
      <motion.div style={{ opacity }} className="relative z-20 text-center max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Server Logo */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotateY: -180 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-accent via-secondary to-accent rounded-full flex items-center justify-center shadow-2xl border-4 border-accent/30 mb-6 animate-glow">
            <span className="text-3xl font-bold text-accent-foreground font-sans">VT</span>
          </div>
        </motion.div>

        {/* Enhanced Main Heading */}
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-bold text-foreground mb-6 font-sans gradient-text"
        >
          Vermont Roleplay
        </motion.h1>

        {/* Enhanced Tagline with Stagger Eff ect */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mb-4"
        >
          <div className="flex items-center justify-center space-x-4 text-xl md:text-2xl text-accent font-serif font-medium">
            {["Realism", "Professionalism", "Community"].map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.2, duration: 0.6 }}
                className="relative"
              >
                {word}
                {index < 2 && <span className="mx-2 text-muted-foreground">•</span>}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto font-serif leading-relaxed"
        >
          Experience the most authentic Emergency Response: Liberty County roleplay server, set in the beautiful state
          of Vermont. Join our professional community today and become part of something extraordinary.
        </motion.p>

        {/* Enhanced Feature Badges */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-4 mb-10"
        >
          {[
            { icon: Shield, text: "Professional Staff" },
            { icon: Users, text: "Active Community" },
            { icon: Award, text: "Realistic Roleplay" },
          ].map((badge, index) => (
            <motion.div
              key={badge.text}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.7 + index * 0.1, duration: 0.5, type: "spring" }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="hover-lift"
            >
              <Badge variant="secondary" className="px-6 py-3 text-base font-serif glass-effect">
                <badge.icon className="w-5 h-5 mr-2" />
                {badge.text}
              </Badge>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced CTA Button */}
        <motion.div
          initial={{ y: 30, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.8, type: "spring" }}
        >
          <Button
            size="lg"
            className="btn-primary-enhanced px-12 py-6 text-xl font-semibold font-serif shadow-2xl focus-visible-ring"
          >
            Join Now
          </Button>
        </motion.div>

        {/* Enhanced Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{
              duration: 2.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="flex flex-col items-center cursor-pointer group"
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
          >
            <div className="w-8 h-12 border-2 border-accent rounded-full flex justify-center group-hover:border-accent/80 transition-colors duration-300">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="w-1 h-4 bg-accent rounded-full mt-2"
              />
            </div>
            <ChevronDown className="w-5 h-5 text-accent mt-2 group-hover:text-accent/80 transition-colors duration-300" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
