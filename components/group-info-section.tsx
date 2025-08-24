"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Star, Calendar, ExternalLink, Shield, Award } from "lucide-react"

const groupStats = [
  { label: "Total Members", value: "2,847", icon: Users },
  { label: "Group Rating", value: "4.9/5", icon: Star },
  { label: "Founded", value: "Jan 2021", icon: Calendar },
  { label: "Active Players", value: "450+", icon: Shield },
]

const groupFeatures = [
  {
  title: "Official Member",
  description: "Show you’re part of the group and rep the community on Roblox.",
  icon: Shield,
},
{
  title: "Community Presence",
  description: "Stand out in the group and show everyone you’re involved.",
  icon: Users,
},
{
  title: "Event Notices",
  description: "Stay aware of upcoming community events and activities.",
  icon: Calendar,
},
{
  title: "Group Identity",
  description: "Display your group membership proudly for everyone to see.",
  icon: Star,
},
]

export default function GroupInfoSection() {
  return (
    <section id="group-info" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-sans">Roblox Group</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif">
            Join our official Roblox group to become part of the Vermont Roleplay community. 
          </p>
        </motion.div>

        {/* Main Group Card */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Card className="bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm border-accent/30 shadow-2xl">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Group Info */}
                <div>
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center mr-4">
                      <span className="text-2xl font-bold text-accent-foreground font-sans">VT</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-foreground font-sans">Vermont Roleplay</h3>
                      <Badge variant="secondary" className="mt-1 font-serif">
                        Official Roblox Group
                      </Badge>
                    </div>
                  </div>
                  <p className="text-lg text-muted-foreground mb-6 font-serif">
                    The official Roblox group for Vermont Roleplay - Emergency Response: Liberty County. Join thousands
                    of players in the most realistic and professional ER:LC experience available.
                  </p>
                  <Button
                    size="lg"
                    className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-semibold font-serif shadow-lg hover:shadow-accent/25 transition-all duration-300"
                  >
                    Join Group
                    <ExternalLink className="w-5 h-5 ml-2" />
                  </Button>
                </div>

                {/* Group Stats */}
                <div className="grid grid-cols-2 gap-4">
                  {groupStats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Card className="bg-muted/20 border-border/50 text-center">
                        <CardContent className="p-4">
                          <stat.icon className="w-8 h-8 text-accent mx-auto mb-2" />
                          <div className="text-2xl font-bold text-foreground font-sans">{stat.value}</div>
                          <div className="text-sm text-muted-foreground font-serif">{stat.label}</div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Group Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {groupFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/60 backdrop-blur-sm border-border/30 hover:border-accent/30 transition-all duration-300 hover:shadow-md group">
                <CardContent className="p-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-accent/30 transition-colors duration-300">
                      <feature.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-foreground mb-3 font-sans">{feature.title}</h4>
                      <p className="text-muted-foreground font-serif">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Join Instructions */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Card className="bg-gradient-to-r from-accent/5 to-secondary/5 border-accent/20">
            <CardContent className="p-8 text-center">
              <h4 className="text-2xl font-bold text-foreground mb-4 font-sans">How to Join</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-sm font-bold text-accent-foreground">1</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-foreground mb-1 font-sans">Click Join Group</h5>
                    <p className="text-sm text-muted-foreground font-serif">
                      Click the "Join Group" button above to visit our Roblox group page
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-sm font-bold text-accent-foreground">2</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-foreground mb-1 font-sans">Request to Join</h5>
                    <p className="text-sm text-muted-foreground font-serif">
                      Click "Join Group" on the Roblox page and wait for approval
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-sm font-bold text-accent-foreground">3</span>
                  </div>
                  <div>
                    <h5 className="font-semibold text-foreground mb-1 font-sans">Start Playing</h5>
                    <p className="text-sm text-muted-foreground font-serif">
                      Once approved, you can access our servers and start roleplaying
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
