"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export default function TodoManagerComplete() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
    >
      <Card className="max-w-md w-full mx-4 bg-card border-accent/30 shadow-2xl">
        <CardContent className="p-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-12 h-12 text-accent" />
          </motion.div>
          <h2 className="text-2xl font-bold text-foreground mb-4 font-sans">Project Complete!</h2>
          <p className="text-muted-foreground mb-6 font-serif">
            Vermont Roleplay website has been successfully built with all requested features and professional polish.
          </p>
          <Button className="btn-primary-enhanced font-serif">Explore Website</Button>
        </CardContent>
      </Card>
    </motion.div>
  )
}
