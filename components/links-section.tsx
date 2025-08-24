"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, MessageCircle, Users, FileText, Youtube, Twitter } from "lucide-react"

const links = [
  {
    name: "Discord Server",
    description: "Join our community Discord for real-time communication and updates",
    icon: MessageCircle,
    url: "https://discord.gg/vermontrp",
    color: "from-indigo-600 to-indigo-800",
    primary: true,
  },
  {
    name: "Roblox Group",
    description: "Join our official Roblox group to access the server",
    icon: Users,
    url: "https://www.roblox.com/communities/35137034",
    color: "from-red-600 to-red-800",
    primary: true,
  },
  {
    name: "Application Portal",
    description: "Apply for departments and staff positions",
    icon: FileText,
    url: "/departments",
    color: "from-green-600 to-green-800",
    primary: true,
  },
  {
    name: "Server Rules",
    description: "Read our comprehensive server rules and guidelines",
    icon: FileText,
    url: "/rules",
    color: "from-blue-600 to-blue-800",
    primary: false,
  },
  {
    name: "YouTube Channel",
    description: "Watch highlights, tutorials, and community content",
    icon: Youtube,
    url: "https://youtube.com/@vermontrp",
    color: "from-red-500 to-red-700",
    primary: false,
  },
  {
    name: "Twitter/X",
    description: "Follow us for quick updates and announcements",
    icon: Twitter,
    url: "https://twitter.com/vermontrp",
    color: "from-gray-700 to-gray-900",
    primary: false,
  },
]

export default function LinksSection() {
  return (
    <section id="links" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.02, 0.05, 0.02],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 45,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-accent/3 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.03, 0.07, 0.03],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 50,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 10,
          }}
          className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-secondary/3 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            Community Links
          </motion.h2>
          <motion.p
            className="text-xl text-muted-foreground max-w-3xl mx-auto font-serif"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Connect with our community across multiple platforms. Join our Discord, follow our social media, and stay
            updated with the latest Vermont Roleplay news.
          </motion.p>
        </motion.div>

        {/* Primary Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {links
            .filter((link) => link.primary)
            .map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ y: 60, opacity: 0, scale: 0.8 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <Card className="h-full card-interactive glow-on-hover ripple-effect bg-card/90 backdrop-blur-sm border-border/50 hover:border-accent/50 group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <CardContent className="p-10 text-center relative z-10">
                    <motion.div
                      className={`w-24 h-24 mx-auto mb-8 bg-gradient-to-br ${link.color} rounded-full flex items-center justify-center shadow-lg relative overflow-hidden`}
                      whileHover={{
                        scale: 1.15,
                        rotate: 10,
                        boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full animate-pulse-slow"></div>
                      <link.icon className="w-12 h-12 text-white relative z-10" />
                    </motion.div>

                    <h3 className="text-2xl font-semibold text-foreground mb-4 font-sans group-hover:text-accent transition-colors duration-300">
                      {link.name}
                    </h3>
                    <p className="text-muted-foreground mb-8 font-serif leading-relaxed text-lg">{link.description}</p>

                    <Button
                      size="lg"
                      className="btn-primary-enhanced text-accent-foreground font-serif px-8 py-4 text-lg ripple-effect card-interactive"
                      onClick={() => window.open(link.url, "_blank")}
                    >
                      <span className="relative z-10">Visit Now</span>
                      <ExternalLink className="w-5 h-5 ml-2 relative z-10" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
        </div>

        {/* Secondary Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {links
            .filter((link) => !link.primary)
            .map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ y: 40, opacity: 0, scale: 0.9 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1 + 0.3,
                  type: "spring",
                  stiffness: 120,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <Card className="h-full card-interactive glow-on-hover bg-card/70 backdrop-blur-sm border-border/30 hover:border-accent/40 group relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/3 via-transparent to-secondary/3 opacity-0 group-hover:opacity-100 transition-opacity duration-400"></div>

                  <CardContent className="p-8 text-center relative z-10">
                    <motion.div
                      className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${link.color} rounded-full flex items-center justify-center shadow-md`}
                      whileHover={{
                        scale: 1.2,
                        rotate: 5,
                        boxShadow: "0 15px 30px rgba(0,0,0,0.2)",
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <link.icon className="w-8 h-8 text-white" />
                    </motion.div>

                    <h4 className="text-xl font-semibold text-foreground mb-3 font-sans group-hover:text-accent transition-colors duration-300">
                      {link.name}
                    </h4>
                    <p className="text-muted-foreground mb-6 font-serif leading-relaxed">{link.description}</p>

                    <Button
                      variant="outline"
                      size="sm"
                      className="font-serif btn-enhanced bg-transparent hover:bg-accent/10 border-accent/30 hover:border-accent/60 px-6 py-2"
                      onClick={() => window.open(link.url, "_blank")}
                    >
                      Visit
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  )
}
