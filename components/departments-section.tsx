"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Shield,
  Truck,
  Heart,
  Users,
  Building2,
  X,
  ChevronRight,
  Star,
  FileText,
  Send,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react"

const departments = [
  {
    id: "vsp",
    name: "Vermont State Police",
    icon: Shield,
    color: "from-blue-600 to-blue-800",
    description: "The premier law enforcement agency serving the state of Vermont with professionalism and dedication.",
    overview:
      "The Vermont State Police is responsible for statewide law enforcement, traffic enforcement, criminal investigations, and emergency response coordination. Our troopers are highly trained professionals committed to serving and protecting the citizens of Vermont.",
    subdivisions: [
      { name: "Patrol Division", description: "Primary response and traffic enforcement" },
      { name: "Criminal Investigation Division", description: "Major crimes and detective work" },
      { name: "Special Operations", description: "SWAT, K-9, and specialized units" },
      { name: "Traffic Safety", description: "Highway patrol and accident investigation" },
    ],
    leadership: [
      { name: "Colonel Sarah Mitchell", rank: "Superintendent", duties: "Overall command and administration" },
      { name: "Lt. Colonel James Rodriguez", rank: "Deputy Superintendent", duties: "Operations oversight" },
      { name: "Major Lisa Thompson", rank: "Patrol Commander", duties: "Patrol division management" },
    ],
  },
  {
    id: "WCSO",
    name: "Windham County Sheriffs Office",
    icon: Star,
    color: "from-amber-600 to-amber-800",
    description: "County-level law enforcement providing comprehensive police services to local communities.",
    overview:
      "The Sheriff's Office serves as the primary law enforcement agency for county jurisdictions, handling everything from patrol duties to court security and prisoner transport.",
    subdivisions: [
      { name: "Patrol Unit", description: "Community policing and emergency response" },
      { name: "Investigations", description: "Criminal investigations and case management" },
      { name: "Court Security", description: "Courthouse security and prisoner transport" },
      { name: "Civil Process", description: "Serving warrants and legal documents" },
    ],
    leadership: [
      { name: "Sheriff Michael Davis", rank: "Sheriff", duties: "Department leadership and community relations" },
      { name: "Chief Deputy Amanda Wilson", rank: "Chief Deputy", duties: "Daily operations management" },
      { name: "Lieutenant Robert Chen", rank: "Patrol Lieutenant", duties: "Patrol operations coordination" },
    ],
  },
  {
    id: "BFD",
    name: "Brattleboro Fire Department",
    icon: Truck,
    color: "from-red-600 to-red-800",
    description: "Professional firefighters dedicated to fire suppression, rescue operations, and emergency response.",
    overview:
      "The Vermont Fire Department provides comprehensive fire protection, emergency medical services, technical rescue, and hazardous materials response throughout the state.",
    subdivisions: [
      { name: "Engine Companies", description: "Fire suppression and initial response" },
      { name: "Ladder Companies", description: "Aerial operations and ventilation" },
      { name: "Rescue Squad", description: "Technical rescue and extrication" },
      { name: "Hazmat Team", description: "Hazardous materials response" },
    ],
    leadership: [
      {
        name: "Chief Patricia Johnson",
        rank: "Fire Chief",
        duties: "Department administration and strategic planning",
      },
      { name: "Deputy Chief Mark Stevens", rank: "Deputy Chief", duties: "Operations and training oversight" },
      { name: "Battalion Chief Karen Lee", rank: "Battalion Chief", duties: "Shift supervision and incident command" },
    ],
  },
  {
    id: "BPD",
    name: "Brattleboro Police Department",
    icon: Heart,
    color: "from-green-600 to-green-800",
    description: "Advanced life support and emergency medical care for the citizens of Vermont.",
    overview:
      "Vermont EMS provides critical emergency medical services, including advanced life support, critical care transport, and community health programs.",
    subdivisions: [
      { name: "Ambulance Services", description: "Emergency medical response and transport" },
      { name: "Critical Care Transport", description: "Inter-facility critical patient transport" },
      { name: "Community Paramedicine", description: "Preventive care and health education" },
      { name: "Special Operations", description: "Tactical EMS and event medical support" },
    ],
    leadership: [
      { name: "Director Dr. Emily Carter", rank: "EMS Director", duties: "System oversight and medical direction" },
      {
        name: "Operations Manager Tom Anderson",
        rank: "Operations Manager",
        duties: "Daily operations and scheduling",
      },
      {
        name: "Training Coordinator Lisa Park",
        rank: "Training Officer",
        duties: "Education and certification programs",
      },
    ],
  },
  {
    id: "VDOT",
    name: "Vermont Department of transportation",
    icon: Building2,
    color: "from-gray-600 to-gray-800",
    description: "Secure custody and rehabilitation services for the Vermont correctional system.",
    overview:
      "The Department of Corrections manages state correctional facilities, community supervision, and rehabilitation programs to ensure public safety and offender reintegration.",
    subdivisions: [
      { name: "Institutional Services", description: "Prison operations and security" },
      { name: "Community Justice", description: "Probation and parole supervision" },
      { name: "Rehabilitation Programs", description: "Education and treatment services" },
      { name: "Victim Services", description: "Support for crime victims" },
    ],
    leadership: [
      {
        name: "Commissioner David Brown",
        rank: "Commissioner",
        duties: "Department leadership and policy development",
      },
      { name: "Deputy Commissioner Maria Garcia", rank: "Deputy Commissioner", duties: "Operations oversight" },
      { name: "Warden John Taylor", rank: "Facility Warden", duties: "Institutional management" },
    ],
  },
  {
    id: "FBI",
    name: "Federal Bureau of Investigations",
    icon: Users,
    color: "from-purple-600 to-purple-800",
    description: "Essential civilian roles supporting emergency services and community operations.",
    overview:
      "Civilian operations encompass various non-sworn positions that support emergency services, including dispatchers, mechanics, administrative staff, and community volunteers.",
    subdivisions: [
      { name: "Emergency Dispatch", description: "911 call processing and radio communications" },
      { name: "Fleet Maintenance", description: "Vehicle and equipment maintenance" },
      { name: "Administrative Services", description: "Records, HR, and support functions" },
      { name: "Community Volunteers", description: "Citizen volunteers and auxiliary services" },
    ],
    leadership: [
      { name: "Director Susan White", rank: "Civilian Director", duties: "Civilian operations coordination" },
      {
        name: "Dispatch Supervisor Alex Johnson",
        rank: "Communications Supervisor",
        duties: "Emergency communications oversight",
      },
      { name: "Fleet Manager Chris Martinez", rank: "Fleet Manager", duties: "Vehicle and equipment management" },
    ],
  },
]

export default function DepartmentsSection() {
  const [selectedDepartment, setSelectedDepartment] = useState<(typeof departments)[0] | null>(null)
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [lastSubmission, setLastSubmission] = useState<number>(0)
  const COOLDOWN_MINUTES = 15

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    discord: "",
    robloxUsername: "",
    department: "",
    experience: "",
    whyJoin: "",
    availability: "",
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
      const webhookUrl = process.env.NEXT_PUBLIC_POLICE_WEBHOOK_URL || "YOUR_POLICE_WEBHOOK_URL_HERE"

      const embed = {
        title: `🆕 New Department Application - ${formData.department}`,
        color: 0x2563eb,
        fields: [
          { name: "👤 Name", value: formData.name, inline: true },
          { name: "🎂 Age", value: formData.age, inline: true },
          { name: "💬 Discord", value: formData.discord, inline: true },
          { name: "🎮 Roblox Username", value: formData.robloxUsername, inline: true },
          { name: "🏛️ Department", value: formData.department, inline: true },
          { name: "📋 Application Type", value: "Department Application", inline: true },
          { name: "💼 Experience", value: formData.experience },
          { name: "❓ Why Join", value: formData.whyJoin },
          { name: "⏰ Availability", value: formData.availability },
        ],
        timestamp: new Date().toISOString(),
        footer: { text: "Vermont Roleplay Department Application" },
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
        department: "",
        experience: "",
        whyJoin: "",
        availability: "",
      })
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleApplyToDepartment = (departmentName: string) => {
    setFormData({ ...formData, department: departmentName })
    setShowApplicationForm(true)
  }

  return (
    <section id="departments" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.08, 0.03],
            rotate: [0, 90, 180],
          }}
          transition={{
            duration: 25,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-accent/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.02, 0.06, 0.02],
            rotate: [180, 90, 0],
          }}
          transition={{
            duration: 30,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 5,
          }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-secondary/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6 font-sans gradient-text"
            initial={{ scale: 0.8 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Our Departments
          </motion.h2>
          <motion.p
            className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Explore the various departments and agencies that make Vermont Roleplay the most comprehensive and realistic
            emergency response experience available.
          </motion.p>
        </motion.div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((department, index) => (
            <motion.div
              key={department.id}
              initial={{ y: 60, opacity: 0, scale: 0.8 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                type: "spring",
                stiffness: 100,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <Card
                className="h-full card-interactive glow-on-hover ripple-effect bg-card/90 backdrop-blur-sm border-border/50 hover:border-accent/50 cursor-pointer group relative overflow-hidden"
                onClick={() => setSelectedDepartment(department)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <CardContent className="p-8 relative z-10">
                  <motion.div
                    className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${department.color} rounded-full flex items-center justify-center shadow-lg relative overflow-hidden`}
                    whileHover={{
                      scale: 1.1,
                      rotate: 5,
                      boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full animate-pulse-slow"></div>
                    <department.icon className="w-10 h-10 text-white relative z-10" />
                  </motion.div>

                  <h3 className="text-xl font-semibold text-foreground mb-4 font-sans text-center group-hover:text-accent transition-colors duration-300">
                    {department.name}
                  </h3>

                  <p className="text-muted-foreground font-serif text-center mb-6 leading-relaxed">
                    {department.description}
                  </p>

                  <motion.div
                    className="flex items-center justify-center text-accent group-hover:text-accent/80 transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <span className="text-sm font-medium font-serif">Learn More</span>
                    <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Department Detail Modal */}
      <AnimatePresence>
        {selectedDepartment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md"
            onClick={() => setSelectedDepartment(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="glass-effect border border-accent/20 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="sticky top-0 glass-effect border-b border-accent/20 p-6 flex items-center justify-between rounded-t-xl">
                <motion.div
                  className="flex items-center"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${selectedDepartment.color} rounded-full flex items-center justify-center mr-4 shadow-lg glow-on-hover`}
                  >
                    <selectedDepartment.icon className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground font-sans gradient-text">
                    {selectedDepartment.name}
                  </h2>
                </motion.div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedDepartment(null)}
                  className="text-muted-foreground hover:text-foreground ripple-effect hover-lift cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Content */}
              <div className="p-8 space-y-10">
                {/* Overview */}
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
                  <h3 className="text-xl font-semibold text-foreground mb-4 font-sans">Overview</h3>
                  <p className="text-muted-foreground font-serif leading-relaxed text-lg">
                    {selectedDepartment.overview}
                  </p>
                </motion.div>

                {/* Subdivisions */}
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}>
                  <h3 className="text-xl font-semibold text-foreground mb-6 font-sans">Subdivisions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {selectedDepartment.subdivisions.map((subdivision, index) => (
                      <motion.div
                        key={index}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        <Card className="card-interactive glow-on-hover bg-muted/10 border-accent/20 hover:border-accent/40">
                          <CardContent className="p-6">
                            <h4 className="font-semibold text-foreground mb-3 font-sans text-lg">{subdivision.name}</h4>
                            <p className="text-muted-foreground font-serif leading-relaxed">
                              {subdivision.description}
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Leadership */}
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }}>
                  <h3 className="text-xl font-semibold text-foreground mb-6 font-sans">Department Leadership</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {selectedDepartment.leadership.map((leader, index) => (
                      <motion.div
                        key={index}
                        initial={{ scale: 0.8, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 + index * 0.1, type: "spring" }}
                      >
                        <Card className="card-interactive glow-on-hover bg-muted/10 border-accent/20 hover:border-accent/40">
                          <CardContent className="p-6 text-center">
                            <motion.div
                              className="w-20 h-20 bg-gradient-to-br from-accent/30 to-secondary/30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                              whileHover={{ scale: 1.1, rotate: 5 }}
                            >
                              <Users className="w-10 h-10 text-accent" />
                            </motion.div>
                            <h4 className="font-semibold text-foreground mb-2 font-sans text-lg">{leader.name}</h4>
                            <Badge variant="secondary" className="mb-3 font-serif glow-on-hover">
                              {leader.rank}
                            </Badge>
                            <p className="text-sm text-muted-foreground font-serif leading-relaxed">{leader.duties}</p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Apply Button */}
                <motion.div
                  className="text-center pt-6 border-t border-accent/20"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <Button
                    size="lg"
                    onClick={() => handleApplyToDepartment(selectedDepartment.name)}
                    className="btn-primary-enhanced text-accent-foreground px-12 py-4 font-semibold font-serif text-lg ripple-effect card-interactive cursor-pointer"
                  >
                    <FileText className="w-5 h-5 mr-2" />
                    Apply to {selectedDepartment.name}
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Application Form Modal */}
      {showApplicationForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-card/95 backdrop-blur-sm border border-border/50 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-3xl font-bold text-foreground font-sans">Department Application</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowApplicationForm(false)
                    setSubmitStatus("idle")
                  }}
                  className="cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your full name"
                      className="cursor-text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Age *</label>
                    <Input
                      required
                      type="number"
                      min="13"
                      max="99"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      placeholder="Enter your age"
                      className="cursor-text"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Discord Username *</label>
                    <Input
                      required
                      value={formData.discord}
                      onChange={(e) => setFormData({ ...formData, discord: e.target.value })}
                      placeholder="username#1234"
                      className="cursor-text"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Roblox Username *</label>
                    <Input
                      required
                      value={formData.robloxUsername}
                      onChange={(e) => setFormData({ ...formData, robloxUsername: e.target.value })}
                      placeholder="Enter your Roblox username"
                      className="cursor-text"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Department *</label>
                  <Input required value={formData.department} readOnly className="cursor-not-allowed bg-muted/50" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Previous Experience *</label>
                  <Textarea
                    required
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    placeholder="Describe your previous roleplay or law enforcement experience..."
                    rows={4}
                    className="cursor-text"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Why do you want to join this department? *
                  </label>
                  <Textarea
                    required
                    value={formData.whyJoin}
                    onChange={(e) => setFormData({ ...formData, whyJoin: e.target.value })}
                    placeholder="Tell us why you want to join this specific department..."
                    rows={4}
                    className="cursor-text"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Availability *</label>
                  <Textarea
                    required
                    value={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                    placeholder="When are you typically available to play? (days/times)"
                    rows={3}
                    className="cursor-text"
                  />
                </div>

                <div className="text-center">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="btn-primary-enhanced px-8 py-4 text-lg cursor-pointer disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                          className="w-5 h-5 border-2 border-current border-t-transparent rounded-full mr-2"
                        />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        Submit Application
                      </>
                    )}
                  </Button>
                </div>

                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center p-4 bg-green-500/10 border border-green-500/30 rounded-lg"
                  >
                    <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
                    <p className="text-green-400 font-medium">
                      Application submitted successfully! We'll review it and get back to you soon.
                    </p>
                  </motion.div>
                )}

                {submitStatus === "cooldown" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg"
                  >
                    <Clock className="w-6 h-6 text-amber-500 mx-auto mb-2" />
                    <p className="text-amber-400 font-medium">
                      Please wait {COOLDOWN_MINUTES} minutes between applications to prevent spam.
                    </p>
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center p-4 bg-red-500/10 border border-red-500/30 rounded-lg"
                  >
                    <AlertCircle className="w-6 h-6 text-red-500 mx-auto mb-2" />
                    <p className="text-red-400 font-medium">
                      Failed to submit application. Please try again or contact us on Discord.
                    </p>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  )
}
