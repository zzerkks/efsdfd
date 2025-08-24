"use client"

import { motion } from "framer-motion"

interface LoadingSkeletonProps {
  className?: string
  variant?: "text" | "card" | "avatar" | "button"
}

export default function LoadingSkeleton({ className = "", variant = "text" }: LoadingSkeletonProps) {
  const baseClasses = "bg-muted/30 animate-pulse rounded"

  const variantClasses = {
    text: "h-4 w-full",
    card: "h-48 w-full",
    avatar: "h-12 w-12 rounded-full",
    button: "h-10 w-24",
  } 

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    />
  )
}
