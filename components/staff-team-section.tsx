"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { X, Shield, Award, Mail, Clock } from "lucide-react"

// Function to calculate time served dynamically
function calculateTimeServed(joinDate: string) {
  const join = new Date(joinDate)
  const now = new Date()

  const diffTime = now.getTime() - join.getTime()
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
  const diffMonths = now.getMonth() - join.getMonth() + 12 * (now.getFullYear() - join.getFullYear())
  const diffYears = now.getFullYear() - join.getFullYear()

  if (diffYears > 0) {
    const months = now.getMonth() - join.getMonth()
    return months >= 0
      ? `${diffYears} year${diffYears > 1 ? "s" : ""}, ${months} month${months > 1 ? "s" : ""}`
      : `${diffYears - 1} year${diffYears > 1 ? "s" : ""}, ${12 + months} month${months !== -1 ? "s" : ""}`
  } else if (diffMonths > 0) {
    return `${diffMonths} month${diffMonths > 1 ? "s" : ""}`
  } else {
    return `${diffDays} day${diffDays > 1 ? "s" : ""}`
  }
}

const staffMembers = [
  {
    id: "owner",
    name: "24kPoisoned",
    rank: "Director",
    department: "Ownership Team",
    avatar: "/professional-male-server-owner.png",
    position: "Server Owner & Director",
    duties: [
      "Oversee overall server operations and daily activity",
      "Manage staff team assignments and performance",
      "Review and approve major server changes or updates",
      "Ensure community rules and guidelines are enforced",
    ],
    joinDate: "November 25, 2024",
    timeServed: calculateTimeServed("August 23, 2025"),
    personalBlurb:
      "Founded Vermont Roleplay with a vision of creating the most realistic and professional ER:LC experience. Passionate about emergency services and community building.",
    achievements: ["Server Founder", "Community Builder"],
  },
  {
    id: "deputy director",
    name: "GSQ2",
    rank: "Deputy Director",
    department: "Ownership Team",
    avatar: "/professional-female-administrator.png",
    position: "Deputy Director",
    duties: [
      "Assist in overseeing server operations alongside the Director",
      "Manage and support staff teams across departments",
      "Ensure high standards of roleplay and community engagement",
     "Coordinate major server updates and strategic initiatives",
    ],
    joinDate: "August 22, 2025",
    timeServed: calculateTimeServed("August 23, 2025"),
    personalBlurb:
      "Dedicated to maintaining the highest standards of roleplay and professionalism. Future IRL Air Force member, with years of community management experience.",
    achievements: ["Staff Excellence Award", "Community Builder"],
  },
  {
    id: "dev-lead",
    name: "Marcus Chen",
    rank: "Lead Developer",
    department: "Development",
    avatar: "/professional-male-developer.png",
    position: "Lead Developer & Technical Director",
    duties: [
      "Server development and custom scripting",
      "Technical infrastructure management",
      "Integration development and maintenance",
      "Performance optimization and troubleshooting",
    ],
    joinDate: "November 2021",
    timeServed: calculateTimeServed("November 2021"),
    personalBlurb:
      "Software engineer specializing in game server development and community platforms. Committed to delivering cutting-edge features and seamless user experiences.",
    achievements: ["Technical Innovation Award", "System Architect", "2+ Years Service"],
    contact: "dev@vermontrp.com",
  },
  {
    id: "community-manager",
    name: "Jessica Rodriguez",
    rank: "Community Manager",
    department: "Community Relations",
    avatar: "/professional-female-community-manager.png",
    position: "Community Manager & Events Coordinator",
    duties: [
      "Community engagement and social media management",
      "Event planning and execution",
      "New member onboarding and support",
      "Feedback collection and community surveys",
    ],
    joinDate: "March 2022",
    timeServed: calculateTimeServed("March 2022"),
    personalBlurb:
      "Passionate about building strong communities and creating memorable experiences. Background in event management and digital marketing.",
    achievements: ["Community Growth Award", "Event Excellence", "1+ Years Service"],
    contact: "community@vermontrp.com",
  },
  {
    id: "training-director",
    name: "Captain Robert Davis",
    rank: "Training Director",
    department: "Training & Development",
    avatar: "/professional-male-training-director.png",
    position: "Training Director & Academy Supervisor",
    duties: [
      "Training program development and oversight",
      "New recruit academy management",
      "Certification and qualification tracking",
      "Standard operating procedure development",
    ],
    joinDate: "August 2021",
    timeServed: calculateTimeServed("August 2021"),
    personalBlurb:
      "Retired law enforcement officer with 20+ years of real-world experience. Dedicated to training the next generation of professional roleplayers.",
    achievements: ["Training Excellence Award", "Academy Builder", "2+ Years Service"],
    contact: "training@vermontrp.com",
  },
  {
    id: "mod-supervisor",
    name: "Lieutenant Amanda Wilson",
    rank: "Moderation Supervisor",
    department: "Moderation",
    avatar: "/professional-female-moderation-supervisor.png",
    position: "Moderation Supervisor & Discipline Coordinator",
    duties: [
      "Moderation team leadership and coordination",
      "Disciplinary action review and appeals",
      "Rule enforcement and interpretation",
      "Staff conduct and performance monitoring",
    ],
    joinDate: "January 2022",
    timeServed: calculateTimeServed("January 2022"),
    personalBlurb:
      "Fair and consistent approach to community moderation. Believes in education over punishment and second chances for genuine improvement.",
    achievements: ["Fair Play Award", "Team Leadership", "1+ Years Service"],
    contact: "moderation@vermontrp.com",
  },
  {
    id: "media-director",
    name: "David Thompson",
    rank: "Media Director",
    department: "Media & Content",
    avatar: "/professional-male-media-director.png",
    position: "Media Director & Content Creator",
    duties: [
      "Content creation and media production",
      "Social media strategy and management",
      "Promotional material development",
      "Community showcase and highlights",
    ],
    joinDate: "June 2022",
    timeServed: calculateTimeServed("June 2022"),
    personalBlurb:
      "Creative professional with expertise in digital media and content strategy. Passionate about showcasing the amazing roleplay experiences within our community.",
    achievements: ["Creative Excellence", "Media Innovation", "1+ Years Service"],
    contact: "media@vermontrp.com",
  },
  {
    id: "support-lead",
    name: "Emily Carter",
    rank: "Support Team Lead",
    department: "Player Support",
    avatar: "/professional-female-support-lead.png",
    position: "Player Support Lead & Help Desk Manager",
    duties: [
      "Player support ticket management",
      "Technical assistance and troubleshooting",
      "New player guidance and orientation",
      "Support team training and quality assurance",
    ],
    joinDate: "September 2022",
    timeServed: calculateTimeServed("September 2022"),
    personalBlurb:
      "Customer service professional dedicated to ensuring every player has a positive experience. Available to help with any questions or concerns.",
    achievements: ["Support Excellence", "Helper of the Month", "1+ Years Service"],
    contact: "support@vermontrp.com",
  },
]

export default function StaffTeamSection() {
  const [selectedStaff, setSelectedStaff] = useState<(typeof staffMembers)[0] | null>(null)

  const getRankColor = (rank: string) => {
    if (rank.includes("Owner")) return "from-purple-600 to-purple-800"
    if (rank.includes("Head") || rank.includes("Director")) return "from-red-600 to-red-800"
    if (rank.includes("Lead") || rank.includes("Captain")) return "from-blue-600 to-blue-800"
    if (rank.includes("Supervisor") || rank.includes("Lieutenant")) return "from-green-600 to-green-800"
    return "from-amber-600 to-amber-800"
  }

  return (
    // ...rest of your component JSX stays exactly the same...
    <section id="staff-team" className="py-20 bg-card/30 relative overflow-hidden">
      {/* Your existing JSX unchanged */}
    </section>
  )
}
