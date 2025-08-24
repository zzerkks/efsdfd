"use client"

import type React from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileText, Clock, CheckCircle, AlertCircle, Users, Shield, Send, X } from "lucide-react"
import { useState } from "react"

const applicationTypes = [
  {
    title: "Department Applications",
    description: "Apply to join law enforcement, fire department, FBI, or other emergency services",
    requirements: ["Minimum age: 13", "Discord account required", "Basic roleplay knowledge", "Clean record"],
    processingTime: "1-3 business days",
    icon: Shield,
    color: "from-blue-600 to-blue-800",
  },
  {
    title: "Staff Applications",
    description: "Join our staff team as a moderator, trainer, or administrator",
    requirements: ["Minimum age: 13", "Previous experience preferred", "Active community member", "Leadership skills"],
    processingTime: "1-5 business days",
    icon: Users,
    color: "from-purple-600 to-purple-800",
  },
]

const applicationProcess = [
  {
    step: 1,
    title: "Submit Application",
    description: "Fill out the comprehensive application form with all required information",
    icon: FileText,
  },
  {
    step: 2,
    title: "Review Process",
    description: "Our team reviews your application and checks your background",
    icon: Clock,
  },
  {
    step: 3,
    title: "Interview",
    description: "Selected candidates will be contacted for a Discord interview",
    icon: Users,
  },
  {
    step: 4,
    title: "Decision",
    description: "You'll receive notification of our decision via Discord",
    icon: CheckCircle,
  },
]

export default function ApplicationsSection() {
  const [selectedApplication, setSelectedApplication] = useState<(typeof applicationTypes)[0] | null>(null)
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [lastSubmission, setLastSubmission] = useState<number>(0)
  const COOLDOWN_MINUTES = 15

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    discord: "",
    robloxUsername: "",
    applicationType: "",
    department: "",
    experience: "",
    whyJoin: "",
    availability: "",
    timezone: "",
    microphone: "",
    grammar: "",
    activity: "",
    skills: "",
    rightsRespect: "",
    qualities: "",
    trafficScenario: "",
    additional: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error" | "cooldown">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const now = Date.now()
    const timeSinceLastSubmission = now - lastSubmission
    const cooldownMs = COOLDOWN_MINUTES * 60 * 1000

    if (timeSinceLastSubmission < cooldownMs) {
      setSubmitStatus("cooldown")
      return
    }

    setIsSubmitting(true)

    try {
      const isStaffApplication = formData.applicationType === "staff"
      const webhookUrl = isStaffApplication
        ? process.env.NEXT_PUBLIC_STAFF_WEBHOOK_URL || "YOUR_STAFF_WEBHOOK_URL_HERE"
        : process.env.NEXT_PUBLIC_POLICE_WEBHOOK_URL || "YOUR_POLICE_WEBHOOK_URL_HERE"

      const embed = {
        title: `🆕 New ${isStaffApplication ? "Staff" : "Department"} Application`,
        color: isStaffApplication ? 0x9333ea : 0x2563eb,
        fields: [
          { name: "👤 Name", value: formData.name, inline: true },
          { name: "🎂 Age", value: formData.age, inline: true },
          { name: "💬 Discord", value: formData.discord, inline: true },
          { name: "🎮 Roblox Username", value: formData.robloxUsername, inline: true },
          { name: "📋 Application Type", value: formData.applicationType, inline: true },
          { name: "🏛️ Department", value: formData.department || "N/A", inline: true },
          { name: "💼 Experience", value: formData.experience || formData.skills || "N/A" },
          { name: "❓ Why Join", value: formData.whyJoin },
          { name: "⏰ Availability", value: formData.availability },
          { name: "🕒 Timezone", value: formData.timezone || "N/A" },
          { name: "🎤 Microphone", value: formData.microphone || "N/A" },
          { name: "✍️ Grammar", value: formData.grammar || "N/A" },
          { name: "⚡ Activity", value: formData.activity || "N/A" },
          { name: "🛡️ Rights Respect", value: formData.rightsRespect || "N/A" },
          { name: "🌟 Qualities", value: formData.qualities || "N/A" },
          { name: "🚦 Traffic Scenario", value: formData.trafficScenario || "N/A" },
          { name: "📝 Additional Info", value: formData.additional || "N/A" },
        ],
        timestamp: new Date().toISOString(),
        footer: { text: "Vermont Roleplay Application System" },
      }

      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ embeds: [embed] }),
      })

      setSubmitStatus("success")
      setLastSubmission(now)
      setFormData({
        name: "",
        age: "",
        discord: "",
        robloxUsername: "",
        applicationType: "",
        department: "",
        experience: "",
        whyJoin: "",
        availability: "",
        timezone: "",
        microphone: "",
        grammar: "",
        activity: "",
        skills: "",
        rightsRespect: "",
        qualities: "",
        trafficScenario: "",
        additional: "",
      })
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleApplyNow = (applicationType: string) => {
    setFormData({ ...formData, applicationType })
    setShowApplicationForm(true)
  }

  return (
    <section id="applications" className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-sans">Applications</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
            Ready to join Vermont Roleplay? Apply for department positions or staff roles. We're always looking for
            dedicated individuals to join our professional community.
          </p>
        </motion.div>

        {/* Application Types */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {applicationTypes.map((app, index) => (
            <motion.div
              key={app.title}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card
                className="h-full bg-card/80 backdrop-blur-sm border-border/50 hover:border-accent/50 transition-all duration-300 cursor-pointer card-interactive"
                onClick={() => setSelectedApplication(app)}
              >
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${app.color} rounded-full flex items-center justify-center mr-4`}
                    >
                      <app.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-foreground font-sans">{app.title}</h3>
                      <Badge variant="secondary" className="mt-1 font-serif">
                        <Clock className="w-3 h-3 mr-1" />
                        {app.processingTime}
                      </Badge>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6 font-serif">{app.description}</p>
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3 font-sans">Requirements:</h4>
                    <ul className="space-y-2">
                      {app.requirements.map((req, reqIndex) => (
                        <li key={reqIndex} className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-accent mr-2 flex-shrink-0" />
                          <span className="text-muted-foreground font-serif">{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-center">
                    <Button className="btn-primary-enhanced cursor-pointer">Click to Learn More & Apply</Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* ... keep the rest of your original code exactly as is ... */}
