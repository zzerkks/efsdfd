"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Users, MessageCircle, Car, AlertTriangle, Gavel } from "lucide-react"

const ruleCategories = [
  {
    title: "General Conduct",
    icon: Users,
    color: "from-blue-600 to-blue-800",
    rules: [
      "Treat all community members with respect and professionalism",
      "No harassment, discrimination, or toxic behavior of any kind",
      "Use appropriate language - excessive profanity is not tolerated",
      "Follow Discord and Roblox Terms of Service at all times",
      "Staff decisions are final - respect all staff members",
    ],
  },
  {
    title: "Roleplay Standards",
    icon: Shield,
    color: "from-green-600 to-green-800",
    rules: [
      "Maintain realistic roleplay at all times - no unrealistic actions",
      "Stay in character during roleplay scenarios",
      "No metagaming, powergaming, or fail roleplay",
      "Respect the roleplay environment and other players' experiences",
      "Use proper radio codes and communication protocols",
    ],
  },
  {
    title: "Communication",
    icon: MessageCircle,
    color: "from-purple-600 to-purple-800",
    rules: [
      "Use push-to-talk in voice channels - no open mic",
      "Keep communications professional and realistic",
      "No music, soundboards, or voice changers during roleplay",
      "English only in all public channels and during roleplay",
      "Report issues through proper channels, not in public chat",
    ],
  },
  {
    title: "Vehicle & Traffic",
    icon: Car,
    color: "from-amber-600 to-amber-800",
    rules: [
      "Follow all traffic laws and realistic driving patterns",
      "No reckless driving, street racing, or vehicle ramming",
      "Emergency vehicles have right of way when responding",
      "Park vehicles in appropriate locations only",
      "No vehicle theft without proper roleplay justification",
    ],
  },
  {
    title: "Emergency Services",
    icon: AlertTriangle,
    color: "from-red-600 to-red-800",
    rules: [
      "Only certified members may operate emergency vehicles",
      "Follow department protocols and chain of command",
      "Respond appropriately to emergency calls and situations",
      "No abuse of emergency equipment or authority",
      "Maintain professional appearance and conduct while on duty",
    ],
  },
  {
    title: "Enforcement",
    icon: Gavel,
    color: "from-gray-600 to-gray-800",
    rules: [
      "Rule violations will result in warnings, kicks, or bans",
      "Repeated offenses will result in permanent removal",
      "Appeals can be submitted through the proper channels",
      "Ban evasion will result in permanent community ban",
      "Staff have the right to enforce rules at their discretion",
    ],
  },
]

export default function RulesSection() {
  return (
    <section id="rules" className="py-20 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section He ader */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-sans">Server Rules</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
            Our rules ensure a professional, realistic, and enjoyable experience for all community members. Please read
            and understand all rules before participating in Vermont Roleplay.
          </p>
        </motion.div>

        {/* Important Notice */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Card className="bg-gradient-to-r from-accent/10 to-secondary/10 border-accent/30">
            <CardContent className="p-6">
              <div className="flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-accent mr-3" />
                <h3 className="text-2xl font-bold text-foreground font-sans">Important Notice</h3>
              </div>
              <p className="text-center text-muted-foreground font-serif">
                By joining Vermont Roleplay, you agree to follow all rules and guidelines. Ignorance of the rules is not
                an excuse for violations. Rules are subject to change at any time.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Rules Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {ruleCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/80 backdrop-blur-sm border-border/50 hover:border-accent/30 transition-all duration-300">
                <CardContent className="p-6">
                  {/* Category Header */}
                  <div className="flex items-center mb-6">
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-full flex items-center justify-center mr-4`}
                    >
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground font-sans">{category.title}</h3>
                      <Badge variant="secondary" className="mt-1 font-serif">
                        {category.rules.length} Rules
                      </Badge>
                    </div>
                  </div>

                  {/* Rules List */}
                  <ul className="space-y-3">
                    {category.rules.map((rule, ruleIndex) => (
                      <li key={ruleIndex} className="flex items-start">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="text-muted-foreground font-serif text-sm leading-relaxed">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Information */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Card className="bg-muted/20 border-border/30">
            <CardContent className="p-8">
              <h4 className="text-xl font-semibold text-foreground mb-4 font-sans">Questions About Rules?</h4>
              <p className="text-muted-foreground mb-6 font-serif">
                If you have questions about any rules or need clarification, please contact our staff team through
                Discord. We're here to help ensure everyone has a great experience.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-accent font-serif">
                <span>• Ask in #general-chat</span>
                <span>• Contact staff directly</span>
                <span>• Submit a support ticket</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
