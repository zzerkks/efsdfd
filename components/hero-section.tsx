"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, Award } from "lucide-react"

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-background/90 z-10" />
        <img
          src="/vermont-emergency-response-police-cars-and-ambulan.png"
          alt="Vermont Emergency Response Scene"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 z-10">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-glow"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.1, 0.25, 0.1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-secondary/20 rounded-full blur-3xl animate-glow"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 6,
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-20 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotateY: -180 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="w-28 h-28 mx-auto bg-gradient-to-br from-accent via-secondary to-accent rounded-full flex items-center justify-center shadow-2xl border-4 border-accent/40 mb-6 glow-on-hover animate-float relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-full animate-pulse-slow"></div>
            <span className="text-3xl font-bold text-accent-foreground font-sans relative z-10">VT</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ y: 50, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold mb-6 font-sans gradient-text animate-fade-in-up"
        >
          Vermont Roleplay
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-2xl text-accent mb-4 font-serif font-medium relative"
          style={{
            background: "linear-gradient(90deg, oklch(0.75 0.15 85), oklch(0.85 0.12 75), oklch(0.75 0.15 85))",
            backgroundSize: "200% 100%",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "shimmer 3s ease-in-out infinite",
          }}
        >
          Realism • Professionalism • Community
        </motion.p>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto font-serif"
        >
          Experience the most Realistic Emergency Response: Liberty County roleplay server, based in the beautiful state
          of Vermont. Join our community today.
        </motion.p>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-4 mb-8"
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
              transition={{ delay: 1 + index * 0.1, duration: 0.5, type: "spring" }}
            >
              <Badge
                variant="secondary"
                className="px-4 py-2 text-sm font-serif hover-lift glow-on-hover cursor-default"
              >
                <badge.icon className="w-4 h-4 mr-2" />
                {badge.text}
              </Badge>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ y: 30, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, duration: 0.8, type: "spring" }}
        >
          <Button
            size="lg"
            className="btn-primary-enhanced text-accent-foreground px-12 py-6 text-xl font-semibold font-serif shadow-2xl ripple-effect card-interactive relative overflow-hidden group"
          >
            <span className="relative z-10">Join Now</span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent via-secondary to-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{
              duration: 2.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="w-6 h-10 border-2 border-accent rounded-full flex justify-center glow-on-hover cursor-pointer"
          >
            <motion.div
              className="w-1 h-3 bg-accent rounded-full mt-2"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
