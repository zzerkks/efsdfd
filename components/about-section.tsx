"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Clock, Users2, Zap } from "lucide-react"

const features = [
  {
  icon: BadgeCheck,
  title: "Authentic Departments",
  description:
    "Realistic LEO, fire, and Civilian roleplay built around Vermont standards and procedures.",
},
{
  icon: Mountain,
  title: "Vermont Setting",
  description:
  "Scenarios and roleplay styled to reflect the unique atmosphere of Vermont.",

},
{
  icon: Users,
  title: "Community Driven",
  description:
    "A welcoming community where members help shape the future of the server.",
},
{
  icon: Radio,
  title: "Immersive Scenarios",
  description:
    "Active patrols, dispatching, and emergency scenes that bring realism to every session.",
},

]

export default function AboutSection() {
  return (
    <section className="py-20 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-sans">Welcome to Vermont Roleplay</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
            Vermont Roleplay is a realistic Emergency Response: Liberty County server, offering an unparalleled roleplay
            experience in the Green Mountain State. Our community is built on the foundations of realism,
            professionalism, and respect.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/80 backdrop-blur-sm border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                    <feature.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3 font-sans">{feature.title}</h3>
                  <p className="text-muted-foreground font-serif">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Card className="bg-gradient-to-r from-accent/5 to-secondary/5 border-accent/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4 font-sans">Ready to Start Your Career?</h3>
              <p className="text-lg text-muted-foreground mb-6 font-serif">
                Whether you're interested in law enforcement, emergency medical services, fire department, or civilian
                roleplay, Vermont Roleplay has a place for you.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-accent font-serif">
                <span>• State Police</span>
                <span>• Sheriff's Office</span>
                <span>• Fire Department</span>
                <span>• Federal Agencies</span>
                <span>• Civilian Roles</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
