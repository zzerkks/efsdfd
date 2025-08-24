"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ExternalLink, Mail, MessageCircle, Users } from "lucide-react"

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Departments", href: "#departments" },
  { name: "Staff Team", href: "#staff-team" },
  { name: "Applications", href: "#applications" },
  { name: "Rules", href: "#rules" },
  { name: "FAQ", href: "#faq" },
]

const socialLinks = [
  { name: "Discord", icon: MessageCircle, href: "https://discord.gg/vermontrp" },
  { name: "Roblox Group", icon: Users, href: "https://roblox.com/groups/vermontrp" },
]

export default function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center mb-4"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center mr-4">
                <span className="text-lg font-bold text-accent-foreground font-sans">VT</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground font-sans">Vermont Roleplay</h3>
                <p className="text-sm text-muted-foreground font-serif">Emergency Response: Liberty County</p>
              </div>
            </motion.div>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-muted-foreground font-serif mb-4 max-w-md"
            >
              Vermont State Roleplay – Liberty County ER:LC with a focus on realistic gameplay.
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-sm text-accent font-serif"
            >
              Realism • Professionalism • Community
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.h4
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-lg font-semibold text-foreground mb-4 font-sans"
            >
              Quick Links
            </motion.h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-accent transition-colors duration-200 font-serif"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <motion.h4
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-lg font-semibold text-foreground mb-4 font-sans"
            >
              Connect With Us
            </motion.h4>
            <div className="space-y-3">
              {socialLinks.map((social, index) => (
                <motion.div
                  key={social.name}
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    className="justify-start p-0 h-auto text-muted-foreground hover:text-accent font-serif"
                    onClick={() => window.open(social.href, "_blank")}
                  >
                    <social.icon className="w-4 h-4 mr-2" />
                    {social.name}
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-border"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground font-serif">
              © 2025 Vermont Roleplay. All rights reserved.
            </p>
            <div className="flex items-center mt-4 md:mt-0 space-x-4 text-xs text-muted-foreground font-serif">
              <span>Created by GSQ2, for Vermont State Roleplay</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
