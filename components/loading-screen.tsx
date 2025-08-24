"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [displayProgress, setDisplayProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const animationRef = useRef<number>()

  useEffect(() => {
    const animate = () => {
      setDisplayProgress((prev) => {
        const diff = progress - prev
        if (Math.abs(diff) < 0.1) return progress
        return prev + diff * 0.1
      })
      animationRef.current = requestAnimationFrame(animate)
    }
    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [progress])

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => {
            setIsVisible(false)
            setTimeout(onComplete, 800)
          }, 800)
          return 100
        }
        return prev + Math.random() * 8 + 2
      })
    }, 200)

    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          style={{
            background: `
              linear-gradient(135deg, #0a0f0a 0%, #1a2e1a 25%, #0f1b0f 50%, #1a2e1a 75%, #0a0f0a 100%)
            `,
          }}
        >
          <div className="absolute inset-0 overflow-hidden">
            {/* 🚨 Police lights */}
            <motion.div
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.6, 1],
              }}
              transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-64 h-64 bg-red-600/60 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                opacity: [1, 0.2, 1],
                scale: [1.6, 1, 1.6],
              }}
              transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.4 }}
              className="absolute top-0 right-0 w-64 h-64 bg-blue-600/60 rounded-full blur-3xl"
            />

            {/* Ambient background lights (smaller accent orbs) */}
            <motion.div
              animate={{
                opacity: [0.3, 0.7, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="absolute bottom-10 left-20 w-24 h-24 bg-amber-400/40 rounded-full blur-2xl"
            />
            <motion.div
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.3, 1],
              }}
              transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 right-32 w-20 h-20 bg-green-500/40 rounded-full blur-xl"
            />
          </div>

          {/* Main content */}
          <div className="relative z-10 text-center">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="mb-8"
            >
              <motion.img
                src="/vermont.webp" // 👈 Make sure vermont.webp is in /public
                alt="Vermont Roleplay Logo"
                animate={{
                  boxShadow: [
                    "0 0 40px rgba(34, 197, 94, 0.4)",
                    "0 0 80px rgba(34, 197, 94, 0.7)",
                    "0 0 40px rgba(34, 197, 94, 0.4)",
                  ],
                }}
                transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="w-40 h-40 mx-auto rounded-full border-4 border-accent/50 shadow-2xl object-contain bg-white/5"
              />
            </motion.div>

            <h1 className="text-4xl font-bold mb-3 text-white">
              Loading Vermont Roleplay...
            </h1>
            <p className="text-muted-foreground mb-10 text-lg">
              Realism • Professionalism • Community
            </p>

            {/* Progress bar */}
            <div className="w-80 h-3 bg-muted/50 rounded-full overflow-hidden mx-auto border border-accent/20">
              <motion.div
                className="h-full bg-gradient-to-r from-green-500 via-emerald-400 to-green-600 rounded-full"
                style={{ width: `${displayProgress}%` }}
                transition={{ duration: 0.1, ease: "easeOut" }}
              />
            </div>

            <div className="mt-6 text-lg font-semibold text-accent">
              {Math.round(displayProgress)}%
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              {displayProgress < 30 && "Initializing server connection..."}
              {displayProgress >= 30 && displayProgress < 60 && "Loading departments..."}
              {displayProgress >= 60 && displayProgress < 90 && "Preparing staff roster..."}
              {displayProgress >= 90 && "Almost ready..."}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
